import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

export default function Hero() {
  const [displayText, setDisplayText] = useState("");
  const fullText = "Desired777";
  const typingSpeed = 150;

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 pt-32 pb-12" data-testid="section-hero">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-8">
          <h1
            className="text-5xl md:text-7xl font-bold text-foreground mb-6"
            style={{
              textShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
            }}
            data-testid="text-hero-name"
          >
            {displayText}
            <span className="animate-pulse">|</span>
          </h1>
        </div>
        <Card
          className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-6 rounded-2xl animate-slide-up"
          style={{
            boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
          }}
          data-testid="card-about"
        >
          <p className="text-base md:text-lg text-foreground/90 leading-relaxed text-center" data-testid="text-about-content">
            Hi! I'm Desired777 — I make games using LUA and help develop fun projects. I also love UI and web development, making clean and smooth designs.
          </p>
        </Card>
      </div>
    </section>
  );
}
