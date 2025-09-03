"use client";

import { useState } from "react";

import { HeroSection } from "@/components/Landing/hero-section";

import { Dashboard } from "@/components/Dashboard/dashboard";

export default function HomePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
      {!isLoggedIn ? (
        <div className="min-h-[86vh] flex flex-col">
          <HeroSection onClickLoginHandler={() => setIsLoggedIn(true)} />
        </div>
      ) : (
        <Dashboard />
      )}
    </>
  );
}
