/** Clerk theme aligned with CredNova design tokens */
export const credNovaClerkAppearance = {
  variables: {
    colorPrimary: "#14110F",
    colorBackground: "#FFFFFF",
    colorText: "#14110F",
    colorTextSecondary: "#7A7570",
    colorDanger: "#DC2626",
    colorSuccess: "#16A34A",
    colorInputBackground: "#F7F5F2",
    colorNeutral: "#E6E2DD",
    borderRadius: "14px",
    fontFamily: '"Inter", system-ui, -apple-system, sans-serif',
  },
  elements: {
    rootBox: "w-full",
    card: "shadow-[0_8px_32px_rgba(120,60,20,0.08)] border border-[#E6E2DD] rounded-[24px]",
    headerTitle: "hidden",
    headerSubtitle: "hidden",
    socialButtonsBlockButton:
      "border border-[#E6E2DD] bg-white text-[#14110F] hover:bg-[#EFEDEA]/60 rounded-[14px]",
    formButtonPrimary:
      "bg-[#14110F] hover:bg-[#14110F]/90 text-white shadow-none rounded-full h-[44px] text-[14px] font-medium",
    footerActionLink: "text-[#14110F] font-medium underline",
    formFieldInput:
      "rounded-[14px] border border-[#E6E2DD] bg-[#F7F5F2] text-[#14110F] h-[48px] focus:ring-2 focus:ring-[#14110F]/40",
    formFieldLabel: "text-[#14110F] text-[13px] font-medium",
    identityPreviewText: "text-[#14110F]",
    dividerLine: "bg-[#E6E2DD]",
    dividerText: "text-[#7A7570]",
  },
} as const;
