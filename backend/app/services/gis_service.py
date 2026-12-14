"""GIS application service: authorized parcel access + record linkage.

Preserves the existing PostGIS implementation (raw SQL in
``app.api.api_v1.gis.routes``) as the spatial authority; this service adds
the missing land-record <-> parcel relationship and explicit capability
reporting (no fabricated spatial matches).
"""
from __future__ import annotations

from typing import Any, Optional


SPATIAL_AUTO_MATCH_IMPLEMENTED = True


def capability() -> dict[str, Any]:
    return {
        "parcel_lookup": True,
        "attribute_search": True,
        "geometry_retrieval": True,
        "manual_linking": True,
        "automatic_spatial_matching": SPATIAL_AUTO_MATCH_IMPLEMENTED,
        "note": "Identifier matching and ST_Intersects spatial matching are available.",
    }


class GisService:
    def __init__(self, db=None):
        self.db = db

    def create_link(self, *, record_id: str, parcel_id: Optional[int],
                    parcel_code: Optional[str], project_id: Optional[int],
                    match_method: str, created_by: Optional[str]) -> dict[str, Any]:
        if match_method.upper() == "SPATIAL" and not SPATIAL_AUTO_MATCH_IMPLEMENTED:
            return {"status": "FAILED", "error_code": "SPATIAL_MATCH_UNSUPPORTED",
                    "message": "Automatic spatial matching is not implemented; use MANUAL or IDENTIFIER."}
        if match_method.upper() == "SPATIAL" and parcel_id is None:
            return {"status": "FAILED", "error_code": "MISSING_PARCEL",
                    "message": "Spatial linking requires a parcel_id."}
        if self.db is None:
            return {"status": "FAILED", "error_code": "DB_UNAVAILABLE",
                    "message": "Domain database is not configured."}
        try:
            from app.database.models.parcel_link import LandRecordParcelLink
            from app.repositories.domain_repositories import ParcelLinkRepository
            link = ParcelLinkRepository(self.db).create(LandRecordParcelLink(
                record_id=record_id, parcel_id=parcel_id, parcel_code=parcel_code,
                project_id=project_id, match_method=match_method.upper(),
                created_by=created_by))
            return {"status": "SUCCESS", "id": link.id, "record_id": record_id,
                    "parcel_id": parcel_id, "parcel_code": parcel_code,
                    "match_method": link.match_method, "created_by": created_by}
        except Exception as exc:
            try:
                self.db.rollback()
            except Exception:
                pass
            return {"status": "FAILED", "error_code": "DB_ERROR", "message": str(exc)}

    def identifier_match(self, record_id: str, created_by: Optional[str] = None) -> dict[str, Any]:
        """Propose a parcel link using normalized canonical identifiers."""
        if self.db is None:
            return {"status": "FAILED", "error_code": "DB_UNAVAILABLE"}
        try:
            from sqlalchemy import func
            from app.database.models.land_record import LandRecord
            from app.database.models.parcel import LandParcel
            from app.database.models.parcel_link import LandRecordParcelLink

            record = self.db.get(LandRecord, record_id)
            if not record:
                return {"status": "FAILED", "error_code": "RECORD_NOT_FOUND"}
            candidates = self.db.query(LandParcel).filter(
                func.upper(func.regexp_replace(LandParcel.khasra_no, "[^0-9A-Za-z]", "", "g"))
                == func.upper(func.regexp_replace(record.khasra or "", "[^0-9A-Za-z]", "", "g")),
                func.upper(func.regexp_replace(func.coalesce(LandParcel.khata_no, ""), "[^0-9A-Za-z]", "", "g"))
                == func.upper(func.regexp_replace(record.khata or "", "[^0-9A-Za-z]", "", "g")),
                func.lower(func.coalesce(LandParcel.village, "")) == func.lower(record.village or ""),
                func.lower(func.coalesce(LandParcel.district, "")) == func.lower(record.district or ""),
            ).all()
            if not candidates:
                return {"status": "SUCCESS", "record_id": record_id, "matches": []}
            status = "AMBIGUOUS" if len(candidates) > 1 else "PROPOSED"
            links = []
            for parcel in candidates:
                existing = self.db.query(LandRecordParcelLink).filter(
                    LandRecordParcelLink.record_id == record_id,
                    LandRecordParcelLink.parcel_id == parcel.id,
                ).first()
                if existing:
                    continue
                link = LandRecordParcelLink(
                    record_id=record_id, parcel_id=parcel.id, parcel_code=parcel.parcel_code,
                    match_method="IDENTIFIER", confidence=0.95,
                    status=status, created_by=created_by)
                self.db.add(link)
                links.append(link)
            self.db.commit()
            return {"status": "SUCCESS", "record_id": record_id,
                    "matches": [{"parcel_id": p.parcel_id, "status": p.status,
                                 "match_method": p.match_method, "confidence": p.confidence}
                                for p in links]}
        except Exception as exc:
            self.db.rollback()
            return {"status": "FAILED", "error_code": "DB_ERROR", "message": str(exc)}

    def spatial_match(self, record_id: str, created_by: Optional[str] = None) -> dict[str, Any]:
        if self.db is None:
            return {"status": "FAILED", "error_code": "DB_UNAVAILABLE"}
        try:
            from sqlalchemy import text
            from app.database.models.land_record import LandRecord
            from app.database.models.parcel_link import LandRecordParcelLink
            record = self.db.get(LandRecord, record_id)
            geometry = (record.canonical_json or {}).get("geometry") if record else None
            if not geometry:
                return {"status": "SUCCESS", "record_id": record_id, "matches": []}
            import json
            geojson = json.dumps(geometry)
            rows = self.db.execute(text("""
                SELECT p.id, p.parcel_code,
                       CASE WHEN ST_Area(ST_SetSRID(ST_GeomFromGeoJSON(:geojson), 4326)) > 0
                            THEN ST_Area(ST_Intersection(p.geometry,
                                 ST_SetSRID(ST_GeomFromGeoJSON(:geojson), 4326)))
                                 / ST_Area(ST_SetSRID(ST_GeomFromGeoJSON(:geojson), 4326))
                            ELSE 0 END AS overlap_ratio
                FROM land_parcels p
                WHERE ST_Intersects(p.geometry,
                    ST_SetSRID(ST_GeomFromGeoJSON(:geojson), 4326))
                ORDER BY overlap_ratio DESC
            """), {"geojson": geojson}).fetchall()
            links = []
            for row in rows:
                existing = self.db.query(LandRecordParcelLink).filter(
                    LandRecordParcelLink.record_id == record_id,
                    LandRecordParcelLink.parcel_id == row.id,
                ).first()
                if existing:
                    continue
                confidence = min(1.0, max(0.0, float(row.overlap_ratio or 0)))
                link = LandRecordParcelLink(
                    record_id=record_id, parcel_id=row.id, parcel_code=row.parcel_code,
                    match_method="SPATIAL", confidence=confidence,
                    status="PROPOSED", created_by=created_by)
                self.db.add(link)
                links.append(link)
            self.db.commit()
            return {"status": "SUCCESS", "record_id": record_id,
                    "matches": [{"parcel_id": l.parcel_id, "confidence": l.confidence}
                                for l in links]}
        except Exception as exc:
            self.db.rollback()
            return {"status": "FAILED", "error_code": "DB_ERROR", "message": str(exc)}

    def links_for_record(self, record_id: str) -> list[dict[str, Any]]:
        if self.db is None:
            return []
        try:
            from app.repositories.domain_repositories import ParcelLinkRepository
            return [{"id": l.id, "record_id": l.record_id, "parcel_id": l.parcel_id,
                     "parcel_code": l.parcel_code, "match_method": l.match_method,
                     "created_by": l.created_by}
                    for l in ParcelLinkRepository(self.db).for_record(record_id)]
        except Exception:
            return []
