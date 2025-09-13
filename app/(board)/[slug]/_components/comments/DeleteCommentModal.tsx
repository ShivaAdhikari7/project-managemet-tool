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

import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";
import { Comment } from "@/schema/comments";

interface DeleteTaskModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  comment: Comment;
  userId: string;
}
export const DeleteCommentModal = ({
  open,
  setOpen,
  comment,
  userId,
}: DeleteTaskModalProps) => {
  const deleteComment = useMutation(api.comments.deleteComment);
  const handleDeleteComment = async () => {
    try {
      await deleteComment({
        commentId: comment._id as Id<"comments">,
        userId: userId,
      });
      toast.success(`Comment have been deleted successfully`);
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
            <AlertDialogTitle>{`Are you sure? You want to delete comment`}</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              comment.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <Button
              className="cursor-pointer"
              variant="primary"
              onClick={handleDeleteComment}
            >
              Delete
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};
