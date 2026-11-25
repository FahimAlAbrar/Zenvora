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

export default function Header() {
  const [location, setLocation] = useState("Bangladesh, 5700");
  const [locationDraft, setLocationDraft] = useState(location);
  const [locationOpen, setLocationOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);

  function openLocationEditor() {
    setLocationDraft(location);
    setLocationOpen((open) => !open);
  }

  function saveLocation(event) {
    event.preventDefault();
    const nextLocation = locationDraft.trim();
    if (nextLocation) {
      setLocation(nextLocation);
      setLocationOpen(false);
    }
  }

  return (
    <header className="w-full bg-white border-t-2 border-gray-800">

      {/* Top Navigation */}
      <div className="hidden md:flex h-[31px] border-b border-gray-100 px-4 lg:px-[10.2%] items-center justify-between text-[12px]">

        <div className="flex items-center gap-7 whitespace-nowrap">
          <span>
            Hi! <a href="#" className="text-blue-700 underline">Sign in</a>
            {" "}or{" "}
            <a href="#" className="text-blue-700 underline">register</a>
          </span>
          <a href="#">Deals</a>
          <a href="#">Brand Outlet</a>
          <a href="#">Help & Contact</a>
        </div>

        <div className="hidden md:flex items-center gap-7 whitespace-nowrap">
          <div className="relative">
            <button
              type="button"
              onClick={openLocationEditor}
              className="flex cursor-pointer items-center gap-2"
              aria-expanded={locationOpen}
            >
              <Truck size={17} />
              {location}
            </button>
            {locationOpen && (
              <form
                onSubmit={saveLocation}
                className="absolute right-0 top-full z-50 mt-2 w-72 rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
              >
                <label htmlFor="desktop-location" className="mb-2 block text-sm font-semibold text-gray-800">
                  Change your location
                </label>
                <input
                  id="desktop-location"
                  value={locationDraft}
                  onChange={(event) => setLocationDraft(event.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                  autoFocus
                />
                <div className="mt-3 flex justify-end gap-2">
                  <button type="button" onClick={() => setLocationOpen(false)} className="px-3 py-1.5 text-sm text-gray-700">
                    Cancel
                  </button>
                  <button type="submit" className="rounded-full bg-[#3665f3] px-4 py-1.5 text-sm font-semibold text-white">
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>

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

      {/* Main Header */}
      <div className="hidden min-h-[79px] px-4 lg:px-[10.2%] md:flex items-center gap-3 flex-wrap lg:flex-nowrap py-3 lg:py-0">

        {/* eBay Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <span className="text-[50px] font-normal tracking-[-5px] leading-none">
            <span className="text-[#3665f3]">e</span>
            <span className="text-[#e53238]">b</span>
            <span className="text-[#f5af02]">a</span>
            <span className="text-[#86b817]">y</span>
          </span>
        </Link>

        {/* Category */}
        <button className="hidden sm:flex items-center gap-2 text-left text-gray-600 text-xs leading-[14px] shrink-0">
          <span>
            Shop by<br />category
          </span>
          <ChevronDown size={14} />
        </button>

        {/* Search Bar */}
        <div className="flex items-center flex-1 h-[45px] min-w-0 border-2 border-[#222] rounded-full overflow-hidden">

          <Search size={21} className="text-gray-500 ml-4 shrink-0" />

          <input
            type="text"
            placeholder="Search for anything"
            className="flex-1 min-w-0 h-full px-3 outline-none text-[16px] text-gray-800 placeholder:text-gray-500"
          />

          <button className="hidden sm:flex items-center justify-center h-full px-4 border-r border-gray-300">
            <Camera size={19} />
          </button>

          <div className="hidden sm:flex items-center h-full">
            <select className="w-[155px] h-full px-3 bg-white text-gray-600 text-xs outline-none cursor-pointer">
              <option>All Categories</option>
              <option>Electronics</option>
              <option>Fashion</option>
              <option>Home & Garden</option>
              <option>Sports</option>
            </select>
            <ChevronDown size={14} className="mr-3 text-gray-700 pointer-events-none -ml-5" />
          </div>
        </div>

        {/* Search Button */}
        <button className="h-[44px] w-full sm:w-[168px] shrink-0 rounded-full bg-[#3665f3] hover:bg-blue-700 text-white text-sm font-bold transition-colors">
          Search
        </button>

        {/* Advanced Search */}
        <a href="#" className="hidden lg:block text-[11px] text-gray-600 whitespace-nowrap">
          Advanced
        </a>

      </div>

      {/* Mobile Header */}
      <div className="relative px-4 py-3 md:hidden">
        <div className="flex min-h-12 items-center justify-between gap-3">
          <div className="relative min-w-0">
            <Link href="/" className="flex w-fit items-center">
              <span className="text-[40px] font-normal tracking-[-4px] leading-[38px]">
                <span className="text-[#3665f3]">e</span>
                <span className="text-[#e53238]">b</span>
                <span className="text-[#f5af02]">a</span>
                <span className="text-[#86b817]">y</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={openLocationEditor}
              className="flex cursor-pointer items-center gap-1 pt-1 text-[11px] leading-4 text-gray-700"
              aria-expanded={locationOpen}
            >
              <MapPin size={13} className="shrink-0 text-gray-500" />
              <span className="max-w-[155px] truncate">{location}</span>
              <ChevronDown size={12} className="shrink-0" />
            </button>
            {locationOpen && (
              <form
                onSubmit={saveLocation}
                className="absolute left-0 top-full z-50 mt-2 w-[min(18rem,calc(100vw-2rem))] rounded-lg border border-gray-200 bg-white p-4 shadow-lg"
              >
                <label htmlFor="mobile-location" className="mb-2 block text-sm font-semibold text-gray-800">
                  Change your location
                </label>
                <input
                  id="mobile-location"
                  value={locationDraft}
                  onChange={(event) => setLocationDraft(event.target.value)}
                  className="w-full rounded border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-600"
                  autoFocus
                />
                <div className="mt-3 flex justify-end gap-2">
                  <button type="button" onClick={() => setLocationOpen(false)} className="px-3 py-1.5 text-sm text-gray-700">
                    Cancel
                  </button>
                  <button type="submit" className="rounded-full bg-[#3665f3] px-4 py-1.5 text-sm font-semibold text-white">
                    Save
                  </button>
                </div>
              </form>
            )}
          </div>

          <nav aria-label="Mobile navigation" className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSearchOpen((open) => !open)}
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label={mobileSearchOpen ? "Close search" : "Open search"}
              aria-expanded={mobileSearchOpen}
            >
              {mobileSearchOpen ? <X size={22} /> : <Search size={22} />}
            </button>
            <Link
              href="#"
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label="Your account"
            >
              <UserRound size={22} />
            </Link>
            <Link
              href="/"
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} />
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="rounded-full p-2 text-gray-800 hover:bg-gray-100"
              aria-label={mobileMenuOpen ? "Close menu" : "More options"}
              aria-expanded={mobileMenuOpen}
            >
              <EllipsisVertical size={22} />
            </button>
          </nav>
        </div>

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
            <button type="submit" className="text-sm font-semibold text-[#3665f3]">
              Search
            </button>
          </form>
        )}

        {mobileMenuOpen && (
          <div className="absolute right-4 top-full z-40 mt-1 w-56 rounded-lg border border-gray-200 bg-white py-2 shadow-lg cursor-pointer">
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Sign in or register</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Deals</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Brand Outlet</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Help &amp; Contact</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Sell</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">Watchlist</a>
            <a href="#" className="block px-4 py-2 text-sm text-gray-800">My eBay</a>
            <a href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800">
              <Bell size={16} /> Notifications
            </a>
            <a href="#" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-800">
              <Truck size={16} /> Shipping &amp; delivery
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
