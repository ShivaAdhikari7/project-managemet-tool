import * as React from "react";
import { useState } from "react";
import { Plus, ExternalLink, X } from "lucide-react";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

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
import { AddResourceModal } from "./resources/AddResourceModal";
import { DeleteResourceModal } from "./resources/DeleteResourceModal";

interface AppSidebarProps extends React.ComponentProps<typeof Sidebar> {
  projectId: string;
}

export function AppSidebar({ projectId, ...props }: AppSidebarProps) {
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedResource, setSelectedResource] = useState(null);

  const resources = useQuery(api.resources.getResourcesByProject, {
    project_id: projectId,
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDeleteClick = (resource: any) => {
    setSelectedResource(resource);
    setIsDeleteModalOpen(true);
  };

  return (
    <Sidebar {...props} className="mt-12">
      <SidebarHeader></SidebarHeader>
      <SidebarContent className="gap-0">
        <ScrollArea className="pt-6 px-5 h-[88vh]">
          <Button
            variant="primary"
            className="!text-white w-full"
            onClick={() => setIsResourceModalOpen(true)}
          >
            <Plus /> Add Resources
          </Button>

          <Separator />
          <div className="h-[80vh] p-2">
            <div className="mt-6 space-y-4">
              {resources?.map((resource) => (
                <Card
                  key={resource.id}
                  className="overflow-hidden hover:shadow-sm rounded-sm transition-shadow cursor-pointer p-0 group relative"
                >
                  <div className="relative bg-gray-100">
                    <img
                      src={
                        resource.image ||
                        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop"
                      }
                      alt={resource.title}
                      className="w-full h-full object-cover"
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-200 ease-in-out h-7 w-7 p-0 bg-black/50 hover:bg-red-500 border-0 shadow-md"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        handleDeleteClick(resource);
                      }}
                    >
                      <X className="h-4 w-4 text-white" />
                    </Button>
                  </div>
                  <CardHeader>
                    <CardTitle className="text-sm leading-tight">
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 text-sm hover:text-blue-800 hover:underline flex items-center gap-1 group mt-[-10px]"
                      >
                        {resource.title}
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </ScrollArea>

        <div></div>
      </SidebarContent>
      <SidebarRail />

      <AddResourceModal
        open={isResourceModalOpen}
        setIsOpen={setIsResourceModalOpen}
        projectId={projectId}
      />

      {selectedResource && (
        <DeleteResourceModal
          open={isDeleteModalOpen}
          setIsOpen={setIsDeleteModalOpen}
          resource={selectedResource}
        />
      )}
    </Sidebar>
  );
}
