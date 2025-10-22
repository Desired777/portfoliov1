import { Card } from "@/components/ui/card";

const skills = [
  { name: "React", icon: "⚛️" },
  { name: "Vite", icon: "⚡" },
  { name: "Lua", icon: "🌙" },
  { name: "HTML", icon: "🌐" },
  { name: "CSS", icon: "🎨" },
  { name: "JavaScript", icon: "✨" },
];

export default function Skills() {
  return (
    <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-24" data-testid="section-skills">
      <div className="max-w-6xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground" data-testid="text-skills-heading">
          Skills
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skills.map((skill, index) => (
            <Card
              key={skill.name}
              className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-6 rounded-2xl hover-elevate active-elevate-2 transition-all duration-300 hover:scale-105"
              style={{
                boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
                animationDelay: `${index * 100}ms`,
              }}
              data-testid={`card-skill-${skill.name.toLowerCase()}`}
            >
              <div className="flex flex-col items-center gap-3">
                <span className="text-4xl" data-testid={`icon-skill-${skill.name.toLowerCase()}`}>{skill.icon}</span>
                <span className="text-sm font-medium text-foreground" data-testid={`text-skill-${skill.name.toLowerCase()}`}>
                  {skill.name}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
