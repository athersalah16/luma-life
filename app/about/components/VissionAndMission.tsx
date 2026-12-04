import { company } from '@/help_data/company/company.data';

function VissionAndMission() {
  return (
      <div className="mb-16 grid gap-4 md:mb-24 md:grid-cols-2">
        <article className="rounded-card border border-border-gold/40 bg-surface-elevated p-6 text-foreground shadow-card sm:p-10">
          <p className="mb-3 text-xs font-bold tracking-widest text-primary">
            رسالتنا
          </p>
          <h2 className="mb-4 font-display text-3xl font-bold leading-snug text-foreground">
            أدوات عملية لحياة متوازنة.
          </h2>
          <p className="mb-0 leading-8 text-foreground">{company.mission}</p>
        </article>
        <article className="rounded-card border border-border bg-surface p-6 sm:p-10">
          <p className="mb-3 text-xs font-bold tracking-widest text-primary">
            رؤيتنا
          </p>
          <h2 className="mb-4 font-display text-3xl font-bold leading-snug text-foreground">
            تخطيط يساندك، لا يضغط عليك.
          </h2>
          <p className="mb-0 leading-8 text-foreground">{company.vision}</p>
        </article>
      </div>
  )
}

export default VissionAndMission
