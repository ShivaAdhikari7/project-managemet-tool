"use client";

import { useQuery } from "convex/react";

import { useAuthActions } from "@convex-dev/auth/react";

import { api } from "@/convex/_generated/api";
import { ToggleTheme } from "../ToggleTheme";

import Image from "next/image";
import Link from "next/link";

import { UserDetails } from "./UserDetails";
import { usePathname } from "next/navigation";

import { TUser } from "@/schema/user";
export function Navigation() {
  const user = useQuery(api.users.getCurrentUser);
  const pathname = usePathname();

  const isBoardPage = /^\/[^/]+$/.test(pathname) && pathname !== "/";

  const { signOut } = useAuthActions();

  return (
    <nav
      className={`sticky top-0 z-50 ${!isBoardPage ? "container mx-auto" : ""} w-full `}
    >
      <div className="flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.svg" alt="Logo Icon" width={28} height={28} />
          <span className="font-semibold text-xl">Avinto Kanban</span>
        </Link>

        <div className="flex items-center gap-4">
          {user && <UserDetails user={user as TUser} signOut={signOut} />}
          <ToggleTheme />
        </div>
      </div>
    </nav>
  );
}
