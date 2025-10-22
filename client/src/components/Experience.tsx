import { Card } from "@/components/ui/card";

const experiences = [
  {
    title: "Lua Scripting",
    period: "2022–Present",
    description: "Making scripts for fun and learning new stuff.",
  },
  {
    title: "Crunchy Orc – Employee",
    period: "2023–2024",
    description: "Helped make games and learned teamwork.",
  },
  {
    title: "Co-Founder of Axiom Interactive",
    period: "2025–Present",
    description: "Working on Roblox games, scripts, and web stuff.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen flex items-center justify-center px-4 py-24" data-testid="section-experience">
      <div className="max-w-4xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-foreground" data-testid="text-experience-heading">
          Experience
        </h2>
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-white/20 via-white/40 to-white/20" />
          
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-20" data-testid={`card-experience-${index}`}>
                <div
                  className="absolute left-6 w-5 h-5 rounded-full bg-white/30 border-4 border-background"
                  style={{
                    boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
                  }}
                />
                
                <Card
                  className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-6 rounded-2xl animate-slide-up"
                  style={{
                    boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
                    animationDelay: `${index * 200}ms`,
                  }}
                >
                  <h3 className="text-xl font-bold text-foreground mb-2" data-testid={`text-experience-title-${index}`}>
                    {exp.title}
                  </h3>
                  <p className="text-sm text-foreground/70 mb-3" data-testid={`text-experience-period-${index}`}>
                    {exp.period}
                  </p>
                  <p className="text-foreground/80" data-testid={`text-experience-description-${index}`}>
                    {exp.description}
                  </p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
