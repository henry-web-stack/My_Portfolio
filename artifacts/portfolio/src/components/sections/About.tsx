import { FadeIn } from "@/components/ui/fade-in";
import { BookOpen, LineChart, FileText } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/10 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          <div className="lg:col-span-5">
            <FadeIn>
              <h2 className="text-3xl md:text-5xl font-serif mb-6 text-foreground">
                Between the spreadsheets and the stories.
              </h2>
              <div className="w-20 h-1 bg-primary/30 rounded-full mb-8" />
            </FadeIn>
          </div>

          <div className="lg:col-span-7 space-y-6 text-lg text-muted-foreground leading-relaxed text-balance">
            <FadeIn delay={0.1}>
              <p>
                I'm currently an accounting student, but I've always been drawn to the deeper "why" behind the ledger. It's not just about balancing the books — it's about understanding the business health that those numbers represent.
              </p>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p>
                That curiosity naturally led me to data analytics. I realized that the combination of accounting principles and modern data tools (like SQL and Python) is a superpower. I don't just see rows of data; I see customer behaviors, operational bottlenecks, and untapped revenue.
              </p>
            </FadeIn>
            <FadeIn delay={0.3}>
              <p>
                Whether I'm building financial models in Excel, querying complex datasets in SQL, or crafting visualizations in Python, my goal is always the same: clarity. I want to build tools and reports that make decisions obvious.
              </p>
            </FadeIn>

            <FadeIn delay={0.4} className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-background flex items-center justify-center shadow-sm border border-border">
                  <BookOpen className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Accounting Roots</h3>
                <p className="text-sm">Grounded in fundamental financial principles.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-background flex items-center justify-center shadow-sm border border-border">
                  <LineChart className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Analytical Mind</h3>
                <p className="text-sm">Focused on trends, forecasting, and growth.</p>
              </div>
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-background flex items-center justify-center shadow-sm border border-border">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">Clear Reporting</h3>
                <p className="text-sm">Delivering insights that stakeholders actually understand.</p>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
