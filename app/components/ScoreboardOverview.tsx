import { SectionHeading } from "@/components/common/SectionHeading";
import {
  maximumDailyScore,
  scoreboardCategories,
} from "@/help_data/company/scoreboard.data";

export function ScoreboardOverview() {
  return (
    <section className="bg-background py-16 md:py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-5 md:grid-cols-[1fr_0.75fr] md:gap-16">
        <div>
          <SectionHeading
            eyebrow="مرجع يومي"
            title="لوحة نقاط تساعدك على الرؤية."
            description="تعرّف على التوزيع العام للفئات في اللوحة المطبوعة، واستخدمه كمرجع للتخطيط فقط."
          />
        </div>
        <div
          className="rounded-card border border-border-gold/40 bg-surface p-6 shadow-card sm:p-9"
          aria-label={`إجمالي اللوحة ${maximumDailyScore} من ${maximumDailyScore} نقاط`}
        >
          <div className="mb-4 flex items-baseline justify-between border-b border-border pb-4 text-foreground">
            <strong className="font-english text-5xl leading-none text-primary">
              {maximumDailyScore}/{maximumDailyScore}
            </strong>
            <span>نقاط يومية</span>
          </div>
          {scoreboardCategories.map((category) => (
            <div
              className="flex justify-between border-b border-border py-3 last:border-0"
              key={category.englishName}
            >
              <span>{category.name}</span>
              <span className="font-english font-bold text-primary">{category.points}/{maximumDailyScore}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
