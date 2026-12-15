import { User, Heart } from "lucide-react";

const fees = [
  { icon: User, label: "Individual Therapy", price: "$225", unit: "per session", length: "45 minutes each session" },
  { icon: Heart, label: "Couples Therapy", price: "$250", unit: "per session", length: "60 minutes each session" },
];

export const Fees = () => {
  return (
    <section id="fees" className="py-24 lg:py-32 bg-gradient-soft">
      <div className="container grid lg:grid-cols-12 gap-12 lg:gap-16">
        <div className="lg:col-span-4">
          <span className="text-xs tracking-[0.3em] uppercase text-accent font-medium">Fees</span>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-foreground leading-tight text-balance">
            Fees and cancellation policy
          </h2>
        </div>

        <div className="lg:col-span-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {fees.map(({ icon: Icon, label, price, unit, length }) => (
              <div key={label} className="bg-card rounded-3xl p-8 border border-border/60 shadow-soft">
                <span className="h-12 w-12 rounded-2xl bg-gradient-sage text-primary-foreground inline-flex items-center justify-center shadow-soft">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-foreground">{label}</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="font-serif text-5xl text-primary">{price}</span>
                  <span className="text-muted-foreground">{unit}</span>
                </p>
                <p className="mt-2 text-muted-foreground">{length}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid sm:grid-cols-2 gap-x-6 gap-y-8">
            <div>
              <h3 className="font-serif text-2xl text-foreground">Sliding scale</h3>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                I offer a sliding scale for those who are eligible. This can be discussed in the initial
                consultation.
              </p>
            </div>
            <div>
              <h3 className="font-serif text-2xl text-foreground">Cancellation policy</h3>
              <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
                I have a 48-hour cancellation policy, and I charge the full session fee for late cancellations and
                no-shows. I do my best to accommodate last minute schedule changes, and if we can find a different
                time to meet in the same week, the late fee is waived.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
