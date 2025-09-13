"use client";
import { useState } from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { api } from "@/convex/_generated/api";
import { useMutation } from "convex/react";

import remarkBreaks from "remark-breaks";
import { Task } from "@/schema/task";
import { Id } from "@/convex/_generated/dataModel";
import { toast } from "sonner";

export function TaskDescriptionBox({ task }: { task: Task }) {
  const [editing, setEditing] = useState(false);
  const [description, setDescription] = useState(task.description);

  const updateTask = useMutation(api.tasks.updateTask);

  const handleSave = () => {
    setEditing(false);
    try {
      updateTask({
        taskId: task.id as Id<"tasks">,
        description: description,
      });
      toast.success("Description updated successfully");
    } catch (err) {
      // toast.error("Failed to update description");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSave();
      (e.target as HTMLTextAreaElement).blur();
    } else if (e.key === "Escape") {
      setDescription(task.description);
      setEditing(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-1">
        <label className="text-sm font-medium">Description</label>
        {!editing && (
          <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
            <Edit className="h-3 w-3 mr-1" /> Edit
          </Button>
        )}
      </div>

      {editing ? (
        <Textarea
          autoFocus
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
          rows={5}
        />
      ) : (
        <div className="p-6 border rounded  markdown-body [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkBreaks]}
            components={{
              img: ({ node, ...props }) => (
                <img {...props} style={{ width: "20rem", height: "20rem" }} />
              ),
            }}
          >
            {task.description || "No description provided."}
          </ReactMarkdown>
        </div>
      )}
    </div>
  );
}
