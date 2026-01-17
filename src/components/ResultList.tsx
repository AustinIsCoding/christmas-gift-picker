import { ArrowRight, Check, Copy, Gift } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "./ui/button";

interface GiftPair {
  giver: string;
  receiver: string;
}

interface GiftPairsProps {
  pairs: GiftPair[];
}

const ResultList = ({ pairs }: GiftPairsProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = pairs
      .map((pair) => `${pair.giver} → ${pair.receiver}`)
      .join("\n");

    await navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard! 🎄", {
      description: "Share the gift assignments with everyone.",
    });

    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="mt-8 animate-scale-in">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl text-(--muted-foreground) flex items-center gap-2">
          <Gift className="w-6 h-6 text-(--primary)" />
          Gift Assignments
        </h3>
        <Button variant="gold" size="sm" onClick={handleCopy} className="gap-2">
          {copied ? (
            <Check className="w-4 h-4" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          {copied ? "Copied!" : "Copy All"}
        </Button>
      </div>

      <div className="grid gap-3">
        {pairs.map((pair, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 bg-linear-to-r from-(--christmas-cream) to-(--card) rounded-xl border-2 border-(--accent)/30 animate-fade-in-up shadow-sm hover:shadow-md transition-shadow dark:border-(--accent)/50"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="flex-1 flex items-center justify-center gap-4">
              <div className="flex items-center gap-2">
                <span className="w-10 h-10 rounded-full bg-(--primary) text-(--primary-foreground) flex items-center justify-center font-bold text-lg">
                  {pair.giver.charAt(0).toUpperCase()}
                </span>
                <span className="font-semibold text-(--foreground)">
                  {pair.giver}
                </span>
              </div>

              <div className="flex items-center gap-1 text-(--accent)">
                <ArrowRight className="w-5 h-5" />
                <Gift className="w-5 h-5 animate-float" />
                <ArrowRight className="w-5 h-5" />
              </div>

              <div className="flex items-center gap-2">
                <span className="w-10 h-10 rounded-full bg-(--secondary) text-(--secondary-foreground) flex items-center justify-center font-bold text-lg">
                  {pair.receiver.charAt(0).toUpperCase()}
                </span>
                <span className="font-semibold text-(--foreground)">
                  {pair.receiver}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResultList;
