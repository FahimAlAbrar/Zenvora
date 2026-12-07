"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [accountType, setAccountType] = useState("personal");
  const [showPassword, setShowPassword] = useState(false);

  const isPersonal = accountType === "personal";

  return (
    <main className="min-h-screen w-full bg-white flex flex-col overflow-x-hidden">
      {/* Header */}
      <header className="w-full flex justify-between items-center gap-3 px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        {/* eBay Logo */}
        <Link
          href="/"
          className="shrink-0 text-4xl sm:text-2xl md:text-4xl lg:text-5xl font-bold leading-none tracking-tight"
        >
          <span className="text-red-500">e</span>
          <span className="text-blue-600">b</span>
          <span className="text-yellow-500">a</span>
          <span className="text-green-500">y</span>
        </Link>

        {/* Sign In */}
        <p className="text-[11px] sm:text-xs md:text-sm lg:text-base text-gray-600 text-right whitespace-nowrap">
          Already have an account?{" "}
          <Link
            href="/login"
            className="underline font-semibold text-gray-900 hover:text-blue-700"
          >
            Sign in
          </Link>
        </p>
      </header>

      {/* Main Content */}
      <section className="flex-1 grid grid-cols-1 lg:grid-cols-2 lg:gap-8 xl:gap-16">
        {/* Left Image - Desktop Only */}
        <div className="hidden lg:block w-full">
          <img
            key={accountType}
            src={
              isPersonal
                ? "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200"
                : "https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
            }
            alt={
              isPersonal
                ? "Friends enjoying time together"
                : "Business team working together"
            }
            className="w-full h-[calc(100vh-115px)] min-h-[550px] max-h-[850px] object-cover rounded-r-xl transition-all duration-500"
          />
        </div>

        {/* Registration Form */}
        <div className="w-full flex justify-center px-4 sm:px-6 py-8 sm:py-10 lg:py-8">
          <div className="w-full max-w-[500px]">
            <h1 className="text-3xl sm:text-xl lg:text-3xl font-bold mb-6 text-gray-900">
              Create an account
            </h1>

            {/* Account Type Toggle */}
            <div className="flex w-full h-11 sm:h-12 border border-gray-400 rounded-full p-1 mb-5 overflow-hidden">
              <button
                type="button"
                onClick={() => setAccountType("personal")}
                className={`flex-1 min-w-0 rounded-full text-xs sm:text-sm md:text-base font-medium transition-colors duration-200 ${
                  isPersonal ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                Personal
              </button>

              <button
                type="button"
                onClick={() => setAccountType("business")}
                className={`flex-1 min-w-0 rounded-full text-xs sm:text-sm md:text-base font-medium transition-colors duration-200 ${
                  !isPersonal ? "bg-black text-white" : "bg-white text-black"
                }`}
              >
                Business
              </button>
            </div>

            {/* Business Description */}
            {!isPersonal && (
              <p className="text-sm sm:text-base text-gray-900 leading-6 mb-5">
                Continue to register as a <strong>business or nonprofit</strong>
                , or if you plan to sell a large number of goods.
              </p>
            )}

            {/* Registration Form */}
            <form className="space-y-4">
              {/* Name */}
              {isPersonal ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="First name"
                    className="form-input"
                    required
                  />

                  <input
                    type="text"
                    placeholder="Last name"
                    className="form-input"
                    required
                  />
                </div>
              ) : (
                <input
                  type="text"
                  placeholder="Business name"
                  className="form-input"
                  required
                />
              )}

              {/* Email */}
              <input
                type="email"
                placeholder={isPersonal ? "Email" : "Business email"}
                className="form-input"
                required
              />

              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="form-input pr-16"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-700"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {/* Business Country Dropdown */}
              {!isPersonal && (
                <>
                  <select
                    className="form-input text-gray-600"
                    defaultValue=""
                    required
                  >
                    <option value="" disabled>
                      Where is your business registered?
                    </option>
                    <option value="Bangladesh">Bangladesh</option>
                    <option value="United States">United States</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="India">India</option>
                    <option value="Other">Other</option>
                  </select>

                  <p className="text-xs text-gray-500 -mt-2">
                    If your business isn't registered, select your country of
                    residence.
                  </p>

                  {/* Buying Only Checkbox */}
                  <label className="flex items-center gap-3 text-sm text-gray-900 py-1">
                    <input type="checkbox" className="w-5 h-5 accent-black" />
                    I'm only interested in buying on eBay for now
                  </label>
                </>
              )}

              {/* Personal Agreement */}
              {isPersonal && (
                <p className="text-xs text-gray-600 leading-5">
                  By selecting Create personal account, you agree to our{" "}
                  <a href="#" className="underline text-blue-800">
                    User Agreement
                  </a>{" "}
                  and acknowledge reading our{" "}
                  <a href="#" className="underline text-blue-800">
                    User Privacy Notice.
                  </a>
                </p>
              )}

              {/* Business Agreement */}
              {!isPersonal && (
                <p className="text-xs text-gray-600 leading-5">
                  By selecting <strong>Create business account</strong>, you
                  agree to our{" "}
                  <a href="#" className="underline text-blue-800">
                    User Agreement
                  </a>{" "}
                  and acknowledge reading our{" "}
                  <a href="#" className="underline text-blue-800">
                    User Privacy Notice.
                  </a>
                </p>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gray-300 hover:bg-gray-400 text-white font-bold rounded-full py-4 text-sm sm:text-base transition-colors"
              >
                Create {isPersonal ? "personal" : "business"} account
              </button>
            </form>

            {/* Social Login - Personal Only */}
            {isPersonal && (
              <>
                <div className="flex items-center gap-3 my-5">
                  <div className="h-px bg-gray-200 flex-1" />

                  <span className="text-xs whitespace-nowrap">
                    or continue with
                  </span>

                  <div className="h-px bg-gray-200 flex-1" />
                </div>

                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <button
                    type="button"
                    className="border rounded-full py-3 text-xs sm:text-sm font-semibold hover:bg-gray-50"
                  >
                    <span className="text-blue-500">G</span> Google
                  </button>

                  <button
                    type="button"
                    className="border rounded-full py-3 text-xs sm:text-sm font-semibold hover:bg-gray-50"
                  >
                    ● Apple
                  </button>

                  <button
                    type="button"
                    className="border rounded-full py-3 text-xs sm:text-sm font-semibold hover:bg-gray-50"
                  >
                    <span className="text-blue-600">f</span> Facebook
                  </button>
                </div>
              </>
            )}

            {/* Stay Signed In */}
            <label className="flex items-center gap-2 mt-5 text-sm">
              <input
                type="checkbox"
                defaultChecked
                className="w-5 h-5 accent-black"
              />
              Stay signed in
              <span className="text-gray-500">ⓘ</span>
            </label>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-[10px] text-gray-500 py-4 px-3">
        Copyright © 1995-2026 eBay Inc. All Rights Reserved.
        <div className="mt-2 leading-5">
          <a href="#" className="underline">
            Accessibility
          </a>
          ,{" "}
          <a href="#" className="underline">
            User Agreement
          </a>
          ,{" "}
          <a href="#" className="underline">
            Privacy
          </a>
          ,{" "}
          <a href="#" className="underline">
            Cookies
          </a>
        </div>
      </footer>

      {/* Global Input Styles */}
      <style jsx global>{`
        .form-input {
          width: 100%;
          min-width: 0;
          height: 45px;
          padding: 0 18px;
          border: 1px solid #c5c5c5;
          border-radius: 10px;
          background: #f8f8f8;
          font-size: 15px;
          outline: none;
          box-shadow: none;
          color: #191919;
          transition:
            border-color 0.2s,
            background 0.2s;
        }

        .form-input::placeholder {
          color: #666;
        }

        .form-input:focus,
        .form-input:focus-visible {
          border: 2px solid #000000;
          outline: none;
          box-shadow: none;
          background: #ffffff;
        }

        @media (max-width: 380px) {
          .form-input {
            font-size: 13px;
          }
        }
      `}</style>
    </main>
  );
}
