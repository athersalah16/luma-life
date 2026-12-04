import { ArrowLink } from "@/components/common/ArrowLink";
import { SectionHeading } from "@/components/common/SectionHeading";

export function GuideOverview() {
  return (
    <section className="border-t border-border-gold/20 bg-background-secondary py-16 md:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        <div className="max-w-3xl">
          <SectionHeading
            className="mb-5"
            eyebrow="دليل الاستخدام"
            title="دليلك في أي وقت"
            description="ابدأ من هنا، وارجع متى احتجت."
          />
          <ArrowLink href="/qr-guide">اقرأ الدليل</ArrowLink>
        </div>
      </div>
    </section>
  );
}
