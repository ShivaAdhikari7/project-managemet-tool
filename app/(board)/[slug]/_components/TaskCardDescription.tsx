"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Paperclip,
  Send,
  User,
  MessageCircle,
  FileImage,
  X,
  Eye,
  Edit3,
  Upload,
  File,
  Download,
  Clock,
  Flag,
  Reply,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

const teamMembers = [
  {
    id: "1",
    name: "Shiva Adhikari",
    email: "shiva@example.com",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "2",
    name: "John Doe",
    email: "john@example.com",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "3",
    name: "Jane Smith",
    email: "jane@example.com",
    avatar: "/placeholder.svg?height=32&width=32",
  },
  {
    id: "4",
    name: "Mike Johnson",
    email: "mike@example.com",
    avatar: "/placeholder.svg?height=32&width=32",
  },
];

const priorityOptions = [
  {
    value: "low",
    label: "Low",
    color:
      "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400",
  },
  {
    value: "medium",
    label: "Medium",
    color:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400",
  },
  {
    value: "high",
    label: "High",
    color:
      "bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400",
  },
  {
    value: "urgent",
    label: "Urgent",
    color: "bg-red-100 text-red-700 dark:bg-red-900/20 dark:text-red-400",
  },
];

const mockComments = [
  {
    id: 1,
    author: "John Doe",
    avatar: "/placeholder.svg?height=32&width=32",
    content:
      "This looks great! I've reviewed the requirements and everything seems to be in order. **Great work** on the initial draft.",
    timestamp: "2 hours ago",
    replies: [
      {
        id: 11,
        author: "Shiva Adhikari",
        avatar: "/placeholder.svg?height=32&width=32",
        content:
          "Thanks John! I'll incorporate your feedback and update the mockups accordingly.",
        timestamp: "1 hour ago",
      },
    ],
  },
  {
    id: 2,
    author: "Jane Smith",
    avatar: "/placeholder.svg?height=32&width=32",
    content:
      "I've added some additional resources in the attachments. Please review when you get a chance. The `design-system.pdf` contains updated guidelines.",
    timestamp: "1 day ago",
    replies: [],
  },
  {
    id: 3,
    author: "Mike Johnson",
    avatar: "/placeholder.svg?height=32&width=32",
    content:
      "Quick question about the timeline - are we still on track for the *December 15th* deadline?",
    timestamp: "2 days ago",
    replies: [
      {
        id: 31,
        author: "John Doe",
        avatar: "/placeholder.svg?height=32&width=32",
        content:
          "Yes, we're on track. The current milestone should be completed by end of week.",
        timestamp: "2 days ago",
      },
      {
        id: 32,
        author: "Jane Smith",
        avatar: "/placeholder.svg?height=32&width=32",
        content:
          "I can help with the testing phase if needed to ensure we meet the deadline.",
        timestamp: "1 day ago",
      },
    ],
  },
];

const mockAttachments = [
  {
    id: 1,
    name: "design-mockup.png",
    size: "2.4 MB",
    type: "image",
    url: "/design-mockup-screenshot.png",
  },
  {
    id: 2,
    name: "requirements.pdf",
    size: "1.1 MB",
    type: "document",
    url: null,
  },
  {
    id: 3,
    name: "prototype-v2.fig",
    size: "5.2 MB",
    type: "design",
    url: null,
  },
  {
    id: 4,
    name: "user-flow.png",
    size: "1.8 MB",
    type: "image",
    url: "/user-flow-diagram.png",
  },
];

const renderMarkdown = (text: string) => {
  return text
    .replace(
      /^# (.*$)/gm,
      '<h1 class="text-2xl font-bold mb-4 text-gray-900">$1</h1>'
    )
    .replace(
      /^## (.*$)/gm,
      '<h2 class="text-xl font-semibold mb-3 text-gray-800">$1</h2>'
    )
    .replace(
      /^### (.*$)/gm,
      '<h3 class="text-lg font-medium mb-2 text-gray-700">$1</h3>'
    )
    .replace(
      /\*\*(.*?)\*\*/g,
      '<strong class="font-semibold text-gray-900">$1</strong>'
    )
    .replace(/\*(.*?)\*/g, '<em class="italic text-gray-700">$1</em>')
    .replace(
      /`(.*?)`/g,
      '<code class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm font-mono text-gray-800 dark:text-gray-200">$1</code>'
    )
    .replace(/^- (.*$)/gm, '<li class="ml-4 mb-1">• $1</li>')
    .replace(/\n\n/g, '</p><p class="mb-3">')
    .replace(/\n/g, "<br>");
};

