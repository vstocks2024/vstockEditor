"use client";
import { memo } from "react";
// import { FcGoogle } from "react-icons/fc";
import { FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { useState } from "react";
import {
  Exactly10Digits,
  Exactly6Digits,
} from "../../../../functions/validations";
import { useRouter } from "next/navigation";

const Login = () => {
  const [mobileState, setMobileState] = useState<boolean>(false);
  const [otpState, setOtpState] = useState<boolean>(false);
  const router = useRouter();
  // const pathname=usePathname();
  return (
    <div className="flex flex-col items-center justify-between w-full xl:w-[60%] p-6 font-[family-name:var(--font-open-sans)]">
      <div className="mb-10 gap-6 px-4 flex flex-col items-center justify-start w-full max-w-md">
        <h1 className="text-2xl lg:text-3xl text-center font-bold text-[var(--color-primary)]">
          Login / Sign Up
        </h1>
        <div className="flex flex-col gap-4 justify-center items-center">
          <div className="flex flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => router.push("/pages/auth")}
              className="rounded-full border-2 border-[var(--color-text-muted)] p-3 text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              aria-label="Sign in with Google"
            >
              <FaGoogle size={28} />
            </button>
            {/* <button
              type="button"
              className="rounded-full border-2 border-[var(--color-text-muted)] p-3 text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
              aria-label="Sign in with Facebook"
            >
              <FaFacebookF size={28} />
            </button> */}
          </div>
          <p className="text-base text-center text-[var(--color-text-muted)]">
            or continue with OTP
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full mt-4">
          <div className="relative flex flex-row items-center w-full">
            <input
              onChange={(e) => setMobileState(Exactly10Digits(e.target.value))}
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-muted)] px-4 py-3 pr-24 placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition"
              placeholder="Mobile Number"
              type="tel"
            />
            <button
              type="button"
              className={`absolute right-1 top-1/2 -translate-y-1/2 rounded-md px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] ${
                mobileState
                  ? "bg-[var(--color-primary)] text-white hover:opacity-90"
                  : "bg-[var(--color-border-card)] text-[var(--color-text-muted)] cursor-not-allowed"
              }`}
            >
              Get OTP
            </button>
          </div>
          <input
            onChange={(e) => setOtpState(Exactly6Digits(e.target.value))}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-muted)] px-4 py-3 placeholder-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] transition"
            placeholder="Enter 6 digits OTP here"
            type="text"
            inputMode="numeric"
            maxLength={6}
          />
          <button
            type="button"
            disabled={!otpState || !mobileState}
            className={`w-full rounded-full py-4 px-8 text-base font-semibold text-white transition focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:ring-offset-2 ${
              otpState && mobileState
                ? "bg-[var(--color-primary)] hover:opacity-90"
                : "bg-[var(--color-border-card)] cursor-not-allowed opacity-70"
            }`}
          >
            Verify and Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default memo(Login);
