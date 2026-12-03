import Hero from "./_component/Hero";
import Vediobox from "./_component/Vediobox";
import Freea from "./_component/Freea";
import Lang from "./_component/Lang";

export default function Home() {
  return (
    <div className="bg-surface-obsidian text-surface-cream relative">
      <Hero />
      <Vediobox />
      <Freea />
      <Lang />
    </div>
  );
}
