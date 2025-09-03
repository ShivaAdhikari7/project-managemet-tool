"use client";

import type React from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectFormData } from "./types";

interface CreateProjectModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  formData: ProjectFormData;
  onFormDataChange: (field: string, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export function CreateProjectModal({
  isOpen,
  onOpenChange,
  formData,
  onFormDataChange,
  onSubmit,
}: CreateProjectModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="primary"
          className="gap-3 h-12 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-base font-medium"
        >
          <Plus className="h-5 w-5" />
          Add Project
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-foreground">
            Create New Project
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={onSubmit} className="space-y-6 mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Project Name *
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => onFormDataChange("name", e.target.value)}
                placeholder="Enter project name"
                required
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priority" className="text-sm font-medium">
                Priority
              </Label>
              <Select
                value={formData.priority}
                onValueChange={(value) => onFormDataChange("priority", value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">
              Description *
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => onFormDataChange("description", e.target.value)}
              placeholder="Describe the project goals and objectives"
              required
              rows={3}
              className="w-full resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate" className="text-sm font-medium">
                Start Date
              </Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => onFormDataChange("startDate", e.target.value)}
                className="w-full"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate" className="text-sm font-medium">
                End Date
              </Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => onFormDataChange("endDate", e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estimatedDuration" className="text-sm font-medium">
              Estimated Duration (days)
            </Label>
            <Input
              id="estimatedDuration"
              type="number"
              value={formData.estimatedDuration}
              onChange={(e) =>
                onFormDataChange("estimatedDuration", e.target.value)
              }
              placeholder="e.g., 30"
              min="1"
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="projectManager" className="text-sm font-medium">
              Project Manager
            </Label>
            <Input
              id="projectManager"
              value={formData.projectManager}
              onChange={(e) =>
                onFormDataChange("projectManager", e.target.value)
              }
              placeholder="Enter project manager email"
              type="email"
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="teamMembers" className="text-sm font-medium">
              Team Members
            </Label>
            <Textarea
              id="teamMembers"
              value={formData.teamMembers}
              onChange={(e) => onFormDataChange("teamMembers", e.target.value)}
              placeholder="Enter team member emails (comma-separated)"
              rows={2}
              className="w-full resize-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-border">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="px-6"
            >
              Cancel
            </Button>
            <Button variant="primary" type="submit" className="px-6">
              Create Project
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
