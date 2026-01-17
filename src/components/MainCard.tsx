import { useEffect, useState } from "react";

import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";

import { RotateCcw, Shuffle } from "lucide-react";

import ParticipantForm from "./ParticipantForm";
import ParticipantList from "./ParticipantList";
import ResultList from "./ResultList";
import { toast } from "sonner";
import { generateSecretSantaPairs, type GiftPair } from "@/utils/generatePairs";

const MainCard = () => {
  const [participants, setParticipants] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem("christmas-participants");
      console.log("Participants: ", saved);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Failed to load participants: ", error);
      return [];
    }
  });

  const [pairs, setPairs] = useState<GiftPair[]>([]);

  const handleGeneratePairs = () => {
    const result = generateSecretSantaPairs(participants);

    if (!result) {
      toast.error("You need at least 2 participants to play Secret Santa!");
      return;
    }

    setPairs(result);

    toast.success("🎁 Pairs Generated!", {
      description: "Everyone has been assigned their Secret Santa!",
    });
  };

  const addParticipant = (name: string) => {
    const trimmedName = name.trim();

    const exists = participants.some(
      (p) => p.toLowerCase() === trimmedName.toLowerCase()
    );

    if (exists) {
      toast.info("Oops!", {
        description: "This person is already on the list.",
      });
      return;
    }

    setParticipants((prev) => [...prev, trimmedName]);
    toast.success(`${trimmedName} added to the list!`);
  };

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const reset = () => {
    setParticipants([]);
    setPairs([]);
    toast.success("Reset Complete", {
      description: "Start fresh with new participants!",
    });
  };

  useEffect(() => {
    localStorage.setItem(
      "christmas-participants",
      JSON.stringify(participants)
    );
  }, [participants]);

  return (
    <Card className="border-2 border-(--border)/50 shadow-(--shadow-card) bg-(--card)/95 backdrop-blur-sm">
      <CardHeader>
        <ParticipantForm onAdd={addParticipant} disabled={pairs.length > 0} />
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Participant Count */}
        <div className="flex items-center justify-between text-sm text-(--muted-foreground) bg-(--muted)/30 rounded-xl px-4 py-2 dark:bg-(--muted)/10">
          <span>
            {participants.length} participant
            {participants.length !== 1 ? "s" : ""}
          </span>
          <span className="text-xs">
            {participants.length < 2
              ? `Add ${2 - participants.length} more to start`
              : "Ready to shuffle"}
          </span>
        </div>

        {/* Participant List */}
        <ParticipantList
          participants={participants}
          onRemove={removeParticipant}
          disabled={pairs.length > 0}
        />

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            variant="gold"
            size="xl"
            disabled={participants.length < 2}
            onClick={handleGeneratePairs}
            className="flex-1 animate-pulse-glow"
          >
            <Shuffle />
            <span className="text-base font-bold">
              {pairs.length > 0 ? "Reshuffle" : "Generate Pairs"}
            </span>
          </Button>

          {/* Reset Button */}
          {(participants.length > 0 || pairs.length > 0) && (
            <Button
              variant="outline"
              size="xl"
              onClick={reset}
              className="border-2"
            >
              <RotateCcw />
              <span className="text-base font-bold">Reset</span>
            </Button>
          )}
        </div>

        {/* Result List */}
        <ResultList pairs={pairs} />
      </CardContent>
    </Card>
  );
};

export default MainCard;
