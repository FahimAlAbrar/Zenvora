"use client";

import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen w-full bg-white flex flex-col overflow-x-hidden">
      {/* Logo Header */}
      <header className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <Link
          href="/"
          className="inline-flex text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight leading-none"
        >
          <span className="text-red-500">e</span>
          <span className="text-blue-600">b</span>
          <span className="text-yellow-500">a</span>
          <span className="text-green-500">y</span>
        </Link>
      </header>

      {/* Login Section */}
      <section className="flex flex-1 justify-center items-center w-full px-4 sm:px-6 py-8 sm:py-10">
        <div className="w-full max-w-[430px]">
          {/* Heading */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-5 sm:mb-6">
            Sign in to your account
          </h1>

          {/* Create Account */}
          <div className="flex flex-col xs:flex-row sm:flex-row items-start sm:items-center justify-between gap-3 bg-gray-100 rounded-xl sm:rounded-2xl p-1 sm:p-2 mb-2 sm:mb-3 lg:mb-4">
            <span className="font-semibold text-sm sm:text-base text-gray-800">
              New to eBay?
            </span>

            <Link
              href="/register"
              className="inline-flex items-center justify-center border border-gray-700 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold hover:bg-gray-200 transition-colors whitespace-nowrap"
            >
              Create account
            </Link>
          </div>

          {/* Login Form */}
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Email or username"
              autoComplete="username"
              className="login-input"
              required
            />

            <button
              type="submit"
              className="w-full min-h-12 sm:min-h-14 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-bold rounded-full text-sm sm:text-base transition-colors"
            >
              Continue
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6 sm:my-7">
            <div className="h-px bg-gray-300 flex-1" />

            <span className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">
              or
            </span>

            <div className="h-px bg-gray-300 flex-1" />
          </div>

          {/* Social Login */}

          <div className="space-y-3">
            {/* Google */}
            <button type="button" className="social-button">
              <span className="text-xl sm:text-2xl font-bold text-blue-600 shrink-0">
                G
              </span>
              <span className="text-sm sm:text-base">Continue with Google</span>
            </button>

            {/* Apple */}
            <button type="button" className="social-button">
              <svg
                viewBox="0 0 24 24"
                className="w-5 h-5 sm:w-6 sm:h-6 fill-black shrink-0"
                aria-hidden="true"
              >
                <path d="M16.37 12.18c.02 2.12 1.86 2.82 1.88 2.83-.02.05-.29 1.01-.96 2-.58.85-1.18 1.7-2.12 1.72-.93.02-1.23-.56-2.3-.56-1.07 0-1.4.54-2.28.58-.91.03-1.6-.92-2.18-1.76-1.19-1.72-2.1-4.87-.88-6.99.61-1.05 1.7-1.72 2.88-1.74.9-.02 1.74.61 2.3.61.55 0 1.58-.75 2.66-.64.45.02 1.72.18 2.54 1.36-.07.04-1.52.89-1.54 2.59ZM14.62 6.99c.48-.58.8-1.38.71-2.18-.69.03-1.53.46-2.03 1.04-.44.51-.83 1.33-.73 2.11.77.06 1.57-.39 2.05-.97Z" />
              </svg>

              <span className="text-sm sm:text-base">Continue with Apple</span>
            </button>

            {/* Facebook */}
            <button type="button" className="social-button">
              <span className="text-2xl sm:text-3xl font-bold text-blue-600 shrink-0">
                f
              </span>
              <span className="text-sm sm:text-base">
                Continue with Facebook
              </span>
            </button>
          </div>

          {/* Stay Signed In */}
          <label className="flex items-center gap-2 sm:gap-3 mt-6 sm:mt-7 text-xs sm:text-sm text-gray-800 cursor-pointer">
            <input
              type="checkbox"
              defaultChecked
              className="w-4 h-4 sm:w-5 sm:h-5 accent-black cursor-pointer"
            />

            <span>Stay signed in</span>

            <span
              className="text-gray-500"
              title="Keep your account signed in on this device"
            >
              ⓘ
            </span>
          </label>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full text-center text-[10px] sm:text-xs text-gray-600 px-4 py-5 sm:py-6">
        <p>Copyright © 1995-2026 eBay Inc. All Rights Reserved.</p>

        <div className="mt-2 flex flex-wrap justify-center items-center gap-x-2 gap-y-1 leading-5">
          <a href="#" className="underline hover:text-black">
            Accessibility
          </a>

          <span>·</span>

          <a href="#" className="underline hover:text-black">
            User Agreement
          </a>

          <span>·</span>

          <a href="#" className="underline hover:text-black">
            Privacy
          </a>

          <span>·</span>

          <a href="#" className="underline hover:text-black">
            Cookies
          </a>
        </div>
      </footer>

      {/* Global Styles */}
      <style jsx global>{`
        .login-input {
          width: 100%;
          min-width: 0;
          height: 48px;
          padding: 0 16px;
          border: 1px solid #c5c5c5;
          border-radius: 9px;
          background: #f8f8f8;
          font-size: 14px;
          outline: none;
          box-shadow: none;
          color: #191919;
          transition:
            border-color 0.2s,
            background 0.2s;
        }

        .login-input::placeholder {
          color: #666;
        }

        .login-input:focus,
        .login-input:focus-visible {
          border: 1px solid #000;
          outline: none;
          box-shadow: none;
          background: #fff;
        }

        .social-button {
          width: 100%;
          min-height: 48px;
          padding: 10px 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          border: 1px solid #888;
          border-radius: 9999px;
          background: white;
          color: #191919;
          font-size: 14px;
          font-weight: 600;
          transition:
            background 0.2s,
            border-color 0.2s;
        }

        .social-button:hover {
          background: #f7f7f7;
          border-color: #222;
        }

        .social-button:focus-visible {
          outline: 2px solid black;
          outline-offset: 2px;
        }

        @media (min-width: 640px) {
          .login-input {
            height: 54px;
            font-size: 15px;
          }

          .social-button {
            min-height: 54px;
            font-size: 14px;
            gap: 14px;
          }
        }

        @media (max-width: 380px) {
          .social-button {
            font-size: 12px;
            min-height: 46px;
            padding: 8px 10px;
            gap: 10px;
          }
        }
      `}</style>
    </main>
  );
}
