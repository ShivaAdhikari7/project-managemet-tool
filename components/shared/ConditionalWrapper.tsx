"use client";

import { usePathname } from "next/navigation";
import { ReactNode } from "react";

interface ConditionalWrapperProps {
  children: ReactNode;
}

export function ConditionalWrapper({ children }: ConditionalWrapperProps) {
  const pathname = usePathname();

  const isDynamicIdRoute = /^\/[^\/]+$/.test(pathname);

  if (isDynamicIdRoute) {
    return (
      <div className="fixed top-16 left-0 right-0 bottom-0 overflow-hidden">
        {children}
      </div>
    );
  }

  return <div className="pt-16 flex flex-col min-h-screen">{children}</div>;
}
