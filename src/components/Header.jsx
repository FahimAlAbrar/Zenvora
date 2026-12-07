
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
import LocationModal from "./LocationModel";

export default function Header() {
  const [country, setCountry] = useState("Bangladesh");
  const [zip, setZip] = useState("5700");
  const [locationOpen, setLocationOpen] = useState(false);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  const location = `${country}, ${zip}`;

  function saveLocation(selectedCountry, selectedZip) {
    setCountry(selectedCountry);
    setZip(selectedZip);
    setLocationOpen(false);
  }

  return (
    <header className="relative z-50 w-full bg-white">

      {/* TOP NAVIGATION */}
      <div className="hidden h-9 items-center justify-between border-b border-gray-100 px-5 text-xs md:flex lg:px-[4%] xl:px-[5%] 2xl:px-[8%]">

        <div className="flex items-center gap-6 whitespace-nowrap">
          <span>
            Hi!{" "}
            <Link href="/login" className="text-blue-700 underline">
              Sign in
            </Link>{" "}
            or{" "}
            <Link href="/register" className="text-blue-700 underline">
              register
            </Link>
          </span>

          <Link href="#">Deals</Link>
          <Link href="#">Brand Outlet</Link>
          <Link href="#">Help & Contact</Link>
        </div>

        <div className="flex items-center gap-5 whitespace-nowrap lg:gap-7">

          <button
            type="button"
            onClick={() => setLocationOpen(true)}
            className="flex items-center gap-2 transition hover:text-blue-600"
          >
            <Truck size={16} />
            {location}
          </button>

          <Link href="#" className="flex items-center gap-1">
            Sell <ChevronDown size={13} />
          </Link>

          <Link href="#" className="flex items-center gap-1">
            Watchlist <ChevronDown size={13} />
          </Link>

          <Link href="#" className="flex items-center gap-1">
            My eBay <ChevronDown size={13} />
          </Link>

          <button aria-label="Notifications">
            <Bell size={19} />
          </button>

          <Link href="#" aria-label="Shopping cart">
            <ShoppingCart size={21} />
          </Link>
        </div>
      </div>

      {/* DESKTOP MAIN HEADER */}
      <div className="hidden min-h-[82px] items-center gap-4 px-5 md:flex lg:px-[4%] xl:px-[5%] 2xl:px-[8%]">

        {/* LOGO */}
        <Link href="/" className="flex shrink-0 items-center">
          <span className="text-[50px] font-normal leading-none tracking-[-5px]">
            <span className="text-[#3665f3]">e</span>
            <span className="text-[#e53238]">b</span>
            <span className="text-[#f5af02]">a</span>
            <span className="text-[#86b817]">y</span>
          </span>
        </Link>

        {/* CATEGORY */}
        <button className="hidden shrink-0 items-center gap-2 text-left text-xs leading-4 text-gray-600 lg:flex">
          <span>
            Shop by
            <br />
            category
          </span>
          <ChevronDown size={14} />
        </button>

        {/* SEARCH */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex h-[46px] min-w-0 flex-1 items-center overflow-hidden rounded-full border-2 border-gray-800 transition focus-within:border-blue-600"
        >
          <Search size={21} className="ml-4 shrink-0 text-gray-500" />

          <input
            type="search"
            placeholder="Search for anything"
            className="h-full min-w-0 flex-1 px-3 text-sm outline-none lg:text-base"
          />

          <button
            type="button"
            aria-label="Search by image"
            className="hidden h-full items-center justify-center border-l border-gray-200 px-4 transition hover:bg-gray-50 sm:flex"
          >
            <Camera size={19} />
          </button>

          <div className="relative hidden h-full items-center border-l border-gray-200 sm:flex">
            <select className="h-full w-[145px] appearance-none bg-white px-3 pr-8 text-xs text-gray-600 outline-none">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Sports</option>
            </select>
            <ChevronDown
              size={14}
              className="pointer-events-none absolute right-3 text-gray-600"
            />
          </div>
        </form>

        {/* SEARCH BUTTON */}
        <button className="h-[46px] w-[125px] shrink-0 rounded-full bg-[#3665f3] text-sm font-bold text-white transition hover:bg-blue-700 lg:w-[160px]">
          Search
        </button>

        <Link
          href="#"
          className="hidden shrink-0 text-xs text-gray-600 hover:underline xl:block"
        >
          Advanced
        </Link>
      </div>

      {/* MOBILE HEADER */}
      <div className="relative px-4 py-3 md:hidden">

        <div className="flex min-h-12 items-center justify-between gap-2">

          {/* MOBILE LOGO */}
          <div className="min-w-0">
            <Link href="/" className="flex w-fit items-center">
              <span className="text-[40px] leading-[38px] tracking-[-4px]">
                <span className="text-[#3665f3]">e</span>
                <span className="text-[#e53238]">b</span>
                <span className="text-[#f5af02]">a</span>
                <span className="text-[#86b817]">y</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setLocationOpen(true)}
              className="flex items-center gap-1 pt-1 text-[11px] text-gray-600"
            >
              <MapPin size={13} />
              <span className="max-w-[130px] truncate">{location}</span>
              <ChevronDown size={12} />
            </button>
          </div>

          {/* MOBILE ICONS */}
          <nav className="flex shrink-0 items-center gap-1">

            <button
              type="button"
              onClick={() => setMobileSearchOpen(!mobileSearchOpen)}
              aria-label="Toggle search"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              {mobileSearchOpen ? <X size={21} /> : <Search size={21} />}
            </button>

            <Link
              href="#"
              aria-label="Account"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <UserRound size={21} />
            </Link>

            <Link
              href="#"
              aria-label="Shopping cart"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              <ShoppingCart size={21} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="rounded-full p-2 hover:bg-gray-100"
            >
              {mobileMenuOpen ? (
                <X size={21} />
              ) : (
                <EllipsisVertical size={21} />
              )}
            </button>
          </nav>
        </div>

        {/* MOBILE SEARCH */}
        {mobileSearchOpen && (
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-4 flex h-11 items-center rounded-full border-2 border-gray-800 px-3"
          >
            <Search size={19} className="shrink-0 text-gray-500" />

            <input
              type="search"
              placeholder="Search for anything"
              autoFocus
              className="h-full min-w-0 flex-1 px-3 text-sm outline-none"
            />

            <button
              type="submit"
              className="text-sm font-semibold text-blue-600"
            >
              Search
            </button>
          </form>
        )}

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="absolute right-4 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">

            {[
              "Sign in or register",
              "Deals",
              "Brand Outlet",
              "Help & Contact",
              "Sell",
              "Watchlist",
              "My eBay",
            ].map((item) => (
              <Link
                href="#"
                key={item}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-5 py-3 text-sm text-gray-700 transition hover:bg-gray-50 hover:text-blue-600"
              >
                {item}
              </Link>
            ))}

            <div className="my-1 border-t border-gray-100" />

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setLocationOpen(true);
              }}
              className="flex w-full items-center gap-3 px-5 py-3 text-sm text-gray-700 hover:bg-gray-50"
            >
              <Truck size={17} />
              Shipping & delivery
            </button>
          </div>
        )}
      </div>

      {/* LOCATION MODAL */}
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
