// src/components/IkonSkillsPartner.tsx
"use client";

import { BadgeCheck, ExternalLink, GraduationCap, UserPlus } from "lucide-react";

// Sign-up link. Replace with the tracked partner link/landing page shown on the
// IKON SKILLS partner dashboard so that sign-ups and sales are credited to DAPC:
// https://www.ikonskills.com/partners/dashboard
const IKON_SIGNUP_URL = "https://www.ikonskills.com/?ref=DRIVEAFR";

const CERTIFICATE_VERIFY_URL =
  "https://www.ikonskills.com/verify-partner/IKS-CBP-2026-000001";
const CERTIFICATE_IMAGE = "/partners/ikon-skills-certificate-of-appointment.png";

const COURSE_AREAS = [
  "AI & Automation",
  "Data & Analytics",
  "Marketing & Growth",
  "Brand Leadership",
  "Strategy & Leadership",
  "Project & Operations",
  "HR & People Development",
  "Legal, Governance & Compliance",
  "Cybersecurity & IT",
  "Teaching & Education",
  "Healthcare Management",
  "Finance & ESG",
  "Logistics & Supply Chain",
  "Agribusiness & Food Systems",
  "Public Policy & Digital Government",
  "Entrepreneurship",
];

export default function IkonSkillsPartner() {
  return (
    <section id="ikon-skills" className="mb-16 pb-16 border-b border-gray-200 scroll-mt-24">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-emerald-50 px-4 py-2 rounded-full mb-6">
          <BadgeCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
          <span className="text-sm text-emerald-700 font-medium">
            Appointed Co-Branded Partner of IKON SKILLS™
          </span>
        </div>
        <h2 className="text-3xl md:text-4xl font-black mb-4">
          Prove Your Skills with IKON SKILLS™
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Drive Africa Performance Center is an official Co-Branded Partner of
          IKON SKILLS™. Study online, at your own pace, and earn a digital badge
          and Certificate of Mastery.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-10 items-center">
        {/* Certificate of Appointment */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-md p-5">
          <a
            href={CERTIFICATE_VERIFY_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Verify our IKON SKILLS Certificate of Appointment"
            className="block rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition"
          >
            <img
              src={CERTIFICATE_IMAGE}
              alt="IKON SKILLS Certificate of Appointment: Drive Africa Performance Center, Co-Branded Partner, valid 1 December 2026 to 30 November 2027"
              className="w-full h-auto"
              loading="lazy"
            />
          </a>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <BadgeCheck className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>
                Certificate ID <strong>IKS-CBP-2026-000001</strong> &middot; valid until
                30 Nov 2027
              </span>
            </div>
            <a
              href={CERTIFICATE_VERIFY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Verify our certificate
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Courses and sign-up */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <GraduationCap className="w-7 h-7 text-blue-600" aria-hidden="true" />
            <h3 className="text-2xl font-bold">What you can study</h3>
          </div>
          <p className="text-gray-600 mb-4">
            IKON SKILLS™ offers 1,013 Micro-Credentials across 40 work fields.
            Each one has 10 Core Competencies that you prove through realistic
            workplace scenarios, with AI-assisted assessment and a pass mark of
            75%. Each Micro-Credential costs USD 14.99, and you can try the
            first Core Competency free before you buy.
          </p>

          <ul className="flex flex-wrap gap-2 mb-5" aria-label="Example course areas">
            {COURSE_AREAS.map((area) => (
              <li
                key={area}
                className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full"
              >
                {area}
              </li>
            ))}
            <li className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
              and 24 more fields
            </li>
          </ul>

          <p className="text-sm text-gray-500 mb-6">
            Micro-Credentials can stack toward Emerging Degree pathways, which
            are conferred separately by European International University,
            Paris (EIU-Paris) on its own terms and fees. IKON SKILLS™ issues
            the Certificate of Mastery for each Micro-Credential. Payments are
            not refundable.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={IKON_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-medium hover:from-blue-700 hover:to-purple-700 transition shadow-lg"
            >
              <UserPlus className="w-5 h-5" aria-hidden="true" />
              Sign up on IKON SKILLS™
            </a>
            <a
              href="https://www.ikonskills.com/micro-credentials"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-medium text-blue-600 border border-blue-200 hover:bg-blue-50 transition"
            >
              Browse all courses
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}