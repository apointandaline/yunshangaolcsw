import therapistImage from "@/assets/therapist.jpg";
import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";

export const Intro = () => {
  return (
    <section id="top" className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 bg-gradient-soft overflow-hidden">
      <div id="about" className="container grid lg:grid-cols-12 gap-12 lg:gap-20 items-start scroll-mt-28">
        {/* Portrait — replace src/assets/therapist.jpg to change the photo */}
        <div className="lg:col-span-5 fade-in">
          <div className="relative max-w-md mx-auto lg:max-w-none lg:sticky lg:top-28">
            <div className="absolute -top-6 -left-6 h-32 w-32 rounded-full bg-accent/15 blur-2xl" />
            <div className="absolute -bottom-8 -right-4 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-elegant bg-muted">
              <img
                src={therapistImage}
                alt="Portrait of Yunshan Gao, LCSW"
                width={960}
                height={1200}
                loading="eager"
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Introduction */}
        <div className="lg:col-span-7 fade-in-up">
          <span className="text-xs tracking-[0.3em] uppercase text-accent font-medium">Introduction</span>
          <h1 className="mt-4 font-serif text-5xl sm:text-6xl text-foreground leading-[1.05] text-balance">
            Yunshan Gao, <span className="gold-text">LCSW</span>
          </h1>
          <p className="mt-4 text-sm tracking-[0.2em] uppercase text-muted-foreground">
            Individual &amp; couples therapy · New York &amp; New Jersey
          </p>

          <div className="mt-8 space-y-5 text-base text-muted-foreground leading-relaxed">
            <p>
              Hello and welcome! My name is Yunshan Gao, and I’m a licensed clinical social worker based in New York.
              I work with individuals and couples in New York and New Jersey.
            </p>
            <p>
              Whether you feel down or anxious, doubt yourself, unhappy with work or relationship, or struggle
              navigating through life transitions, therapy is a safe space to explore feelings, identify and remove
              blocks, and find the path to inner peace. I’m dedicated to help you understand of your feelings and
              behaviors, to empower you to make decisions and take actions toward living a joyful life. I also help
              couples break negative interaction cycles, repair relational ruptures, and enhance mutual understanding
              and closeness.
            </p>
            <p>
              Being an Asian therapist allows me to be more attuned to immigrants and Asian American clients who
              struggle with identity and cross-culture family dynamics. I also focus on helping professionals to
              manage stressful city life, overcome loneliness, and achieve self-growth.
            </p>
          </div>

          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="bg-gradient-gold text-accent-foreground hover:opacity-90 shadow-gold rounded-full h-14 px-8 text-base"
            >
              <a href="#contact">
                <Calendar className="h-4 w-4" />
                Book Free Consultation
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
