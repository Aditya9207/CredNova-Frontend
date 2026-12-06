import { SignIn, useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { credNovaClerkAppearance } from "@/lib/credNovaClerkAppearance";
import { CredNovaMark } from "./CredNovaMark";

const SignInPage = () => {
  const { isSignedIn, userId } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState<'user' | 'admin'>(() => {
    return (sessionStorage.getItem("loginRole") as 'user' | 'admin') || 'user';
  });

  const handleRoleChange = (newRole: 'user' | 'admin') => {
    setRole(newRole);
    sessionStorage.setItem("loginRole", newRole);
  };

  useEffect(() => {
    if (isSignedIn && userId) {
      navigate(`/redirector`);
    }
  }, [isSignedIn, userId, navigate]);

  return (
    <div
      className="relative min-h-screen w-full py-10 px-4 flex flex-col items-center justify-center overflow-y-auto overflow-x-clip"
      style={{ backgroundColor: "var(--cn-bg, #EFEDEA)", color: "var(--cn-ink, #14110F)", fontFamily: "var(--cn-font-sans, Inter, sans-serif)" }}
    >
      <div
        aria-hidden="true"
        className="fixed -left-32 top-16 w-[340px] h-[520px] rounded-full pointer-events-none z-0"
        style={{ background: "linear-gradient(180deg, #FFC4A3, #FF8A4C)", opacity: 0.45, filter: "blur(80px)" }}
      />
      <div
        aria-hidden="true"
        className="fixed -right-32 -top-16 w-[480px] h-[480px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, #FF8A4C, #FFC4A3)", opacity: 0.4, filter: "blur(80px)" }}
      />
      <div className="relative z-10 w-full max-w-md my-auto">
        <div className="wirely-auth-brand">
          <CredNovaMark className="wirely-auth-brand__mark" />
          <div>
            <div className="cn-display text-2xl font-bold uppercase tracking-wider text-[#14110F]">CREDNOVA</div>
            <div className="text-xs text-[#7A7570]">Sign in to continue</div>
          </div>
        </div>

        {/* User / Admin Toggle */}
        <div className="mb-6 flex justify-center">
          <div className="flex w-full max-w-[240px] rounded-full bg-slate-100 p-1 shadow-inner">
            <button
              type="button"
              onClick={() => handleRoleChange('user')}
              className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors duration-200 ${
                role === 'user' ? 'text-slate-900 shadow-sm bg-white' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              User
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange('admin')}
              className={`flex-1 rounded-full py-2 text-sm font-semibold transition-colors duration-200 ${
                role === 'admin' ? 'text-slate-900 shadow-sm bg-white' : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

        <SignIn
          path="/sign-in"
          routing="path"
          signUpUrl="/sign-up"
          afterSignInUrl="/redirector"
          appearance={credNovaClerkAppearance}
        />
      </div>
    </div>
  );
};

export default SignInPage;