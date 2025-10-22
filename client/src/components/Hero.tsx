import { useEffect, useState } from "react";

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
    <section className="min-h-screen flex items-center justify-center px-4 pt-24" data-testid="section-hero">
      <div className="text-center">
        <h1
          className="text-6xl md:text-8xl font-bold text-foreground"
          style={{
            textShadow: "0 0 40px rgba(255, 255, 255, 0.3)",
          }}
          data-testid="text-hero-name"
        >
          {displayText}
          <span className="animate-pulse">|</span>
        </h1>
      </div>
    </section>
  );
}
