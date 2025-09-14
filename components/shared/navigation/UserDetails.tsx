"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { TUser } from "@/schema/user";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Loader2, LogOut } from "lucide-react";

interface UserDetailsProps {
  user: TUser;
  signOut: () => void;
}

export function UserDetails({ user, signOut }: UserDetailsProps) {
  const [loading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogout = async (event: Event) => {
    event.preventDefault();
    if (loading) return;

    setIsLoading(true);

    try {
      await signOut();
      router.push("/");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full cursor-pointer p-0"
            aria-label="User menu"
          >
            <Avatar className="h-9 w-9">
              <AvatarImage
                src={user?.imageUrl ?? ""}
                alt={user?.name ?? "User"}
              />
              <AvatarFallback>
                {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
              </AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent className="w-56 mt-2" align="start">
          <DropdownMenuLabel>
            <div>
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </DropdownMenuLabel>

          <DropdownMenuSeparator />

          <DropdownMenuItem
            onSelect={handleLogout}
            className=" cursor-pointer flex items-center "
          >
            Logout
            {loading ? (
              <Loader2 className="animate-spin w-4 h-4 text-red-600" />
            ) : (
              <LogOut className=" w-4 h-4" />
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
