import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 border-t border-background/10">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <p className="font-serif text-xl font-medium mb-2">Ambrose Ogu</p>
            <p className="text-muted/60 text-sm">
              Junior Data Analyst & Accounting Student
            </p>
          </div>

          <div className="flex items-center gap-6">
            <a 
              href="mailto:henryambrose281@gmail.com"
              className="text-muted/60 hover:text-background transition-colors p-2"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/henry-ambrose-24921a302"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted/60 hover:text-background transition-colors p-2"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/henry-web-stack"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted/60 hover:text-background transition-colors p-2"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>

        </div>
        
        <div className="mt-12 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted/40">
          <p>© {currentYear} Ambrose Henry Chibuzo Ogu. All rights reserved.</p>
          <p>Built with intention and precision.</p>
        </div>
      </div>
    </footer>
  );
}
