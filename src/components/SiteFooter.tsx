export const SiteFooter = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-14">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="font-serif text-2xl">Yunshan Gao, LCSW</div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 mt-1">
              Psychotherapy · NY & NJ
            </div>
            <p className="mt-5 text-sm text-primary-foreground/70 leading-relaxed max-w-xs">
            </p>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 mb-4">Practice</div>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-accent transition-colors">Introduction</a></li>
              <li><a href="#individual-therapy" className="hover:text-accent transition-colors">Individual Therapy</a></li>
              <li><a href="#couples-therapy" className="hover:text-accent transition-colors">Couples Therapy</a></li>
              <li><a href="#fees" className="hover:text-accent transition-colors">Fees</a></li>
              <li><a href="#credentials" className="hover:text-accent transition-colors">Credentials</a></li>
            </ul>
          </div>
          <div>
            <div className="text-xs tracking-[0.3em] uppercase text-primary-foreground/60 mb-4">Contact</div>
            <ul className="space-y-2 text-sm">
              <li><a href="mailto:yunshangaolcsw@gmail.com" className="hover:text-accent">yunshangaolcsw@gmail.com</a></li>
              <li className="text-primary-foreground/60">Online sessions · NY & NJ</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row gap-3 justify-between text-xs text-primary-foreground/60">
          <span>© {new Date().getFullYear()} Yunshan Gao, LCSW. All rights reserved.</span>
          <span>If you are in crisis, please call or text 988 for immediate support.</span>
        </div>
      </div>
    </footer>
  );
};
