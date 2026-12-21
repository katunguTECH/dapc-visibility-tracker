"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth, useUser, UserButton } from "@clerk/nextjs";
import TermsModal from "@/components/TermsModal";

const ADMIN_EMAILS = [
  "info@dapc.co.ke",
  "katungu1@gmail.com",
  "n.waswani@dapc.co.ke",
  "h.munyoki@dapc.co.ke",
  "k.ouko@dapc.co.ke",
];

// Order of the main tabs
const TABS = [
  { label: "Features", href: "/#features" },
  { label: "AI Site Generator", href: "/prospects" },
  { label: "Courses", href: "/#ikon-skills" },
  { label: "Branding", href: "/#branding" },
];

export default function SiteHeader() {
  const { isSignedIn } = useAuth();
  const { user } = useUser();
  const [showTerms, setShowTerms] = useState(false);
  const [pendingAction, setPendingAction] = useState<"signin" | "signup" | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

  useEffect(() => {
    const email = user?.primaryEmailAddress?.emailAddress;
    setIsAdmin(!!(isSignedIn && email && ADMIN_EMAILS.includes(email)));
  }, [isSignedIn, user]);

  useEffect(() => {
    setHasAcceptedTerms(localStorage.getItem("termsAccepted") === "true");
  }, []);

  const handleTermsAccept = () => {
    localStorage.setItem("termsAccepted", "true");
    setHasAcceptedTerms(true);
    setShowTerms(false);
    if (pendingAction === "signin") window.location.href = "/sign-in";
    else if (pendingAction === "signup") window.location.href = "/sign-up";
    setPendingAction(null);
  };

  const handleTermsDecline = () => {
    setShowTerms(false);
    setPendingAction(null);
  };

  const handleSignInClick = (e: React.MouseEvent) => {
    if (!hasAcceptedTerms) {
      e.preventDefault();
      setPendingAction("signin");
      setShowTerms(true);
    }
  };

  const handleSignUpClick = (e: React.MouseEvent) => {
    if (!hasAcceptedTerms) {
      e.preventDefault();
      setPendingAction("signup");
      setShowTerms(true);
    }
  };

  return (
    <>
      <header className="border-b border-gray-100 bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-4 hover:opacity-90 transition">
              <div className="relative w-16 h-16">
                <img src="/dapc-logo2.jpg" alt="DAPC Logo" className="w-full h-full object-contain rounded-lg" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  DAPC
                </h1>
                <p className="text-sm text-gray-500 italic">BE VISIBLE GET FOUND</p>
              </div>
            </Link>

            <div className="flex items-center gap-6">
              <nav className="hidden md:flex items-center gap-6">
                {TABS.map((t) => (
                  <Link key={t.label} href={t.href} className="text-gray-600 hover:text-blue-600 transition font-medium">
                    {t.label}
                  </Link>
                ))}
                <Link href="/documents" className="text-gray-600 hover:text-blue-600 transition font-medium">
                  Documents
                </Link>
              </nav>

              <Link href="/admin-reports" className="hidden md:block text-gray-600 hover:text-blue-600 transition font-medium">
                Admin Reports
              </Link>

              {isSignedIn ? (
                <>
                  <Link href="/dashboard" className="text-gray-600 hover:text-gray-900 transition">
                    Dashboard
                  </Link>
                  {isAdmin && (
                    <Link href="/admin/reports" className="text-gray-600 hover:text-blue-600 transition font-medium">
                      Reports
                    </Link>
                  )}
                  <UserButton afterSignOutUrl="/" />
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    onClick={handleSignInClick}
                    className="px-5 py-2 text-blue-600 font-medium hover:text-blue-700 transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={handleSignUpClick}
                    className="px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition shadow-sm"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile tabs */}
        <nav className="md:hidden border-t border-gray-100 px-4 py-2 flex gap-4 overflow-x-auto text-sm whitespace-nowrap">
          {TABS.map((t) => (
            <Link key={t.label} href={t.href} className="text-gray-600 font-medium">
              {t.label}
            </Link>
          ))}
          <Link href="/documents" className="text-gray-600 font-medium">Documents</Link>
        </nav>
      </header>

      <TermsModal isOpen={showTerms} onAccept={handleTermsAccept} onClose={handleTermsDecline} />
    </>
  );
}