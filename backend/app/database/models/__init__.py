from app.database.models.project import Project
from app.database.models.parcel import LandParcel
from app.database.models.user import User
from app.database.models.document import Document, DigitizationJob, PipelinePhaseExecution
from app.database.models.land_record import LandRecord, ExtractedField
from app.database.models.hitl_review import HitlReview
from app.database.models.audit_event import AuditEvent
from app.database.models.notification import Notification
from app.database.models.parcel_link import LandRecordParcelLink
from app.database.models.auth_token import RevokedToken
from app.database.models.acquisition import (
    AcquisitionCase,
    AcquisitionNotice,
    AcquisitionProject,
    Compensation,
    Objection,
    Possession,
    RecordFreeze,
    CaseQuery,
    FundDeposit,
    ObjectionHearing,
    AwardComponent,
    RnrPackage,
)
from app.database.models.access_scope import (
    ProjectMember,
    RecordAssignment,
    RecordProjectScope,
    FieldAssignment,
    RecordOwner,
)
from app.database.models.land_record import FieldCorrection
