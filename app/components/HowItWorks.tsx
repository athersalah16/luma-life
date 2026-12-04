import { SectionHeading } from "@/components/common/SectionHeading";
import { notebook } from "@/help_data/company/notebook.data";

export function HowItWorks() {
  return (
    <section className="border-y border-border-gold/20 bg-background-secondary py-16 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        <SectionHeading
          eyebrow="كيف تبدأ؟"
          title="ثلاث خطوات بسيطة، بدون تعقيد."
          description="اجعل الدفتر جزءاً هادئاً من يومك، وامنح نفسك مساحة للعودة متى احتجت."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {notebook.steps.map((step) => (
            <article
              className="rounded-card border border-border bg-surface p-6 shadow-card"
              key={step.number}
            >
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-full border border-border-gold font-bold text-primary">
                {step.number}
              </span>
              <h3 className="mb-2 text-lg font-bold text-foreground">
                {step.title}
              </h3>
              <p className="mb-0 text-sm leading-7 text-foreground">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
