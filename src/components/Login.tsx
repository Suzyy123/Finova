import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import authImage from "../assets/authentication.png";
import {
  doSignInWithEmailAndPassword,
  doPasswordReset,
  doSignInWithGoogle,
} from "../firebase/Auth";
import { useAuth } from "./auth/AuthProvider";
import { LoginSchema } from "../validation/formik";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock, faXmark } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  // ✅ ALL hooks must be declared first — no early returns before this block
  const { userLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [isSigningIn, setIsSigningIn] = useState(false);
  const [isGoogleSigningIn, setIsGoogleSigningIn] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetSending, setResetSending] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);
  const [resetError, setResetError] = useState<string | null>(null);

  const onSubmit = async (values: { email: string; password: string }) => {
    if (isSigningIn) return;
    setIsSigningIn(true);
    try {
      await doSignInWithEmailAndPassword(values.email, values.password);
      alert("Successfully signed in!");
      navigate("/landing/grid");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setIsSigningIn(false);
    }
  };

  // ✅ useFormik is a hook — must be called before any conditional return
  const { values, handleChange, handleBlur, handleSubmit, touched, errors } =
    useFormik({
      initialValues: { email: "", password: "" },
      validationSchema: LoginSchema,
      onSubmit,
    });

  const handleGoogleSignIn = async () => {
    if (isGoogleSigningIn) return;
    setIsGoogleSigningIn(true);
    try {
      await doSignInWithGoogle();
      navigate("/landing/grid");
    } catch (error: any) {
      if (error.code !== "auth/popup-closed-by-user") {
        alert(error.message);
      }
    } finally {
      setIsGoogleSigningIn(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!resetEmail.trim()) {
      setResetError("Please enter your email address.");
      return;
    }
    setResetSending(true);
    setResetError(null);
    try {
      await doPasswordReset(resetEmail.trim());
      setResetSuccess(true);
    } catch (error: any) {
      if (error.code === "auth/user-not-found") {
        setResetError("No account found with this email.");
      } else if (error.code === "auth/invalid-email") {
        setResetError("Please enter a valid email address.");
      } else {
        setResetError("Something went wrong. Please try again.");
      }
    } finally {
      setResetSending(false);
    }
  };

  const handleCloseModal = () => {
    setShowForgotModal(false);
    setResetEmail("");
    setResetError(null);
    setResetSuccess(false);
  };

  // ✅ Early return AFTER all hooks
  if (userLoggedIn) {
    return <Navigate to="/landing/grid" replace />;
  }

  return (
    <div className="flex w-full h-screen bg-gray-50">
      {/* Left – Login form */}
      <div className="flex w-full lg:w-1/2 items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white px-10 py-20 rounded-3xl border-2 border-gray-100 w-[450px]"
        >
          <h1 className="text-5xl font-semibold">Welcome Back</h1>
          <p className="font-medium text-lg text-gray-500 mt-4">
            Welcome back! Please enter your details
          </p>

          <div className="mt-8">
            {/* Email */}
            <div className="mb-4 relative">
              <label className="text-lg font-medium">Email</label>
              <input
                id="email"
                name="email"
                type="text"
                placeholder="Enter email"
                autoComplete="off"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full mt-2 p-3 border rounded-xl"
              />
              <FontAwesomeIcon
                icon={faEnvelope}
                className="absolute right-4 top-[52px] text-gray-400"
              />
              {touched.email && errors.email && (
                <p className="text-red-500 text-sm">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div className="mb-4 relative">
              <label className="text-lg font-medium">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                autoComplete="off"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                className="w-full mt-2 p-3 border rounded-xl"
              />
              <FontAwesomeIcon
                icon={faLock}
                className="absolute right-4 top-[52px] text-gray-400"
              />
              {touched.password && errors.password && (
                <p className="text-red-500 text-sm">{errors.password}</p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="mt-8 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember" className="font-medium text-base text-gray-600">
                  Remember for 30 days
                </label>
              </div>
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="font-medium text-violet-500 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Buttons */}
            <div className="mt-8 flex flex-col gap-y-4">
              <button
                type="submit"
                disabled={isSigningIn || isGoogleSigningIn}
                className="py-3 rounded-xl bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white text-lg font-bold transition"
              >
                {isSigningIn ? "Signing in..." : "Sign in"}
              </button>

              {/* Google Sign In */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={isGoogleSigningIn || isSigningIn}
                className="flex rounded-xl border-2 border-gray-200 py-3 items-center justify-center gap-3 hover:bg-gray-50 disabled:opacity-50 transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                  <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.2 29.2 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.5 7.1 29 5 24 5 12.9 5 4 13.9 4 25s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.5-.4-3.9z"/>
                  <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16 19 13 24 13c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.5 7.1 29 5 24 5 16.3 5 9.7 9.3 6.3 14.7z"/>
                  <path fill="#4CAF50" d="M24 45c4.9 0 9.3-1.9 12.7-4.9l-5.9-5c-1.8 1.3-4 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2l-6.5 5C9.5 40.6 16.2 45 24 45z"/>
                  <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.5l5.9 5c-.4.4 6.1-4.5 6.1-13.5 0-1.3-.1-2.5-.4-3.9z"/>
                </svg>
                <span className="text-gray-700 font-medium">
                  {isGoogleSigningIn ? "Signing in..." : "Sign in with Google"}
                </span>
              </button>
            </div>

            {/* Sign up */}
            <div className="mt-8 flex justify-center items-center">
              <p className="font-medium text-base">Don't have an account?</p>
              <Link to="/register" className="text-violet-500 text-base font-medium ml-2">
                Sign up
              </Link>
            </div>
          </div>
        </form>
      </div>

      {/* Right – Image */}
      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100">
        <img src={authImage} alt="Authentication Illustration" className="w-full max-w-xl object-contain" />
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 w-[420px] shadow-xl relative">
            <button
              onClick={handleCloseModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
            >
              <FontAwesomeIcon icon={faXmark} size="lg" />
            </button>

            {resetSuccess ? (
              <div className="text-center">
                <div className="text-5xl mb-4">📬</div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2">Check your inbox</h2>
                <p className="text-gray-500 text-sm mb-6">
                  We sent a password reset link to{" "}
                  <span className="font-medium text-gray-700">{resetEmail}</span>.
                  Check your spam if you don't see it.
                </p>
                <button
                  onClick={handleCloseModal}
                  className="w-full py-3 rounded-xl bg-violet-500 hover:bg-violet-600 text-white font-semibold transition"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <>
                <h2 className="text-2xl font-semibold text-gray-800 mb-2">Forgot Password?</h2>
                <p className="text-gray-500 text-sm mb-6">
                  Enter your email and we'll send you a reset link.
                </p>
                <label className="text-sm font-medium text-gray-700 block mb-1">
                  Email Address
                </label>
                <div className="relative mb-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={resetEmail}
                    onChange={(e) => { setResetEmail(e.target.value); setResetError(null); }}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
                  />
                  <FontAwesomeIcon icon={faEnvelope} className="absolute right-4 top-3.5 text-gray-400" />
                </div>
                {resetError && <p className="text-red-500 text-sm mb-3">{resetError}</p>}
                <button
                  onClick={handleForgotPassword}
                  disabled={resetSending}
                  className="w-full py-3 rounded-xl bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white font-semibold transition"
                >
                  {resetSending ? "Sending..." : "Send Reset Link"}
                </button>
                <button
                  onClick={handleCloseModal}
                  className="w-full mt-3 py-3 rounded-xl border border-gray-200 text-gray-600 text-sm hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;