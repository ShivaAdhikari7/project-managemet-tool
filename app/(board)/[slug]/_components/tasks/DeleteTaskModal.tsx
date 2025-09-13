import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Task } from "@/schema/task";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";

interface DeleteTaskModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  task: Task;
}
export const DeleteTaskModal = ({
  open,
  setOpen,
  task,
}: DeleteTaskModalProps) => {
  const deleteTask = useMutation(api.tasks.deleteTask);
  const handleDeleteTask = async () => {
    try {
      await deleteTask({ taskId: task.id as Id<"tasks"> });
      toast.success(`${task.title} have been deleted successfully`);
    } catch (err) {
      toast.error("Unable to delete task ");
    } finally {
      setOpen(false);
    }
  };
  return (
    <>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{`Are you sure? You want to delete ${task.title}`}</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              task.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <Button
              className="cursor-pointer"
              variant="primary"
              onClick={handleDeleteTask}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
