"use client";

import { useState, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ResourceFormSchema } from "@/schema/resource";
import { useMutation } from "convex/react";
import { toast } from "sonner";

import { api } from "@/convex/_generated/api";
import { useQuery } from "convex/react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Form } from "@/components/ui/form";
import { FormInput } from "@/components/shared/form/FormInput";

interface AddResourceModalProps {
  open: boolean;
  setIsOpen: (open: boolean) => void;
  projectId: string;
}

export function AddResourceModal({
  open,
  setIsOpen,
  projectId,
}: AddResourceModalProps) {
  const user = useQuery(api.users.getCurrentUser);
  const addResource = useMutation(api.resources.addResource);
  const generateUploadUrl = useMutation(api.resources.generateUploadUrl);

  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof ResourceFormSchema>>({
    resolver: zodResolver(ResourceFormSchema),
    defaultValues: {
      title: "",
      url: "",
      created_by: user?.id || "",
    },
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
    }
  };

  async function onSubmit(values: z.infer<typeof ResourceFormSchema>) {
    if (!selectedImage) {
      toast.error("Please select an image");
      return;
    }

    try {
      const uploadUrl = await generateUploadUrl();

      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": selectedImage.type },
        body: selectedImage,
      });

      const { storageId } = await result.json();

      const resourceResult = await addResource({
        title: values.title,
        url: values.url,
        image: storageId,
        project_id: projectId,
        created_by: user?.id || "",
      });

      if (resourceResult?.success && resourceResult.addedResource) {
        toast.success(
          `Resource "${resourceResult.addedResource.title}" created successfully`
        );
        form.reset();
        setSelectedImage(null);
        setIsOpen(false);
      } else {
        throw new Error("No result returned from addResource");
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to create resource");
    }
  }

  return (
    <Dialog open={open} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="mb-4 text-2xl">Add New Resource</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormInput
              control={form.control}
              name="title"
              label="Title"
              placeholder="Enter resource title"
              required
            />

            <FormInput
              control={form.control}
              name="url"
              label="URL"
              placeholder="https://example.com"
              required
            />

            <div className="space-y-2">
              <label className="text-sm font-medium">
                Image <span className="text-red-500">*</span>
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              />
            </div>

            <div className="flex gap-4">
              <Button
                variant="primary"
                type="submit"
                disabled={form.formState.isSubmitting}
              >
                {form.formState.isSubmitting
                  ? "Creating..."
                  : "Create Resource"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
