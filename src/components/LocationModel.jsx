
"use client";

import { useState } from "react";
import { X, ChevronDown } from "lucide-react";

export default function LocationModal({
  onClose,
  onConfirm,
  initialCountry = "Bangladesh",
  initialZip = "5700",
}) {
  const [country, setCountry] = useState(initialCountry);
  const [zip, setZip] = useState(initialZip);

  function handleSubmit(event) {
    event.preventDefault();

    if (!country || !zip.trim()) return;

    onConfirm(country, zip.trim());
  }

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[616px] rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
      >
        {/* Heading and Close Button */}
        <div className="flex items-start justify-between gap-3">
          <h2 className="pr-2 text-xl font-bold text-gray-900 sm:text-2xl">
            Are you shipping to {zip}?
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close popup"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 border-black text-black transition hover:bg-gray-100"
          >
            <X size={22} />
          </button>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-5 text-gray-800">
          Confirming helps us show products that can reach you,
          since some sellers only ship to certain areas.
        </p>

        {/* Country and Zip Code */}
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_112px]">

          {/* Country Dropdown */}
          <div className="relative rounded-lg border border-gray-400 px-4 py-1.5 focus-within:border-blue-600">
            <label
              htmlFor="location-country"
              className="block text-xs text-gray-500"
            >
              Country or Region
            </label>

            <select
              id="location-country"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              className="w-full appearance-none bg-transparent pr-6 text-base text-gray-900 outline-none"
            >
              <option value="Bangladesh">Bangladesh</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="India">India</option>
              <option value="Canada">Canada</option>
              <option value="Australia">Australia</option>
              <option value="Pakistan">Pakistan</option>
            </select>

            <ChevronDown
              size={16}
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-700"
            />
          </div>

          {/* Zip Code */}
          <div className="rounded-lg border border-gray-400 px-4 py-1.5 focus-within:border-blue-600">
            <label
              htmlFor="location-zipcode"
              className="block text-xs text-gray-500"
            >
              Zipcode
            </label>

            <input
              id="location-zipcode"
              type="text"
              value={zip}
              onChange={(event) => setZip(event.target.value)}
              placeholder="Zipcode"
              className="w-full bg-transparent text-base text-gray-900 outline-none"
              required
            />
          </div>
        </div>

        {/* Confirm Button */}
        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-[#3665f3] py-3 text-sm font-bold text-white transition hover:bg-blue-700"
        >
          Confirm
        </button>
      </form>
    </div>
  );
}
