import { GraduationCap, BadgeCheck, Award, BookOpen } from "lucide-react";

const credentials = [
  { icon: GraduationCap, label: "Degree", items: ["New York University / Master of Social Work"] },
  { icon: BadgeCheck, label: "License", items: ["New York State and New Jersey State"] },
  {
    icon: Award,
    label: "Certificate",
    items: ["School of Social Work at New York University / SIFI Certified Field Instructor"],
  },
  {
    icon: BookOpen,
    label: "Training",
    items: [
      "Certificate from National Institute for the Psychotherapist (NIP), Integrative Trauma Studies",
      "Certificate from NYCEFT, EFT Couples Therapy",
      "Certificate from William Alanson White, Intensive Psychoanalysis Psychotherapy Program (IPPP)",
    ],
  },
];

export const Credentials = () => {
  return (
    <section id="credentials" className="py-24 lg:py-32 bg-gradient-soft">
      <div className="container grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="text-xs tracking-[0.3em] uppercase text-accent font-medium">Credentials</span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-foreground leading-tight text-balance">
            Education, licensure, and training
          </h2>
        </div>

        <dl className="lg:col-span-8 bg-card rounded-3xl border border-border/60 shadow-soft divide-y divide-border/60">
          {credentials.map(({ icon: Icon, label, items }) => (
            <div key={label} className="p-6 sm:p-8 flex gap-5">
              <span className="h-12 w-12 shrink-0 rounded-2xl bg-primary-soft/60 text-primary inline-flex items-center justify-center">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <dt className="text-xs tracking-[0.2em] uppercase text-muted-foreground">{label}</dt>
                {items.map((item) => (
                  <dd key={item} className="mt-2 text-lg text-foreground/90 leading-relaxed">
                    {item}
                  </dd>
                ))}
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
