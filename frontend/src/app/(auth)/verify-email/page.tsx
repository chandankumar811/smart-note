"use client";

import { verifyEmail } from "@/lib/auth";
import { BookOpen, CheckCircle2, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function VerifyEmailPage() {
  const [error, setError] = useState("");
  const [verified, setVerified] = useState(false);
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const hasRun = useRef(false);

  // console.log("Token from frontend",token);

  const runVerification = async () => {
    try {
      await verifyEmail({ token });
      setVerified(true);
    } catch (err: any) {
      setError(
        err.response?.data?.message || "Verification link expired or invalid"
      );
    }
  };

  useEffect(() => {
    if (!token) {
      setError("Invalid verification link...");
      return;
    }

    if (hasRun.current) return;
    hasRun.current = true;

    runVerification();
  }, [token]);
  return (
    <div className="flex flex-col bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 items-center justify-center p-4 min-h-screen">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-lg">
          <BookOpen className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-800">Smart note</h1>
        <p className="text-gray-600 mt-2">
          Verify your account with your email.
        </p>
      </div>
      {verified && (
        <div className="bg-white rounded-2xl shadow-xl p-8 b2
        ackdrop-blur-sm bg-opacity-95 flex flex-col justify-center text-center">
          <h2 className="text-2xl font-bold text-green-500">Thank you!</h2>
          <CheckCircle2 className="w-20 h-20 text-green-400 mb-4 ml-auto mr-auto" />
          <h2 className="text-2xl font-bold text-green-500">
            Email verified successfully!
          </h2>
          <Link
            href="/login"
            className="w-full bg-primary-gradient text-white py-3 rounded-lg font-semibold  transform hover:-translate-y-0.5 ui-primary-hover cursor-pointer"
          >
            Go to Login
          </Link>
        </div>
      )}

      {error && (
        <div className="bg-white rounded-2xl shadow-xl p-8 backdrop-blur-sm bg-opacity-95 flex flex-col justify-center text-center">
          <h2 className="text-2xl font-bold text-red-500">OOPs!</h2>
          <TriangleAlert className="w-20 h-20 text-red-500 mb-4 ml-auto mr-auto"/>
          <h2 className="text-2xl text-red-500 p-2">{error}</h2>
          <button className="w-full bg-primary-gradient text-white py-3 rounded-lg font-semibold  transform hover:-translate-y-0.5 ui-primary-hover cursor-pointer">Resend email</button>
        </div>
      )}
      <p className="text-center text-gray-600 text-sm mt-6">
        By continuing, you agree to our{" "}
        <button className="text-indigo-600 hover:text-indigo-700">|
        </button>{" "}
        and{" "}
        <button className="text-indigo-600 hover:text-indigo-700">
          Privacy Policy
        </button>
      </p>
    </div>
  );
}
