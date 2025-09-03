"use client";

import { ToggleTheme } from "@/app/components/toggle-theme";

import Image from "next/image";

import Link from "next/link";

export function Navigation() {
  return (
    <nav className="sticky navbar top-0 z-50   mx-auto">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-2">
          <Image src="/logo.svg" alt="Logo Icon" width={25} height={25} />

          <span className="font-semibold text-xl">Avinto PM</span>
        </Link>

        <ToggleTheme />
      </div>
    </nav>
  );
}