interface TaskCardDescriptionProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskCardDescription({
  open,
  onOpenChange,
}: TaskCardDescriptionProps) {
  const [selectedAssignees, setSelectedAssignees] = useState<string[]>([
    "1",
    "2",
  ]);
  const [selectedPriority, setSelectedPriority] = useState("high");
  const [description, setDescription] = useState(
    `# Project Overview\n\nThis is a **high-priority** task that requires immediate attention from the development team.\n\n## Key Requirements:\n- Complete the *design mockups* for the new dashboard\n- Review technical specifications with the backend team\n- Update \`documentation\` with latest API changes\n- Conduct user testing sessions\n\n## Timeline\n**Deadline:** End of week\n**Estimated effort:** 16-20 hours\n\n## Notes\nPlease ensure all stakeholders are aligned before proceeding with implementation.`
  );
  const [isEditingDescription, setIsEditingDescription] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [replyingTo, setReplyingTo] = useState<number | null>(null);
  const [replyText, setReplyText] = useState("");
  const [expandedComments, setExpandedComments] = useState<number[]>([1, 3]);

  const toggleAssignee = (memberId: string) => {
    setSelectedAssignees((prev) =>
      prev.includes(memberId)
        ? prev.filter((id) => id !== memberId)
        : [...prev, memberId]
    );
  };

  const toggleCommentExpansion = (commentId: number) => {
    setExpandedComments((prev) =>
      prev.includes(commentId)
        ? prev.filter((id) => id !== commentId)
        : [...prev, commentId]
    );
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        className="xl:w-[40%] xl:max-w-none sm:w-[500px] sm:max-w-[600px] p-0 overflow-y-auto"
        onInteractOutside={(e) => e.preventDefault()}
        onEscapeKeyDown={(e) => e.preventDefault()}
      >
        <SheetHeader className="px-6 py-5 border-b bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <SheetTitle className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                Complete Dashboard Redesign
              </SheetTitle>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Task #TK-2024-001
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onOpenChange(false)}
              className="h-8 w-8 p-0 hover:bg-white/50"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <div className="flex-1 space-y-8 p-6">
          {/* Task Info Section */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Assignees ({selectedAssignees.length})
                </label>
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    {selectedAssignees.map((assigneeId) => {
                      const member = teamMembers.find(
                        (m) => m.id === assigneeId
                      );
                      return member ? (
                        <div
                          key={member.id}
                          className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 px-3 py-1 rounded-full"
                        >
                          <Avatar className="h-5 w-5">
                            <AvatarImage
                              src={member.avatar || "/placeholder.svg"}
                            />
                            <AvatarFallback className="text-xs">
                              {member.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">{member.name}</span>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-4 w-4 p-0 hover:bg-red-100"
                            onClick={() => toggleAssignee(member.id)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ) : null;
                    })}
                  </div>
                  <Select onValueChange={toggleAssignee}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Add assignee..." />
                    </SelectTrigger>
                    <SelectContent>
                      {teamMembers
                        .filter(
                          (member) => !selectedAssignees.includes(member.id)
                        )
                        .map((member) => (
                          <SelectItem key={member.id} value={member.id}>
                            <div className="flex items-center gap-3">
                              <Avatar className="h-6 w-6">
                                <AvatarImage
                                  src={member.avatar || "/placeholder.svg"}
                                />
                                <AvatarFallback className="text-xs">
                                  {member.name.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                              <div className="flex flex-col">
                                <span className="text-sm">{member.name}</span>
                                <span className="text-xs text-gray-500">
                                  {member.email}
                                </span>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Due Date
                </label>
                <Button
                  variant="outline"
                  className="w-full justify-start bg-transparent"
                >
                  <Clock className="h-4 w-4 mr-2" />
                  Dec 15, 2024
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                <Flag className="h-4 w-4" />
                Priority
              </label>
              <Select
                value={selectedPriority}
                onValueChange={setSelectedPriority}
              >
                <SelectTrigger className="w-full md:w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {priorityOptions.map((priority) => (
                    <SelectItem key={priority.value} value={priority.value}>
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-3 h-3 rounded-full ${
                            priority.color.split(" ")[0]
                          }`}
                        />
                        {priority.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 flex-wrap">
              <Badge
                variant="secondary"
                className={
                  priorityOptions.find((p) => p.value === selectedPriority)
                    ?.color
                }
              >
                {
                  priorityOptions.find((p) => p.value === selectedPriority)
                    ?.label
                }{" "}
                Priority
              </Badge>
              <Badge
                variant="outline"
                className="bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400"
              >
                In Progress
              </Badge>
              <Badge
                variant="outline"
                className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400"
              >
                Frontend
              </Badge>
            </div>
          </div>

          <Separator />

          {/* Description Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Description
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditingDescription(!isEditingDescription)}
                className="h-8 gap-2"
              >
                {isEditingDescription ? (
                  <>
                    <Eye className="h-4 w-4" />
                    Preview
                  </>
                ) : (
                  <>
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </>
                )}
              </Button>
            </div>

            {isEditingDescription ? (
              <div className="space-y-3">
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Write your description using markdown..."
                  className="min-h-48 font-mono text-sm resize-none"
                />
                <div className="text-xs text-gray-500 bg-gray-50 dark:bg-gray-900 p-2 rounded">
                  <strong>Markdown supported:</strong> **bold**, *italic*,
                  `code`, # headers, - lists
                </div>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-lg border shadow-sm">
                <div
                  dangerouslySetInnerHTML={{
                    __html: `<p class="mb-3">${renderMarkdown(
                      description
                    )}</p>`,
                  }}
                />
              </div>
            )}
          </div>

          <Separator />

          {/* Attachments Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                <Paperclip className="h-5 w-5" />
                Attachments
                <Badge variant="secondary" className="h-5">
                  {mockAttachments.length}
                </Badge>
              </h3>
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-transparent"
              >
                <Upload className="h-4 w-4" />
                Upload
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {mockAttachments.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg border shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex-shrink-0">
                    {file.type === "image" && file.url ? (
                      <div className="relative">
                        <img
                          src={file.url || "/placeholder.svg"}
                          alt={file.name}
                          className="h-12 w-12 object-cover rounded border"
                        />
                        <FileImage className="absolute -bottom-1 -right-1 h-4 w-4 text-blue-500 bg-white rounded-full p-0.5" />
                      </div>
                    ) : (
                      <div className="h-12 w-12 bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center">
                        <File className="h-6 w-6 text-gray-500" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                      {file.name}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {file.size}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Download className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Comments Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <MessageCircle className="h-5 w-5 text-gray-500" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Comments
              </h3>
              <Badge variant="secondary" className="h-5">
                {mockComments.reduce(
                  (total, comment) => total + 1 + comment.replies.length,
                  0
                )}
              </Badge>
            </div>

            <div className="space-y-6">
              {mockComments.map((comment) => (
                <div key={comment.id} className="space-y-4">
                  <div className="flex gap-4">
                    <Avatar className="h-10 w-10 flex-shrink-0 ring-2 ring-gray-100 dark:ring-gray-800">
                      <AvatarImage src={comment.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="text-sm">
                        {comment.author.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                          {comment.author}
                        </span>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {comment.timestamp}
                        </span>
                      </div>
                      <div
                        className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-3 rounded-lg"
                        dangerouslySetInnerHTML={{
                          __html: renderMarkdown(comment.content),
                        }}
                      />
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-7 text-xs gap-1"
                          onClick={() =>
                            setReplyingTo(
                              replyingTo === comment.id ? null : comment.id
                            )
                          }
                        >
                          <Reply className="h-3 w-3" />
                          Reply
                        </Button>
                        {comment.replies.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-xs gap-1"
                            onClick={() => toggleCommentExpansion(comment.id)}
                          >
                            {expandedComments.includes(comment.id) ? (
                              <ChevronDown className="h-3 w-3" />
                            ) : (
                              <ChevronRight className="h-3 w-3" />
                            )}
                            {comment.replies.length}{" "}
                            {comment.replies.length === 1 ? "reply" : "replies"}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Reply Form */}
                  {replyingTo === comment.id && (
                    <div className="ml-14 space-y-3">
                      <div className="flex gap-3">
                        <Avatar className="h-8 w-8 flex-shrink-0">
                          <AvatarImage src="/placeholder.svg?height=32&width=32" />
                          <AvatarFallback className="text-xs">
                            You
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 space-y-2">
                          <Textarea
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder="Write a reply..."
                            className="min-h-16 resize-none text-sm"
                          />
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setReplyingTo(null);
                                setReplyText("");
                              }}
                            >
                              Cancel
                            </Button>
                            <Button size="sm" className="gap-2">
                              <Send className="h-3 w-3" />
                              Reply
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Replies */}
                  {expandedComments.includes(comment.id) &&
                    comment.replies.length > 0 && (
                      <div className="ml-14 space-y-4 border-l-2 border-gray-100 dark:border-gray-800 pl-4">
                        {comment.replies.map((reply) => (
                          <div key={reply.id} className="flex gap-3">
                            <Avatar className="h-8 w-8 flex-shrink-0">
                              <AvatarImage
                                src={reply.avatar || "/placeholder.svg"}
                              />
                              <AvatarFallback className="text-xs">
                                {reply.author.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                  {reply.author}
                                </span>
                                <span className="text-xs text-gray-500 dark:text-gray-400">
                                  {reply.timestamp}
                                </span>
                              </div>
                              <div
                                className="text-sm text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 p-2 rounded"
                                dangerouslySetInnerHTML={{
                                  __html: renderMarkdown(reply.content),
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="space-y-4 pt-4 border-t bg-gray-50 dark:bg-gray-900 -mx-6 px-6 py-4 rounded-lg">
              <div className="flex gap-3">
                <Avatar className="h-8 w-8 flex-shrink-0">
                  <AvatarImage src="/placeholder.svg?height=32&width=32" />
                  <AvatarFallback className="text-xs">You</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-3">
                  <Textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment... (Markdown supported)"
                    className="min-h-20 resize-none"
                  />
                  <div className="flex justify-between items-center">
                    <div className="text-xs text-gray-500">
                      **bold**, *italic*, `code` supported
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        Cancel
                      </Button>
                      <Button size="sm" className="gap-2">
                        <Send className="h-4 w-4" />
                        Comment
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <SheetFooter className="p-6 border-t bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
          <div className="flex gap-3 w-full">
            <Button variant="outline" className="flex-1 bg-transparent">
              Archive Task
            </Button>
            <Button className="flex-1 bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
