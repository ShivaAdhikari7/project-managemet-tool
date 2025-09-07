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
import { Project } from "@/schema/project";

interface deleteModalProps {
  title?: string;
  description?: string;
  open: boolean;
  setIsOpen: (open: boolean) => void;
  data?: Project;
}

export function DeleteModal({
  title,
  description,
  open,
  setIsOpen,
  data,
}: deleteModalProps) {
  return (
    <AlertDialog open={open} onOpenChange={setIsOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {title ? (
              title
            ) : data ? (
              <>
                Are you sure you want to delete <strong>{data.name}</strong>
              </>
            ) : (
              "Are you sure you want to delete?"
            )}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description
              ? description
              : "This action cannot be undone. This will be the permanent action and will delete your data."}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction>Continue</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
