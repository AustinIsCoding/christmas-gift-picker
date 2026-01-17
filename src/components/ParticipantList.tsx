import { User, X } from "lucide-react";
import { Button } from "./ui/button";

interface ParticipantListProps {
  participants: string[];
  onRemove: (index: number) => void;
  disabled?: boolean;
}

const ParticipantList = ({
  participants,
  onRemove,
  disabled,
}: ParticipantListProps) => {
  if (participants.length === 0) {
    return (
      <div className="text-center py-8 text-(--muted-foreground)">
        <User className="w-12 h-12 mx-auto mb-3 opacity-40 dark:opacity-100" />
        <p>No participants yet</p>
        <p className="text-sm mt-1">Add at least 2 people to start</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {participants.map((name, index) => (
        <div
          key={index}
          className="flex items-center justify-between p-3 bg-(--muted)/50 rounded-xl border border-(--border)/50 group hover:bg-(--muted) transition-colors animate-fade-in-up dark:bg-(--muted)/30 dark:hover:bg-(--muted)/60"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-(--secondary) text-(--secondary-foreground) grid place-items-center text-sm font-bold">
              {index + 1}
            </span>
            <span className="font-medium text-(--foreground)">{name}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemove(index)}
            disabled={disabled}
            className="opacity-0 group-hover:opacity-100 transition-opacity text-(--secondary) hover:text-(--destructive) hover:bg-(--destructive)/20"
          >
            <X />
          </Button>
        </div>
      ))}
    </div>
  );
};

export default ParticipantList;
