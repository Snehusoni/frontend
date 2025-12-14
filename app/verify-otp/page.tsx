"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

export default function VerifyOtpPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const emailParam = searchParams.get("email") || "";

  const [email] = useState(emailParam);
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    if (!emailParam) {
      setMessage("Missing email in query. Please register first.");
    }
  }, [emailParam]);

  const verify = async () => {
    setLoading(true);
    setMessage(null);
    try {
      const res = await fetch("http://localhost:4000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otp }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Verification failed");

      // success
      alert("Email verified successfully");
      router.push("/login");
    } catch (err: any) {
      setMessage(err.message || "Error verifying OTP");
    } finally {
      setLoading(false);
    }
  };

  const resend = async () => {
    setResendLoading(true);
    setMessage(null);
    try {
      const res = await fetch("http://localhost:4000/api/auth/resend-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Resend failed");
      if (!res.ok) {
        console.log("Hii This is error", res);
      }
      console.log("Hii This is success", res);
      setMessage("OTP resent. Check your email.");
    } catch (err: any) {
      setMessage(err.message || "Error resending OTP");
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">🔐 Verify Email</h1>

      <div className="space-y-4">
        {/* Email (Read Only) */}
        <div>
          <label className="block text-sm font-medium mb-1">Email</label>
          <input
            value={email}
            readOnly
            className="w-full border p-2 rounded bg-gray-100 text-gray-600 cursor-not-allowed"
          />
        </div>

        {/* OTP Input */}
        <div>
          <label className="block text-sm font-medium mb-1">OTP</label>
          <input
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            className="w-full border p-2 rounded"
          />
        </div>

        {/* Verify Button */}
        <button
          onClick={verify}
          disabled={loading || !otp}
          className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
        >
          {loading ? "Verifying..." : "Verify OTP"}
        </button>

        {/* Resend OTP Button */}
        <button
          onClick={resend}
          disabled={resendLoading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {resendLoading ? "Resending..." : "Resend OTP"}
        </button>

        {/* Message */}
        {message && <p className="text-center text-red-600 mt-2">{message}</p>}
      </div>
    </div>
  );
}