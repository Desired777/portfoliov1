import { Card } from "@/components/ui/card";

export default function About() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 py-24" data-testid="section-about">
      <div className="max-w-3xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground" data-testid="text-about-heading">
          About
        </h2>
        <Card
          className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-8 rounded-2xl animate-slide-up"
          style={{
            boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
          }}
          data-testid="card-about"
        >
          <p className="text-lg md:text-xl text-foreground/90 leading-relaxed" data-testid="text-about-content">
            Hi! I'm Desired777 — I make games using LUA and help develop fun projects. I also love UI and web development, making clean and smooth designs.
          </p>
        </Card>
      </div>
    </section>
  );
}
