type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <section className="border-b border-border-gold/30 bg-background-secondary py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-5">
        <p className="mb-4 text-xs font-bold tracking-widest text-primary">
          {eyebrow}
        </p>
        <h1 className="mb-3 max-w-5xl font-display text-display font-bold leading-tight tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mb-0 max-w-3xl text-lg leading-8 text-foreground">
          {description}
        </p>
      </div>
    </section>
  );
}
