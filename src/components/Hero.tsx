import { Gift, Sparkles } from "lucide-react";

const Hero = () => {
  return (
    <section className="max-w-2xl mx-auto">
      <div className="text-center mb-10">
        {/* Sparkles and Gift */}
        <div className="flex items-center justify-center gap-3 mb-4">
          <Sparkles className="w-8 h-8 text-(--accent) animate-pulse" />
          <Gift className="w-12 h-12 text-(--primary) animate-float" />
          <Sparkles className="w-8 h-8 text-(--accent) animate-pulse" />
        </div>
        {/* Hero Title */}
        <h1 className="text-5xl text-(--primary) font-bold mb-3">
          Secret Santa
        </h1>
        {/* Description */}
        <p
          className="text-lg text-(--muted-foreground)
        font-(family-name:--font-body)"
        >
          🎄 Add participants to instantly organize a fair, randomly assigned
          gift exchange — guaranteed no self-assignments! 🎅
        </p>
      </div>
    </section>
  );
};

export default Hero;
