import * as React from "react";
import { ChevronRight } from "lucide-react";

// import { SidebarSearch } from "./SidebarSearch";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarHeader>{/* <SidebarSearch /> */}</SidebarHeader>
      <SidebarContent className="gap-0">
        <p>Hello I am sidebar</p>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
