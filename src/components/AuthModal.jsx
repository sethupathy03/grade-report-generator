import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { IoClose, IoMailOutline, IoLockClosedOutline, IoPersonOutline, IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { FcGoogle } from "react-icons/fc";
import { FaGraduationCap } from "react-icons/fa6";

export default function AuthModal({ isOpen, onClose, initialMode = "signin" }) {
  const {
    loginWithEmail,
    signUpWithEmail,
    loginWithGoogle,
    resetPassword,
  } = useAuth();

  const [mode, setMode] = useState(initialMode); // 'signin', 'signup', 'forgot'
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      if (mode === "signin") {
        await loginWithEmail(email, password);
        onClose();
      } else if (mode === "signup") {
        if (!password || password.length < 6) {
          setError("Password must be at least 6 characters.");
          setLoading(false);
          return;
        }
        await signUpWithEmail(email, password, name);
        onClose();
      } else if (mode === "forgot") {
        if (!email) {
          setError("Please enter your email address.");
          setLoading(false);
          return;
        }
        await resetPassword(email);
        setSuccessMessage("Password reset email sent! Check your inbox.");
      }
    } catch (err) {
      console.error("Auth error:", err);
      let msg = err.message || "An error occurred during authentication.";
      if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
        msg = "Invalid email or password.";
      } else if (err.code === "auth/email-already-in-use") {
        msg = "An account with this email already exists.";
      } else if (err.code === "auth/weak-password") {
        msg = "Password should be at least 6 characters.";
      } else if (err.code === "auth/operation-not-allowed") {
        msg = "Email/Password provider is disabled in Firebase Console. Go to Authentication -> Sign-in method -> Email/Password and enable it.";
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      console.error("Google sign in error:", err);
      let msg = err.message || "Failed to sign in with Google.";
      if (err.code === "auth/operation-not-allowed") {
        msg = "Google Sign-in is not enabled in Firebase Console. Enable it in Authentication -> Sign-in method.";
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs transition-opacity animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all">
        {/* Header decoration */}
        <div className="bg-gradient-to-r from-[#004AC6] to-[#2563EB] p-6 text-white text-center relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <IoClose className="text-2xl" />
          </button>
          
          <div className="inline-flex items-center justify-center w-12 h-12 bg-white/15 rounded-2xl mb-2 backdrop-blur-xs">
            <FaGraduationCap className="text-2xl text-white" />
          </div>
          <h2 className="text-2xl font-bold">
            {mode === "signin" && "Welcome Back"}
            {mode === "signup" && "Create an Account"}
            {mode === "forgot" && "Reset Password"}
          </h2>
          <p className="text-blue-100 text-sm mt-1">
            {mode === "signin" && "Sign in to access your reports in Firebase"}
            {mode === "signup" && "Save all your semester reports securely in Cloud Firestore"}
            {mode === "forgot" && "Enter your email to receive recovery instructions"}
          </p>
        </div>

        {/* Tab Switcher (SignIn / SignUp) */}
        {mode !== "forgot" && (
          <div className="flex border-b border-gray-100 px-6 pt-4">
            <button
              onClick={() => { setMode("signin"); setError(""); }}
              className={`flex-1 pb-3 text-sm font-semibold transition-all border-b-2 ${
                mode === "signin"
                  ? "border-[#004AC6] text-[#004AC6]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => { setMode("signup"); setError(""); }}
              className={`flex-1 pb-3 text-sm font-semibold transition-all border-b-2 ${
                mode === "signup"
                  ? "border-[#004AC6] text-[#004AC6]"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Sign Up
            </button>
          </div>
        )}

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-600 leading-relaxed">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
              {successMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                  Full Name
                </label>
                <div className="relative flex items-center">
                  <IoPersonOutline className="absolute left-3.5 text-gray-400 text-lg" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20 focus:border-[#004AC6]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                Email Address
              </label>
              <div className="relative flex items-center">
                <IoMailOutline className="absolute left-3.5 text-gray-400 text-lg" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@university.edu"
                  className="w-full pl-10 pr-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20 focus:border-[#004AC6]"
                />
              </div>
            </div>

            {mode !== "forgot" && (
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-gray-600">
                    Password
                  </label>
                  {mode === "signin" && (
                    <button
                      type="button"
                      onClick={() => setMode("forgot")}
                      className="text-xs text-[#004AC6] hover:underline"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative flex items-center">
                  <IoLockClosedOutline className="absolute left-3.5 text-gray-400 text-lg" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#004AC6]/20 focus:border-[#004AC6]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <IoEyeOffOutline className="text-lg" /> : <IoEyeOutline className="text-lg" />}
                  </button>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-[#004AC6] hover:bg-[#003da6] text-white font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer disabled:opacity-50 text-sm flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : mode === "signin" ? (
                "Sign In"
              ) : mode === "signup" ? (
                "Create Account"
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>

          {mode === "forgot" && (
            <div className="text-center mt-3">
              <button
                type="button"
                onClick={() => setMode("signin")}
                className="text-xs text-[#004AC6] font-medium hover:underline"
              >
                Back to Sign In
              </button>
            </div>
          )}

          {mode !== "forgot" && (
            <>
              <div className="relative flex py-4 items-center">
                <div className="flex-grow border-t border-gray-200"></div>
                <span className="shrink mx-3 text-xs text-gray-400">or continue with</span>
                <div className="flex-grow border-t border-gray-200"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 px-4 border border-gray-200 rounded-xl hover:bg-gray-50 text-xs font-semibold text-gray-700 shadow-xs transition-colors cursor-pointer"
              >
                <FcGoogle className="text-lg" />
                <span>Continue with Google</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
