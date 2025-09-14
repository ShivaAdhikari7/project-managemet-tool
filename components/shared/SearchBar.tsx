"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { usePathname } from "next/navigation";
import { useMediaQuery } from "usehooks-ts";

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({
  searchQuery,
  onSearchChange,
  placeholder,
}: SearchBarProps) {
  const pathname = usePathname();
  const isSmall = useMediaQuery("(max-width: 640px)");
  const isDynamicIdRoute = /^\/[^\/]+$/.test(pathname);
  return (
    <div className="relative flex-1">
      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
      <Input
        type="text"
        placeholder={isSmall ? "Search..." : placeholder}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className={`pl-12 ${isDynamicIdRoute ? "h-10" : "h-12"}  bg-card border-border focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 text-base rounded-xl  `}
      />
    </div>
  );
}
