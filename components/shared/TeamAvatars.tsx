import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Users } from "lucide-react";

interface TeamAvatarsProps {
  assignedPeople: {
    id: string;
    name: string;
    avatar?: string;
  }[];
}

export function TeamAvatars({ assignedPeople }: TeamAvatarsProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-card-foreground">
        <Users className="h-4 w-4 text-primary" />
        <span className="font-semibold">Team Members</span>
        <span className="text-muted-foreground">({assignedPeople.length})</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-3">
          {assignedPeople.slice(0, 4).map((person) => (
            <Avatar
              key={person.id}
              className="h-10 w-10 border-3 border-background ring-2 ring-primary/20 hover:ring-primary/40 transition-all duration-200"
            >
              <AvatarImage
                src={person.avatar || "/placeholder.svg"}
                alt={person.name}
              />
              <AvatarFallback className="text-sm bg-primary/10 text-primary font-semibold">
                {person.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
          ))}
        </div>
        {assignedPeople.length > 4 && (
          <span className="text-sm text-muted-foreground font-medium bg-muted px-2 py-1 rounded-full">
            +{assignedPeople.length - 4} more
          </span>
        )}
      </div>
    </div>
  );
}
