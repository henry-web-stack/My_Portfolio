import { FadeIn } from "@/components/ui/fade-in";
import { ArrowRight, ChevronDown } from "lucide-react";
import profileImage from "@/assets/profile.png";

export function Hero() {
  const scrollToWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector("#work");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.querySelector("#contact");
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section 
      id="top" 
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
    >
      {/* Abstract Background Elements */}
      <div className="absolute top-1/4 right-0 w-[40vw] h-[60vh] bg-primary/5 rounded-full blur-[100px] -z-10 rounded-bl-[100px]" />
      <div className="absolute bottom-0 left-10 w-[30vw] h-[40vh] bg-secondary/20 rounded-full blur-[80px] -z-10" />

      <div className="container mx-auto px-6 md:px-12 z-10">
        <div className="max-w-6xl grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(280px,380px)] gap-10 lg:gap-16 items-center">
          <FadeIn delay={0.15} className="order-first lg:order-last flex justify-center lg:justify-end">
            <div className="relative w-60 sm:w-72 lg:w-full max-w-[380px] aspect-[4/5] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary/30 shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-transparent to-foreground/10" />
              <img
                src={profileImage}
                alt="Ambrose Henry Chibuzo Ogu wearing a dark suit"
                className="relative h-full w-full object-contain object-bottom"
                fetchPriority="high"
              />
            </div>
          </FadeIn>
          <div className="order-last lg:order-first">
          <FadeIn delay={0.1}>
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/30 text-secondary-foreground font-medium text-sm mb-6 border border-secondary/50">
              Junior Data Analyst & Accounting Student
            </span>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-foreground leading-[1.1] mb-6 tracking-tight">
              I turn messy business data into <span className="text-primary italic">clear decisions.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed mb-10 text-balance">
              Hi, I'm Ambrose Henry Chibuzo Ogu. I use Excel, SQL, and Python to dig through the numbers and find the story that actually moves the needle.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a 
              href="#contact" 
              onClick={scrollToContact}
              className="group flex items-center justify-center gap-2 bg-foreground text-background px-8 py-4 rounded-full font-medium hover:bg-foreground/90 transition-all text-lg w-full sm:w-auto hover:shadow-lg hover:-translate-y-0.5"
            >
              Get in touch
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#work" 
              onClick={scrollToWork}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-foreground hover:bg-secondary/30 transition-all text-lg w-full sm:w-auto"
            >
              View my work
            </a>
          </FadeIn>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground animate-bounce">
        <span className="text-sm font-medium tracking-wider uppercase text-[10px]">Scroll</span>
        <ChevronDown className="w-4 h-4 opacity-70" />
      </div>
    </section>
  );
}
