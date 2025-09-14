import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Textarea } from "@/components/ui/textarea";
import { formatRealtiveTime } from "@/lib/utils";
import { api } from "@/convex/_generated/api";
import { useQuery, useMutation } from "convex/react";
import {
  SendHorizontal,
  ChevronDown,
  ChevronRight,
  MoreHorizontal,
  Trash,
  Edit2,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  Separator,
} from "@radix-ui/react-dropdown-menu";
import { Task } from "@/schema/task";
import { toast } from "sonner";
import { Id } from "@/convex/_generated/dataModel";
import { DeleteCommentModal } from "./DeleteCommentModal";
import { Comment } from "@/schema/comments";

export const TaskComments = ({ task }: { task: Task }) => {
  const [comment, setComment] = useState("");
  const [open, setOpen] = useState(false);
  const [isTextAreaExpanded, setIsTextAreaExpanded] = useState(false);
  const [isReplyTextAreaExpanded, setIsReplyTextAreaExpanded] = useState(false);
  const [isReplying, setIsReplying] = useState(false);
  const [replyingTo, setReplyingTo] = useState("");
  const [reply, setReply] = useState("");
  const [isEditingComment, setIsEditingComment] = useState(false);
  const [editingId, setEditingId] = useState("");
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingComment, setDeletingComment] = useState<Comment | null>(null);

  const addComment = useMutation(api.comments.createComment);
  const updateComment = useMutation(api.comments.updateComment);
  const currentUser = useQuery(api.users.getCurrentUser);

  const allcomments = useQuery(api.comments.getTaskComments, {
    task_id: task.id,
  });

  const commentInputRef = useRef<HTMLTextAreaElement | null>(null);
  const replyInputRef = useRef<HTMLTextAreaElement | null>(null);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    parentId?: string
  ) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      addCommentHandler({ parentcommentId: parentId });
    }
  };

  useEffect(() => {
    if (open && commentInputRef.current) {
      commentInputRef.current.focus();
    }
  }, [open]);

  const editHandler = (commentId: Id<"comments">, value: string) => {
    setIsTextAreaExpanded(true);
    setIsEditingComment(true);
    setEditingId(commentId);
    setComment(value);
  };

  const deleteHandler = (comment: Comment) => {
    setIsDeleteModalOpen(true);
    setDeletingComment(comment);
  };

  const replyHandler = (id: string) => {
    setIsReplying(!isReplying);
    setReplyingTo(id);
    setTimeout(() => {
      replyInputRef.current?.focus();
    }, 0);
  };

  const addCommentHandler = async ({
    parentcommentId,
  }: {
    parentcommentId?: string;
    commentId?: string;
  }) => {
    let value;
    if (!parentcommentId) {
      value = comment;
    } else {
      value = reply;
    }

    try {
      if (!isEditingComment) {
        await addComment({
          content: value,
          task_id: task.id,
          parent_comment_id: parentcommentId ? parentcommentId : "",
          created_by: currentUser?.id as Id<"users">,
        });
      } else {
        await updateComment({
          content: value,
          commentId: editingId as Id<"comments">,
          userId: currentUser?.id as Id<"users">,
          isEdited: true,
        });
      }
    } catch (err) {
      toast.error("Unable to create comment");
    } finally {
      setComment("");
      setReply("");
      setIsReplyTextAreaExpanded(false);
      setIsTextAreaExpanded(false);
      setIsReplying(false);
      setIsEditingComment(false);
    }
  };

  return (
    <>
      <DeleteCommentModal
        open={isDeleteModalOpen}
        setOpen={setIsDeleteModalOpen}
        userId={currentUser?.id as Id<"users">}
        comment={deletingComment as Comment}
      />
      <div>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 font-semibold text-lg mb-2 transition-all duration-300"
        >
          {open ? (
            <ChevronDown className="w-5 h-5" />
          ) : (
            <ChevronRight className="w-5 h-5" />
          )}
          Comments{" "}
          <span className="text-muted-foreground">({allcomments?.length})</span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={currentUser?.imageUrl} alt="You" />
                  <AvatarFallback>YU</AvatarFallback>
                </Avatar>

                <div className="relative flex-1">
                  <Textarea
                    ref={commentInputRef}
                    className={`${
                      !isTextAreaExpanded ? "min-h-[50px]" : "min-h-[80px]"
                    } resize-none border-gray-300 transition-all duration-300 rounded-md pr-12`}
                    placeholder="Enter your comment"
                    value={comment}
                    onFocus={() => setIsTextAreaExpanded(true)}
                    onBlur={() =>
                      !comment.trim() && setIsTextAreaExpanded(false)
                    }
                    onChange={(e) => setComment(e.target.value)}
                    onKeyDown={(e) => handleKeyDown(e)}
                  />
                  {isTextAreaExpanded && (
                    <button
                      type="button"
                      disabled={!comment.trim()}
                      className="absolute bottom-2 right-2 p-1 text-muted-foreground disabled:opacity-50 hover:text-primary transition-colors cursor-pointer"
                      onClick={() => {
                        addCommentHandler({
                          parentcommentId: "",
                        });
                      }}
                    >
                      <SendHorizontal
                        className={`w-5 h-5 ${
                          comment.trim() ? "text-primary" : ""
                        }`}
                      />
                    </button>
                  )}
                </div>
              </div>
              {allcomments &&
                allcomments?.length > 0 &&
                allcomments?.map((comment) => (
                  <div key={comment._id} className="mt-5 flex gap-1 flex-col">
                    <div className="bg-muted w-full rounded-xl px-3 py-2">
                      <div className="flex justify-between items-center  ">
                        <p className="font-bold text-[0.9rem]">
                          {comment.user.name}
                        </p>
                        {currentUser?.id === comment.created_by && (
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0 hover:bg-muted"
                              >
                                <MoreHorizontal className="h-5 w-5" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent
                              align="center"
                              className="w-48 shadow-xl text-sm dark:bg-black bg-white mr-3 flex flex-col gap-2  rounded-xl p-3"
                            >
                              <DropdownMenuItem
                                className="flex items-center cursor-pointer gap-2 text-blue-600 dark:text-blue-400"
                                onClick={() => {
                                  editHandler(comment._id, comment.content);
                                }}
                              >
                                <Edit2 className="w-3 h-3" /> Edit
                              </DropdownMenuItem>
                              <Separator />
                              <DropdownMenuItem
                                className="text-red-600 dark:text-red-400 cursor-pointer gap-2 flex items-center"
                                onClick={() => {
                                  deleteHandler(comment as Comment);
                                }}
                              >
                                <Trash className="w-3 h-3" /> Delete
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        )}
                      </div>
                      {comment.content}
                    </div>
                    <div className="  pl-2 items-center">
                      <div className="flex  gap-2 mb-2 ">
                        <p className="text-xs">
                          {formatRealtiveTime(comment.created_at.toString())}
                        </p>
                        <p
                          className="text-sm cursor-pointer "
                          onClick={() => {
                            replyHandler(comment._id);
                          }}
                        >
                          Reply
                        </p>
                      </div>

                      {replyingTo === comment._id && isReplying && (
                        <div className="relative flex-1 pl-13">
                          <Textarea
                            ref={replyInputRef}
                            className={`${
                              !isReplyTextAreaExpanded
                                ? "min-h-[50px]"
                                : "min-h-[80px]"
                            } resize-none border-gray-300 transition-all duration-300 rounded-md pr-12`}
                            placeholder="Enter your reply"
                            value={reply}
                            onFocus={() => setIsReplyTextAreaExpanded(true)}
                            onBlur={() =>
                              !reply.trim() && setIsReplyTextAreaExpanded(false)
                            }
                            onChange={(e) => setReply(e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, comment._id)}
                          />
                          {isReplyTextAreaExpanded && (
                            <button
                              type="button"
                              disabled={!reply.trim()}
                              className="absolute bottom-2 right-2 p-1 text-muted-foreground disabled:opacity-50 hover:text-primary transition-colors cursor-pointer"
                              onClick={() => {
                                addCommentHandler({
                                  parentcommentId: comment._id,
                                });
                              }}
                            >
                              <SendHorizontal
                                className={`w-5 h-5 ${
                                  reply.trim() ? "text-primary" : ""
                                }`}
                              />
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    {comment.replies.map((reply) => (
                      <div
                        key={reply._id}
                        className="mt-2 pl-15 flex gap-1 flex-col"
                      >
                        <div className="bg-muted w-full rounded-xl px-3 py-2">
                          <div className="flex justify-between items-center  ">
                            <p className="font-bold text-[0.8rem]">
                              {reply.user.name}
                            </p>
                            {currentUser?.id === reply.created_by && (
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    className="h-8 w-8 p-0 hover:bg-muted"
                                  >
                                    <MoreHorizontal className="h-5 w-5" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                  align="center"
                                  className="w-48 shadow-xl text-sm dark:bg-black bg-white mr-3 flex flex-col gap-2  rounded-xl p-3"
                                >
                                  <DropdownMenuItem
                                    className="text-red-600 dark:text-red-400 cursor-pointer gap-2 flex items-center"
                                    onClick={() => {
                                      deleteHandler(reply as Comment);
                                    }}
                                  >
                                    <Trash className="w-3 h-3" /> Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            )}
                          </div>
                          <p className="text-[0.9rem]">{reply.content}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
