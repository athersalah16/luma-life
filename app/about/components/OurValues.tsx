import { SectionHeading } from '@/components/common/SectionHeading';
import { company } from '@/help_data/company/company.data';

function OurValues() {
  return (
        <section>
        <SectionHeading
          eyebrow="ما نؤمن به"
          title="قيم توجه كل خطوة."
          description={company.philosophy}
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {company.values.map((value, index) => (
            <article
              className="rounded-card border border-border bg-surface p-5 shadow-card"
              key={value.title}
            >
              <span className="font-english text-sm font-bold text-primary">
                {index + 1}
              </span>
              <h3 className="mb-2 mt-4 text-lg font-bold text-foreground">
                {value.title}
              </h3>
              <p className="mb-0 text-sm leading-7 text-foreground">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </section>
  )
}

export default OurValues
