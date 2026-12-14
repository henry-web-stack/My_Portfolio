import { FadeIn, StaggerChildren, StaggerItem } from "@/components/ui/fade-in";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import saasImage from "@/assets/saas-dashboard.jpg";
import revenueImage from "@/assets/revenue-analysis.jpg";
import pythonImage from "@/assets/python-viz.jpg";

export function Projects() {
  const projects = [
    {
      title: "SaaS KPI Dashboard",
      category: "Excel & Financial Modeling",
      description: "Built a comprehensive business SaaS KPI system to calculate Monthly Recurring Revenue (MRR), Annual Recurring Revenue (ARR), and Accounts Receivable from raw transactional data. Provided a clean executive summary view.",
      image: saasImage,
      tags: ["Microsoft Excel", "Financial Modeling", "Dashboards"],
      githubUrl: "https://github.com/henry-web-stack",
    },
    {
      title: "Revenue Growth Analysis",
      category: "SQL & Strategy",
      description: "Analyzed historical business data using the 6-step data analysis framework (Ask, Prepare, Process, Analyze, Share, Act) to identify hidden seasonal opportunities and segments for revenue growth.",
      image: revenueImage,
      tags: ["SQL", "Data Analytics Framework", "Strategy"],
      githubUrl: "https://github.com/henry-web-stack",
    },
    {
      title: "Python Data Visualizations",
      category: "Python & Storytelling",
      description: "Created compelling, publication-quality charts and graphs in Python to communicate complex analytical findings clearly to non-technical stakeholders, replacing static spreadsheets with dynamic insights.",
      image: pythonImage,
      tags: ["Python", "Pandas", "Matplotlib/Seaborn"],
      githubUrl: "https://github.com/henry-web-stack",
    }
  ];

  return (
    <section id="work" className="py-24 md:py-32 bg-foreground text-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif mb-6 text-background">
                Selected Work
              </h2>
            </FadeIn>
            <FadeIn delay={0.1}>
              <p className="text-lg text-muted/80 text-balance">
                A collection of projects demonstrating my ability to take raw data and turn it into something meaningful, actionable, and visually clear.
              </p>
            </FadeIn>
          </div>
        </div>

        <div className="space-y-24 md:space-y-32">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 md:gap-16 items-center`}
            >
              <div className="w-full md:w-3/5">
                <FadeIn 
                  direction={index % 2 !== 0 ? "right" : "left"} 
                  className="rounded-[2rem] overflow-hidden bg-background/5 aspect-[4/3] group"
                >
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </FadeIn>
              </div>

              <div className="w-full md:w-2/5 space-y-6">
                <FadeIn delay={0.1}>
                  <div className="text-primary font-medium tracking-wide uppercase text-sm mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif text-background mb-4">
                    {project.title}
                  </h3>
                </FadeIn>
                
                <FadeIn delay={0.2}>
                  <p className="text-lg text-muted/80 leading-relaxed text-balance">
                    {project.description}
                  </p>
                </FadeIn>

                <FadeIn delay={0.3} className="pt-4">
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-4 py-1.5 rounded-full text-xs font-medium bg-background/10 text-background/90 border border-background/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium text-primary hover:text-primary/80 transition-colors group"
                  >
                    View Project Details
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </FadeIn>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
