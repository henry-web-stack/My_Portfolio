import { FadeIn } from "@/components/ui/fade-in";
import { Mail, ArrowUpRight, Github, Linkedin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-40 relative overflow-hidden bg-primary text-primary-foreground">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-background/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif mb-8 leading-tight">
              Have some messy data? <br />
              <span className="italic text-primary-foreground/80">Let's make sense of it.</span>
            </h2>
          </FadeIn>
          
          <FadeIn delay={0.1}>
            <p className="text-xl md:text-2xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto font-medium">
              I'm always open to discussing new opportunities, data challenges, or just geeking out over a good Excel model.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="mailto:henryambrose281@gmail.com"
              className="group flex items-center justify-center gap-3 bg-background text-foreground px-8 py-4 rounded-full font-semibold hover:bg-background/90 transition-all text-lg w-full sm:w-auto shadow-xl hover:scale-105"
            >
              <Mail className="w-5 h-5" />
              Email Me
            </a>
            
            <a 
              href="https://www.linkedin.com/in/henry-ambrose-24921a302"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full font-medium text-primary-foreground border-2 border-primary-foreground/30 hover:bg-primary-foreground/10 transition-all text-lg w-full sm:w-auto"
            >
              LinkedIn
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
