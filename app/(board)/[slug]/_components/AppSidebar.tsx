import * as React from "react";
import { ChevronRight, Plus, ExternalLink } from "lucide-react";

// import { SidebarSearch } from "./SidebarSearch";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@radix-ui/react-dropdown-menu";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SearchBar } from "@/components/shared/SearchBar";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props} className="mt-12">
      <SidebarHeader>{/* <SidebarSearch /> */}</SidebarHeader>
      <SidebarContent className="gap-0">
        <ScrollArea className="pt-6 px-5 h-[88vh]">
          <Button variant="primary" className="!text-white w-full">
            <Plus /> Add Resources
          </Button>

          <Separator />
          <div className="h-[80vh] p-2">
            <div className="mt-6 space-y-4">
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>{" "}
              <Card className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0">
                <div className=" relative bg-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                    alt="Store Image"
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-sm leading-tight ">
                    <a
                      href="#"
                      className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px] "
                    >
                      Best Online Store
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </ScrollArea>

        <div></div>
      </SidebarContent>
      <SidebarRail />
    </Sidebar>
  );
}
