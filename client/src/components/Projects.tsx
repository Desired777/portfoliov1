import { Card } from "@/components/ui/card";

const projects = [
  {
    title: "Axiom Interactive",
    description: "New Roblox development studio, making fun and immersive games.",
  },
  {
    title: "This Portfolio Website",
    description: "Built by me with clean design, smooth animations, and glassy effects.",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-24" data-testid="section-projects">
      <div className="max-w-5xl w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-foreground" data-testid="text-projects-heading">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="backdrop-blur-xl bg-white/10 dark:bg-black/20 border border-white/20 p-8 rounded-2xl hover-elevate active-elevate-2 transition-all duration-300 hover:scale-105"
              style={{
                boxShadow: "0 8px 32px 0 rgba(255, 255, 255, 0.1)",
              }}
              data-testid={`card-project-${index}`}
            >
              <h3 className="text-2xl font-bold text-foreground mb-4" data-testid={`text-project-title-${index}`}>
                {project.title}
              </h3>
              <p className="text-foreground/80 leading-relaxed" data-testid={`text-project-description-${index}`}>
                {project.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
