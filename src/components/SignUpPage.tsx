import { SignUp, useAuth } from "@clerk/clerk-react";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { credNovaClerkAppearance } from "@/lib/credNovaClerkAppearance";
import { CredNovaMark } from "./CredNovaMark";

const SignUpPage = () => {
  const { isSignedIn, userId } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isSignedIn && userId) {
      navigate("/redirector");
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
            <div className="text-xs text-[#7A7570]">Create your account</div>
          </div>
        </div>
        <SignUp
          path="/sign-up"
          routing="path"
          signInUrl="/sign-in"
          afterSignUpUrl="/redirector"
          appearance={credNovaClerkAppearance}
        />
      </div>
    </div>
  );
};

export default SignUpPage;