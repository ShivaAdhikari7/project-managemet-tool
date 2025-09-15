import { useState, useCallback } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Resource } from "@/schema/resource";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { Id } from "@/convex/_generated/dataModel";

interface DeleteResourceModalProps {
  title?: string;
  description?: string;
  open: boolean;
  setIsOpen: (open: boolean) => void;
  resource: Resource;
}

export function DeleteResourceModal({
  title,
  description,
  open,
  setIsOpen,
  resource,
}: DeleteResourceModalProps) {
  const deleteMutation = useMutation(api.resources.deleteResource);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = useCallback(async () => {
    if (isDeleting) return;

    setIsDeleting(true);
    try {
      await deleteMutation({ resourceId: resource.id as Id<"resources"> });
      toast.success(`${resource.title} has been deleted successfully`);
      setIsOpen(false);
    } catch (error) {
      console.error("Failed to delete resource:", error);
      toast.error("Failed to delete resource. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  }, [deleteMutation, resource.id, resource.title, setIsOpen, isDeleting]);

  const handleCancel = useCallback(() => {
    setIsOpen(false);
  }, [setIsOpen]);

  return (
    <AlertDialog open={open} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle className="mb-2 text-xl">
            {title || (
              <>
                Are you sure you want to delete{" "}
                <strong>{resource.title}?</strong>
              </>
            )}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description ||
              "This action cannot be undone. This will permanently delete your resource."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={handleCancel} disabled={isDeleting}>
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isDeleting}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
