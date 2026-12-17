import { useEffect, useState } from "react";
import { User, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const HASH_TO_TAB: Record<string, string> = {
  "#individual-therapy": "individual",
  "#couples-therapy": "couples",
};

const misunderstandings = [
  {
    claim: "Conflicts make two people drift away from each other.",
    body: "This is usually the case when a couple show up in couples therapy, that after fights over fights, they don’t feel close anymore. A lot of times, a cry for help, or an expression of loneliness, are often misinterpreted as a judgement or criticism. Therefore, love is lost in translation. From being lovey-dovey to the first complaint of dissatisfaction, one is communicating his/her/theirs needs, preferences, triggers, and etc., so that the people can get along better. It is possible for us to communicate our needs and listen to the other person’s needs and turn the moment of disconnect into a moment of understanding, learning, and reconnect.",
  },
  {
    claim: "There is only one truth.",
    body: "A common argument that exhausts couples is to debate over right or wrong. People thought they would win justice if they were factual. However, our human experience is subjective, and each person actually has their own truth! We must think about the hypothesis that there are more than one truth and be curious about the other person’s truth. When two people’s experience or reactions are completely different in a situation, we need to learn how to live with that.",
  },
  {
    claim: "If the other person doesn’t change, there is no hope resolving the conflict.",
    body: "Couples often come to therapy feeling disappointed at partner, expecting them to change. Though couples therapy is a collaborative work, it is also important to take ownership of our own participation in the dyad. How can I help my partner understand me better? How can I react differently? How can I de-escalate? How can I self-regulate? Once one person started to change, the entire dynamic will shift.",
  },
  {
    claim: "If two people are fundamentally different, the conflict cannot be resolved.",
    body: "It is not easy to reach a common ground when two people have fundamentally different values or goals. However, when people feel fully understood by the other person, they generally are more willing to make room for conversations and compromise.",
  },
];

const prose = "space-y-5 text-lg text-muted-foreground leading-relaxed";
const subheading = "font-serif text-2xl sm:text-3xl text-foreground leading-tight text-balance";
const triggerClass =
  "relative z-10 flex-col md:flex-row h-auto min-h-[5.25rem] md:h-24 w-full rounded-full px-3 md:px-4 lg:px-12 py-4 md:py-0 text-2xl sm:text-[1.6875rem] leading-tight sm:leading-tight whitespace-normal md:whitespace-nowrap font-medium gap-1 md:gap-4 text-foreground/70 hover:text-foreground transition-colors duration-300 data-[state=active]:bg-transparent data-[state=active]:text-primary-foreground data-[state=active]:shadow-none";
const panelBase =
  "mt-10 focus-visible:ring-0 animate-in fade-in-0 duration-500 ease-out motion-reduce:animate-none";

export const Therapy = () => {
  const [tab, setTab] = useState(() => HASH_TO_TAB[window.location.hash] ?? "individual");

  // Header/footer links (#individual-therapy, #couples-therapy) pick the matching tab.
  useEffect(() => {
    const onHash = () => {
      const next = HASH_TO_TAB[window.location.hash];
      if (next) setTab(next);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement | null)?.closest?.("a[href^='#']");
      const next = link && HASH_TO_TAB[link.getAttribute("href") ?? ""];
      if (next) setTab(next);
    };
    // On a direct visit to one of the tab links, the browser looks for the anchor before React has rendered it.
    if (HASH_TO_TAB[window.location.hash]) {
      document.getElementById("therapy")?.scrollIntoView();
    }
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <section id="therapy" className="relative py-24 lg:py-32">
      {/* Scroll targets for the nav links */}
      <span id="individual-therapy" className="absolute top-0" aria-hidden="true" />
      <span id="couples-therapy" className="absolute top-0" aria-hidden="true" />

      <div className="container">
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList className="relative grid grid-cols-2 h-auto w-full max-w-6xl rounded-[4rem] md:rounded-full bg-primary-soft/50 border border-border/60 p-1.5">
            {/* Sliding highlight behind the active tab */}
            <span
              aria-hidden="true"
              className={`absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-primary shadow-soft transition-transform duration-500 ease-out motion-reduce:transition-none ${
                tab === "couples" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <TabsTrigger value="individual" className={triggerClass}>
              <User className="h-[1.875rem] w-[1.875rem] shrink-0" />
              Individual Therapy
            </TabsTrigger>
            <TabsTrigger value="couples" className={triggerClass}>
              <Heart className="h-[1.875rem] w-[1.875rem] shrink-0" />
              Couples Therapy
            </TabsTrigger>
          </TabsList>

          <TabsContent value="individual" className={`${panelBase} slide-in-from-left-10`}>
            <article className="bg-card rounded-3xl p-8 lg:p-14 border border-border/60 shadow-soft">
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground leading-tight">Individual Therapy</h2>

              <div className="mt-10 max-w-3xl">
                <h3 className={subheading}>
                  What’s your style in individual therapy and what’s it like working with you?
                </h3>
                <div className={`mt-5 ${prose}`}>
                  <p>
                    I’m trained in psychodynamic therapy and CBT. My approach is a combination of insight-gaining and
                    skills-building. I believe it’s important to understand the reasons behind our reactions,
                    understand our triggers, and learn to sooth our nervous system. I am warm, open, and
                    trauma-informed. I provide a safe and non-judgmental space for you to express and explore your
                    thoughts and feelings. I listen and ask questions that will help you think about yourself and
                    your life from a different perspective.
                  </p>
                </div>

                <h3 className={`mt-12 ${subheading}`}>What does progress look like in therapy?</h3>
                <div className={`mt-5 ${prose}`}>
                  <p>
                    Because the work we do in therapy is deeply personal and often experiential, progress can be
                    subjective and difficult to measure. My hope is that by the end of each session, you leave with
                    something meaningful: a question you hadn't considered before, a new perspective, an insight that
                    helps make sense of your experiences, or simply a feeling of being lighter or more understood.
                  </p>
                  <p>
                    Over time, you may begin to notice that long-held beliefs and maladaptive patterns are being
                    questioned and gradually replaced by new ways of understanding yourself and relating to others.
                    As this happens, you may feel more empowered to make decisions, navigate challenges, and create
                    meaningful changes in your life.
                  </p>
                </div>
              </div>
            </article>
          </TabsContent>

          <TabsContent value="couples" className={`${panelBase} slide-in-from-right-10`}>
            <article className="bg-card rounded-3xl p-8 lg:p-14 border border-border/60 shadow-soft">
              <h2 className="font-serif text-4xl sm:text-5xl text-foreground leading-tight">Couples Therapy</h2>

              <div className="mt-10 max-w-3xl">
                <div className={prose}>
                  <p>
                    I am trained in Emotionally Focused Therapy (EFT) for couples. Through the EFT lenses, each fight
                    is an attempt to communicate unmet needs and unseen feelings. Underneath anger, there is hurt.
                    However, anger is often perceived as attack. When one person feels under attack/unsafe, he or she
                    will fight back or withdraw, and this is how, after fights, we end up feeling even more
                    frustrated, disappointed, exhausted, and disconnected.
                  </p>
                  <p>
                    Our work will focus on establishing effective communication, understanding yours and your
                    partner’s needs, and repair ruptures. Together we will understand the unmet needs behind anger,
                    triggers, and how to help partner understand our experience, as well as understanding theirs.
                    Only when we feel heard, will we be ready to listen and take in.
                  </p>
                </div>

                <h3 className={`mt-12 ${subheading}`}>Common misunderstandings of conflicts</h3>
                <ol className="mt-6 space-y-8">
                  {misunderstandings.map(({ claim, body }, i) => (
                    <li key={claim} className="flex gap-5">
                      <span className="font-serif text-3xl leading-none text-accent/70 tabular-nums pt-0.5">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-serif text-xl text-foreground leading-snug">{claim}</p>
                        <p className="mt-3 text-lg text-muted-foreground leading-relaxed">{body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </TabsContent>
        </Tabs>

        <div className="mt-10">
          <Button
            asChild
            variant="ghost"
            className="-ml-3 text-primary hover:text-primary hover:bg-primary-soft/40 rounded-full"
          >
            <a href="#contact">
              Inquire about working together
              <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};
