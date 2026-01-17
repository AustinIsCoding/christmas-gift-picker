import { UserPlus } from "lucide-react";

import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useState } from "react";

interface ParticipantFormProps {
  onAdd: (name: string) => void;
  disabled?: boolean;
}

const ParticipantForm = ({ onAdd, disabled }: ParticipantFormProps) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    onAdd(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        type="text"
        placeholder="Enter participant name..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        disabled={disabled}
        className="flex-1 h-12 text-base bg-(--card) border-2 border-(--border) focus:border-(--primary) placeholder:text-(--muted-foreground)/60 rounded-xl dark:border-(--border)/50 dark:focus:border-(--primary) dark:text-(--foreground)"
      />
      <Button
        type="submit"
        variant="christmas"
        size="xl"
        disabled={!name.trim() || disabled}
      >
        <UserPlus />
        <span className="text-lg">Add</span>
      </Button>
    </form>
  );
};

export default ParticipantForm;
