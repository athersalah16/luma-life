import { SectionHeading } from "@/components/common/SectionHeading";
import { company } from "@/help_data/company/company.data";

export function BrandPhilosophy() {
  return (
    <section className="border-y border-border-gold/20 bg-background-secondary py-16 text-center md:py-28">
      <div className="mx-auto w-full max-w-4xl px-4 sm:px-5">
        <span className="block h-14 font-display text-7xl leading-[0.6] text-primary" aria-hidden="true">
          “
        </span>
        <SectionHeading
          className="mb-0"
          eyebrow="فلسفتنا"
          title="التقدّم، لا الكمال."
          description={company.philosophy}
          centered
        />
        <div className="mx-auto my-8 h-0.5 w-14 bg-gold" />
        <p className="mb-0 font-bold text-foreground">
          اقرأ <span className="px-1 text-primary">•</span> خطّط{" "}
          <span className="px-1 text-primary">•</span> أَنْشِئ
        </p>
      </div>
    </section>
  );
}
