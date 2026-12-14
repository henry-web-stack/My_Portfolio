import { FadeIn, StaggerChildren, StaggerItem } from "@/components/ui/fade-in";
import { SiPython, SiPostgresql } from "react-icons/si";
import { Table2, BarChart3 } from "lucide-react";

export function Skills() {
  const skills = [
    {
      name: "Microsoft Excel",
      icon: <Table2 className="w-8 h-8 text-[#217346]" />,
      description: "My first love. VLOOKUPs, pivot tables, financial modeling, and complex macros. It's where raw data gets its first shape.",
      level: 95
    },
    {
      name: "SQL",
      icon: <SiPostgresql className="w-8 h-8 text-[#336791]" />,
      description: "Writing complex, performant queries to extract precisely what's needed. CTEs, window functions, and clean aggregations.",
      level: 85
    },
    {
      name: "Python",
      icon: <SiPython className="w-8 h-8 text-[#3776AB]" />,
      description: "Pandas for data wrangling, Matplotlib and Seaborn for compelling visual storytelling that goes beyond basic charts.",
      level: 80
    },
    {
      name: "Data Visualization",
      icon: <BarChart3 className="w-8 h-8 text-[#E97627]" />,
      description: "Translating complex datasets into intuitive, interactive dashboards that non-technical stakeholders can use immediately.",
      level: 90
    }
  ];

  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">Tools of the trade.</h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <p className="text-lg text-muted-foreground text-balance">
              I don't just collect badges. I use these tools intentionally — picking the right one for the specific problem at hand, ensuring the final output is robust, reproducible, and clear.
            </p>
          </FadeIn>
        </div>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {skills.map((skill, index) => (
            <StaggerItem key={index}>
              <div className="bg-card border border-card-border rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-secondary/40 transition-all duration-300">
                    {skill.icon}
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground tracking-tight">{skill.name}</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                  {skill.description}
                </p>
                <div className="w-full bg-secondary/30 h-1.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}
