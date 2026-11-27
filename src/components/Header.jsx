
"use client";

import { useState } from "react";

import {
  Search,
  Camera,
  ChevronDown,
  Bell,
  ShoppingCart,
  Truck,
  UserRound,
  EllipsisVertical,
  MapPin,
  X,
} from "lucide-react";

import Link from "next/link";
import LocationModal from "./LocationModel"

export default function Header() {
  // Location States
  const [country, setCountry] = useState("Bangladesh");
  const [zip, setZip] = useState("5700");
  const [locationOpen, setLocationOpen] = useState(false);

  // Mobile States
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  // Display Location
  const location = `${country}, ${zip}`;

  // Open Location Popup
  function openLocationEditor() {
    setLocationOpen(true);
  }

  // Save Location
  function saveLocation(selectedCountry, selectedZip) {
    setCountry(selectedCountry);
    setZip(selectedZip);
    setLocationOpen(false);
  }

  return (
    <header className="relative w-full border-t-2 border-gray-800 bg-white">

      {/* ================= TOP NAVIGATION ================= */}

      <div className="hidden h-[31px] items-center justify-between border-b border-gray-100 px-4 text-[12px] md:flex lg:px-[10.2%]">

        {/* Left Navigation */}
        <div className="flex items-center gap-7 whitespace-nowrap">
          <span>
            Hi!{" "}
            <a href="#" className="text-blue-700 underline">
              Sign in
            </a>{" "}
            or{" "}
            <a href="#" className="text-blue-700 underline">
              register
            </a>
          </span>

          <a href="#">Deals</a>
          <a href="#">Brand Outlet</a>
          <a href="#">Help & Contact</a>
        </div>

        {/* Right Navigation */}
        <div className="hidden items-center gap-7 whitespace-nowrap md:flex">

          {/* Location Button */}
          <button
            type="button"
            onClick={openLocationEditor}
            className="flex cursor-pointer items-center gap-2"
            aria-expanded={locationOpen}
          >
            <Truck size={17} />
            {location}
          </button>

          <a href="#" className="flex items-center gap-1">
            Sell <ChevronDown size={13} />
          </a>

          <a href="#" className="flex items-center gap-1">
            Watchlist <ChevronDown size={13} />
          </a>

          <a href="#" className="flex items-center gap-1">
            My eBay <ChevronDown size={13} />
          </a>

          <Bell size={19} className="cursor-pointer" />

          <ShoppingCart size={21} className="cursor-pointer" />
        </div>
      </div>

      {/* ================= MAIN DESKTOP HEADER ================= */}

      <div className="hidden min-h-[79px] flex-wrap items-center gap-3 px-4 py-3 md:flex lg:flex-nowrap lg:px-[10.2%] lg:py-0">

        {/* eBay Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <span className="text-[50px] font-normal leading-none tracking-[-5px]">
            <span className="text-[#3665f3]">e</span>
            <span className="text-[#e53238]">b</span>
            <span className="text-[#f5af02]">a</span>
            <span className="text-[#86b817]">y</span>
          </span>
        </Link>

        {/* Category */}
        <button className="hidden shrink-0 items-center gap-2 text-left text-xs leading-[14px] text-gray-600 sm:flex">
          <span>
            Shop by
            <br />
            category
          </span>
          <ChevronDown size={14} />
        </button>

        {/* Search Bar */}
        <div className="flex h-[45px] min-w-0 flex-1 items-center overflow-hidden rounded-full border-2 border-[#222]">

          <Search size={21} className="ml-4 shrink-0 text-gray-500" />

          <input
            type="text"
            placeholder="Search for anything"
            className="h-full min-w-0 flex-1 px-3 text-[16px] text-gray-800 outline-none placeholder:text-gray-500"
          />

          <button className="hidden h-full items-center justify-center border-r border-gray-300 px-4 sm:flex">
            <Camera size={19} />
          </button>

          <div className="hidden h-full items-center sm:flex">
            <select className="h-full w-[155px] cursor-pointer bg-white px-3 text-xs text-gray-600 outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Sports</option>
            </select>

            <ChevronDown
              size={14}
              className="-ml-5 mr-3 pointer-events-none text-gray-700"
            />
          </div>
        </div>

        {/* Search Button */}
        <button className="h-[44px] w-full shrink-0 rounded-full bg-[#3665f3] text-sm font-bold text-white transition-colors hover:bg-blue-700 sm:w-[168px]">
          Search
        </button>

        {/* Advanced Search */}
        <a
          href="#"
          className="hidden whitespace-nowrap text-[11px] text-gray-600 lg:block"
        >
          Advanced
        </a>
      </div>

      {/* ================= MOBILE HEADER ================= */}

      <div className="relative px-4 py-3 md:hidden">

        <div className="flex min-h-12 items-center justify-between gap-3">

          {/* Mobile Logo and Location */}
          <div className="relative min-w-0">

            <Link href="/" className="flex w-fit items-center">
              <span className="text-[40px] font-normal leading-[38px] tracking-[-4px]">
                <span className="text-[#3665f3]">e</span>
                <span className="text-[#e53238]">b</span>
                <span className="text-[#f5af02]">a</span>
                <span className="text-[#86b817]">y</span>
              </span>
            </Link>

            {/* Mobile Location Button */}
            <button
              type="button"
              onClick={openLocationEditor}
              className="flex cursor-pointer items-center gap-1 pt-1 text-[11px] leading-4 text-gray-700"
              aria-expanded={locationOpen}
            >
              <MapPin size={13} className="shrink-0 text-gray-500" />

              <span className="max-w-[155px] truncate">
                {location}
              </span>

              <ChevronDown size={12} className="shrink-0" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav
            aria-label="Mobile navigation"
            className="flex shrink-0 items-center gap-3"
          >

            {/* Search Toggle */}
            <button
              type="button"
              onClick={() =>
                setMobileSearchOpen((open) => !open)
              }
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label={
                mobileSearchOpen ? "Close search" : "Open search"
              }
              aria-expanded={mobileSearchOpen}
            >
              {mobileSearchOpen ? (
                <X size={22} />
              ) : (
                <Search size={22} />
              )}
            </button>

            {/* Account */}
            <Link
              href="#"
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label="Your account"
            >
              <UserRound size={22} />
            </Link>

            {/* Cart */}
            <Link
              href="/"
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} />
            </Link>

            {/* More Options */}
            <button
              type="button"
              onClick={() =>
                setMobileMenuOpen((open) => !open)
              }
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label={
                mobileMenuOpen ? "Close menu" : "More options"
              }
              aria-expanded={mobileMenuOpen}
            >
              <EllipsisVertical size={22} />
            </button>
          </nav>
        </div>

        {/* Mobile Search Bar */}
        {mobileSearchOpen && (
          <form
            onSubmit={(event) => event.preventDefault()}
            className="mt-3 flex h-11 items-center rounded-full border-2 border-gray-800 px-3"
          >
            <Search size={19} className="shrink-0 text-gray-500" />

            <input
              type="search"
              placeholder="Search for anything"
              className="h-full min-w-0 flex-1 px-3 text-[15px] text-gray-800 outline-none placeholder:text-gray-500"
              autoFocus
            />

            <button
              type="submit"
              className="text-sm font-semibold text-[#3665f3]"
            >
              Search
            </button>
          </form>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute right-4 top-full z-40 mt-1 w-56 rounded-lg border border-gray-200 bg-white py-2 shadow-lg">

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Sign in or register
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Deals
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Brand Outlet
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Help & Contact
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Sell
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              Watchlist
            </a>

            <a href="#" className="block px-4 py-2 text-sm text-gray-800">
              My eBay
            </a>

            <a
              href="#"
              className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800"
            >
              <Bell size={16} />
              Notifications
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openLocationEditor();
              }}
              className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-gray-800"
            >
              <Truck size={16} />
              Shipping & delivery
            </button>
          </div>
        )}
      </div>

      {/* ================= LOCATION MODAL ================= */}

      {locationOpen && (
        <LocationModal
          onClose={() => setLocationOpen(false)}
          onConfirm={saveLocation}
          initialCountry={country}
          initialZip={zip}
        />
      )}

    </header>
  );
}
