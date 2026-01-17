import Hero from "@/components/Hero";
import MainCard from "@/components/MainCard";
import Snowfall from "@/components/Snowfall";
import ThemeToggle from "@/components/ThemeToggle";

const Home = () => {
  return (
    <div className="min-h-screen bg-(--background) relative overflow-hidden">
      <Snowfall />

      <main className="container max-w-4xl mx-auto py-6 px-8 z-10">
        {/* Header */}
        <header className="relative py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl md:text-3xl font-bold text-(--foreground)">
              Christmas Gift Picker
            </h1>
            <ThemeToggle />
          </div>
        </header>
        {/* Hero Section */}
        <Hero />
        {/* Main Card Section */}
        <MainCard />
      </main>
    </div>
  );
};

export default Home;
