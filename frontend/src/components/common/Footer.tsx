import React from 'react';
import GovernmentEmblem from './GovernmentEmblem';
import { Language } from '../../utils/types';
import logo from '../../../assets/logo.png';
import {
  ShieldCheck,
  Phone,
  Mail,
  MapPin,
  FileText,
  HelpCircle,
  ExternalLink,
  Lock,
  Hexagon,
} from 'lucide-react';

interface FooterProps {
  lang: Language;
  onOpenCitizenModal: () => void;
  onOpenOfficialLogin: () => void;
}

export default function Footer({ lang, onOpenCitizenModal, onOpenOfficialLogin }: FooterProps) {
  const isHi = lang === 'hi';
  const isBn = lang === 'bn';

  return (
    <footer className="bg-sovereign-950 text-slate-300 border-t border-slate-800 pt-14 pb-8 px-4 sm:px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800/90">
          {/* Brand & Mandate */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
            <img
              src={logo}
              alt="ZameenAI logo"
              className="w-10 h-10 object-contain rounded-xl ring-1 ring-emerald-400/25 shadow-[0_0_14px_rgba(16,185,129,0.18)]"
            />
              <span className="font-display font-extrabold text-lg text-white">
                ZAMEEN<span className="text-emerald-400">AI</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isHi
                ? 'ज़मीन एआई एक रीयल-टाइम बुद्धिमान राष्ट्रीय भूमि अधिग्रहण, डिजिटलीकरण, सत्यापन एवं प्रबंधन प्रणाली है जो अंत-से-अंत डिजिटल निगरानी और निर्णय समर्थन के लिए डिजिटल इंडिया भू-अभिलेख आधुनिकीकरण कार्यक्रम (DILRMP) 2.0, भूमि संसाधन विभाग, ग्रामीण विकास मंत्रालय, भारत सरकार के अंतर्गत कार्यरत है।'
                : isBn
                ? 'জামিন এআই একটি রিয়েল-টাইম বুদ্ধিমান জাতীয় ভূমি অর্জন, ডিজিটাইজেশন, যাচাইকরণ ও ব্যবস্থাপনা ব্যবস্থা যা ডিজিটাল ইন্ডিয়া ভূমি রেকর্ড আধুনিকীকরণ কার্যক্রম (DILRMP) 2.0, ভূমি সম্পদ বিভাগ, গ্রামীন উন্নয়ন মন্ত্রণালয়, ভারত সরকারের অধীনে تشغيلিত।'
                : 'Real-Time Intelligent National Land Acquisition, Digitization, Validation & Management System for End-to-End Digital Monitoring and Decision Support under DILRMP 2.0, Department of Land Resources, Ministry of Rural Development, Government of India.'}
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 rounded bg-sovereign-900 border border-slate-800 font-mono text-[10px] text-emerald-400">GIGW 3.0 Compliant</span>
              <span className="px-2 py-1 rounded bg-sovereign-900 border border-slate-800 font-mono text-[10px] text-sky-400">CERT-In Audited</span>
              <span className="px-2 py-1 rounded bg-sovereign-900 border border-slate-800 font-mono text-[10px] text-amber-400">MeghRaj GI Cloud</span>
            </div>
          </div>

          {/* RTI & Citizen Grievance */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
              RTI & Citizen Grievance
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a
                  href="https://rtionline.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400 flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Right to Information (RTI Online)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://pgportal.gov.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-400 flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3 h-3" />
                  <span>Centralised Grievance (CPGRAMS)</span>
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenCitizenModal}
                  className="hover:text-emerald-400 flex items-center gap-1.5 cursor-pointer text-left"
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>Land Samadhan E-Choupal (Sec 15)</span>
                </button>
              </li>
              <li className="pt-2 border-t border-slate-800/80 text-[11px]">
                <span className="text-slate-500 block">CPIO & Nodal Officer:</span>
                <span className="text-slate-300">Director (DILRMP), DoLR, Krishi Bhawan</span>
              </li>
            </ul>
          </div>

          {/* Data Privacy & Sovereign Security */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
              Data Privacy & Framework
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              <strong className="text-white block mb-0.5">DPDP Act 2023 Protection:</strong>
              {isHi
                ? 'सभी भूमि अभिलेख, स्वामित्व विलेख और आधार-टोकनाइज़्ड क्षतिपूर्ति डेटा एन्क्रिप्टेड हैं और भारत की सार्वभौमिक सीमाओं के भीतर सख्ती से होस्ट किए गए हैं।'
                : isBn
                ? 'সমস্ত ভূমি রেকর্ড, মালিকানা ডিড এবং আধার-টোকেনাইজড ক্ষতিপূরণ ডেটা এনক্রিপ্টেড এবং ভারতের সার্বভৌম সীমার মধ্যে কঠোরভাবে হোস্ট করা হয়।'
                : 'All land records, ownership deeds, and Aadhaar-tokenized compensation data are encrypted and hosted strictly within sovereign boundaries of India.'}
            </p>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
              <Lock className="w-3.5 h-3.5" />
              <span>AES-256 & TLS 1.3 Cryptographic Vault</span>
            </div>
          </div>

          {/* Official Contact & Helpdesk */}
          <div>
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white mb-4">
              Official Contact & Helpdesk
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-tight">
                  {isHi ? 'भूमि संसाधन विभाग, कृषि भवन, नई दिल्ली - 110001' : isBn ? 'ভূমি সম্পদ বিভাগ, কৃষি ভবন, নিউ দিল্লি - ১১০০০১' : 'Dept. of Land Resources, Krishi Bhawan, New Delhi - 110001'}
                </span>
              </li>
              <li className="flex items-center gap-2 font-mono text-white">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>1800-11-2336 (Toll-Free)</span>
              </li>
              <li className="flex items-center gap-2 font-mono">
                <Mail className="w-3.5 h-3.5 text-sky-400" />
                <span>zameenai@nic.in</span>
              </li>
              <button
                onClick={onOpenOfficialLogin}
                className="mt-4 w-full py-2 px-3 rounded-xl bg-sovereign-800 hover:bg-sovereign-700 border border-slate-700 text-xs font-semibold text-white cursor-pointer"
              >
                Officer Helpdesk Portal
              </button>
            </ul>
          </div>
        </div>

        {/* Ecosystem Badges & Build Telemetry */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2.5 py-1 rounded bg-sovereign-900 border border-slate-800 text-slate-300">NIC.in</span>
            <span className="px-2.5 py-1 rounded bg-sovereign-900 border border-slate-800 text-slate-300">Digital India</span>
            <span className="px-2.5 py-1 rounded bg-sovereign-900 border border-slate-800 text-slate-300">Bhuvan ISRO GIS</span>
            <span className="px-2.5 py-1 rounded bg-sovereign-900 border border-slate-800 text-slate-300">PFMS Portal</span>
          </div>
          <div className="font-mono">
            Build: <span className="text-slate-300">ZAI-PROD-2026.12</span> • Latency: <span className="text-emerald-400">18ms</span>
          </div>
        </div>
      </div>
    </footer>
  );
}






