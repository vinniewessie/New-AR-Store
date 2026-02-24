import Link from "next/link";
import { Mail, ArrowLeft } from "lucide-react";

export default function SignUpSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="w-full max-w-md text-center">
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
          <div className="w-16 h-16 bg-[#ff3366]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-[#ff3366]" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-white mb-3">Check Your Email</h1>
          <p className="text-neutral-400 text-sm leading-relaxed mb-8">
            {"We've sent a confirmation link to your email address. Please click the link to verify your account and start shopping."}
          </p>
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-2 text-sm text-[#ff3366] hover:underline font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
