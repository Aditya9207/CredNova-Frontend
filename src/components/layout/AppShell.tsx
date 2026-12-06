import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import { Bell, LogOut } from "lucide-react";
import { motion } from "motion/react";

export type AppNavKey = "analysis" | "insights" | "portfolio" | "apply" | "home";

interface AppShellProps {
  activeNav: AppNavKey;
  onSelectSection?: (section: "analysis" | "insights" | "portfolio") => void;
  breadcrumb: string;
  pageTitle: string;
  left?: React.ReactNode;
  center?: React.ReactNode;
  right?: React.ReactNode;
  children?: React.ReactNode;
}

const NAV_ITEMS: { key: AppNavKey; label: string }[] = [
  { key: "analysis", label: "Analytics" },
  { key: "insights", label: "Insights" },
  { key: "portfolio", label: "My portfolio" },
  { key: "apply", label: "New application" },
  { key: "home", label: "Home" },
];

export default function AppShell({
  activeNav,
  onSelectSection,
  breadcrumb,
  pageTitle,
  left,
  center,
  right,
  children,
}: AppShellProps) {
  const navigate = useNavigate();
  const { signOut } = useClerk();
  const { user } = useUser();
  const [notifOpen, setNotifOpen] = useState(false);
  const [avatarOpen, setAvatarOpen] = useState(false);

  const firstName = user?.firstName || user?.fullName?.split(" ")[0] || "there";
  const avatarUrl = user?.imageUrl;

  const handleNavClick = (key: AppNavKey) => {
    if (key === "home") {
      navigate("/");
      return;
    }
    if (key === "apply") {
      navigate("/credit-ai");
      return;
    }
    if (onSelectSection) {
      onSelectSection(key);
    } else {
      navigate(`/credit-ai/dashboard?section=${key}`);
    }
  };

  return (
    <div
      className="relative min-h-screen overflow-x-clip"
      style={{
        backgroundColor: "var(--cn-bg, #EFEDEA)",
        color: "var(--cn-ink, #14110F)",
        fontFamily: "var(--cn-font-sans, Inter, sans-serif)",
      }}
    >
      {/* Fixed Soft Peach Blobs */}
      <div
        aria-hidden="true"
        className="fixed -left-32 top-16 w-[340px] h-[520px] rounded-full pointer-events-none z-0"
        style={{
          background: "linear-gradient(180deg, var(--cn-peach, #FFC4A3), var(--cn-orange, #FF8A4C))",
          opacity: 0.45,
          filter: "blur(80px)",
        }}
      />
      <div
        aria-hidden="true"
        className="fixed -right-32 -top-16 w-[480px] h-[480px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, var(--cn-orange, #FF8A4C), var(--cn-peach, #FFC4A3))",
          opacity: 0.4,
          filter: "blur(80px)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 pt-5 pb-16">
        {/* Floating White Top Nav Pill (88px row) */}
        <header className="h-[88px] flex items-center">
          <div
            className="w-full bg-white rounded-full px-5 sm:px-7 h-16 flex items-center justify-between gap-4 border border-[#E6E2DD]"
            style={{ boxShadow: "var(--cn-shadow)" }}
          >
            <button
              type="button"
              onClick={() => navigate("/")}
              className="cn-display text-xl font-bold tracking-wider uppercase text-[#14110F] bg-transparent border-none cursor-pointer p-0 shrink-0"
            >
              CREDNOVA
            </button>

            <nav className="hidden lg:flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleNavClick(item.key)}
                    className={`relative px-4 py-2 rounded-full text-[11px] font-medium uppercase tracking-[0.08em] bg-transparent border-none cursor-pointer transition-colors ${
                      isActive ? "text-white" : "text-[#7A7570] hover:text-[#14110F]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="app-nav-pill"
                        transition={{ type: "spring", stiffness: 320, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-[#14110F] -z-0"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 shrink-0 relative">
              <button
                type="button"
                onClick={() => handleNavClick("insights")}
                className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#EFEDEA] text-[#14110F] border border-[#E6E2DD] hover:bg-[#E6E2DD]/60 cursor-pointer"
              >
                Need help?
              </button>

              <button
                type="button"
                aria-label="Notifications"
                onClick={() => setNotifOpen(!notifOpen)}
                className="w-9 h-9 rounded-full border border-[#E6E2DD] bg-white flex items-center justify-center text-[#7A7570] hover:text-[#14110F] cursor-pointer relative"
              >
                <Bell size={16} />
                <span className="w-2 h-2 rounded-full bg-[#16A34A] absolute top-1.5 right-1.5" />
              </button>

              {notifOpen && (
                <div className="absolute right-12 top-12 w-72 bg-white rounded-2xl border border-[#E6E2DD] shadow-lg p-3 z-50 text-xs">
                  <div className="font-semibold text-[#14110F] pb-2 border-b border-[#E6E2DD]">
                    Notifications
                  </div>
                  <div className="py-2 border-b border-[#E6E2DD]">
                    <strong className="text-[#14110F]">Assessment complete</strong>
                    <p className="text-[#7A7570] m-0 mt-0.5">Your latest statements were parsed.</p>
                  </div>
                  <div className="pt-2">
                    <strong className="text-[#14110F]">Credit insight</strong>
                    <p className="text-[#7A7570] m-0 mt-0.5">Review your cashflow ratios in Analysis.</p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setAvatarOpen(!avatarOpen)}
                aria-label="Account menu"
                className="w-9 h-9 rounded-full overflow-hidden border border-[#E6E2DD] bg-[#EFEDEA] flex items-center justify-center cursor-pointer p-0"
              >
                {avatarUrl ? (
                  <img src={avatarUrl} alt={firstName} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs font-semibold text-[#14110F]">{firstName[0]?.toUpperCase()}</span>
                )}
              </button>

              {avatarOpen && (
                <div className="absolute right-0 top-12 w-48 bg-white rounded-2xl border border-[#E6E2DD] shadow-lg p-2 z-50">
                  <div className="px-3 py-2 text-xs text-[#7A7570] border-b border-[#E6E2DD] truncate">
                    {user?.primaryEmailAddress?.emailAddress || firstName}
                  </div>
                  <button
                    type="button"
                    onClick={() => void signOut().then(() => navigate("/sign-in"))}
                    className="w-full flex items-center gap-2 px-3 py-2 mt-1 rounded-xl text-xs font-medium text-[#DC2626] hover:bg-red-50 bg-transparent border-none cursor-pointer"
                  >
                    <LogOut size={14} /> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Breadcrumb */}
        <div className="mt-3 text-xs text-[#7A7570]">
          <span>Dashboard</span> <span className="mx-1">&gt;</span>{" "}
          <span className="text-[#14110F] font-medium">{breadcrumb}</span>
        </div>

        {/* Greeting Row */}
        <div className="mt-4 mb-6 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full overflow-hidden border border-[#E6E2DD] bg-white shrink-0 flex items-center justify-center">
            {avatarUrl ? (
              <img src={avatarUrl} alt={firstName} className="w-full h-full object-cover" />
            ) : (
              <span className="text-base font-semibold text-[#14110F]">{firstName[0]?.toUpperCase()}</span>
            )}
          </div>
          <div>
            <h1 className="text-[32px] font-medium leading-tight m-0 text-[#14110F]">
              Hi, {firstName}
            </h1>
            <p className="text-sm text-[#7A7570] m-0 mt-0.5">{pageTitle}</p>
          </div>
        </div>

        {/* 12-Column Grid (4 / 5 / 3) or custom children */}
        {children ? (
          children
        ) : (
          <div className="lisso-dashboard-grid">
            <div className="lisso-col-left">{left}</div>
            <div className="lisso-col-center">{center}</div>
            <aside className="lisso-col-right">{right}</aside>
          </div>
        )}
      </div>
    </div>
  );
}

