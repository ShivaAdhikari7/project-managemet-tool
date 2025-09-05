import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { TUser } from "@/schema/user";
import { Users } from "lucide-react";

export function TeamAvatars({ assignedPeople }: { assignedPeople: TUser[] }) {
  const teamMembers = [
    ...new Map(assignedPeople.map((p) => [p.id, p])).values(),
  ];
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-sm text-card-foreground">
        <Users className="h-4 w-4 text-primary" />
        <span className="font-semibold">Team Members</span>
        <span className="text-muted-foreground">({teamMembers.length})</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex -space-x-3">
          {teamMembers.slice(0, 4).map((person, index) => (
            <Avatar
              key={index}
              className="h-10 w-10 border-3 border-background ring-2 ring-primary/20 hover:ring-primary/40 transition-all duration-200"
            >
              <AvatarImage
                src={person.imageUrl || "/placeholder.svg"}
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
