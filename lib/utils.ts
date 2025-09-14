import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Project } from "@/schema/project";
import { formatDistanceToNow } from "date-fns";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (dateValue?: string | number | Date) => {
  if (!dateValue) return "";

  const timestamp =
    typeof dateValue === "string" ? Number(dateValue) : dateValue;

  const date = new Date(timestamp);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatRealtiveTime = (dateString: string) => {
  const date = new Date(dateString);

  const diffInSeconds = (Date.now() - date.getTime()) / 1000;

  if (diffInSeconds < 60) {
    return "Just now";
  }

  return formatDistanceToNow(date, { addSuffix: true });
};

export const getPriorityColor = (priority: Project["priority"]) => {
  switch (priority) {
    case "P1":
      return "bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800";
    case "P2":
      return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800";
    case "P3":
      return "bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800";
    default:
      return "bg-muted text-muted-foreground border-border";
  }
};
