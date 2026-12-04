import type { ResourceCategory } from "@/types/resource.types";
import { AppCard } from "@/app/qr-guide/components/AppCard";

export function AppCategorySection({
  category,
  index,
}: {
  category: ResourceCategory;
  index: number;
}) {
  return (
    <section
      id={`category-${category.id}`}
      className="scroll-mt-32 border-t border-border py-10 md:scroll-mt-40 md:py-16"
      aria-labelledby={`category-title-${category.id}`}
    >
      <header className="mb-6 grid max-w-4xl grid-cols-[auto_minmax(0,1fr)] items-start gap-3 sm:gap-4">
        <span className="grid size-11 place-items-center rounded-full border border-border-gold text-sm font-bold text-primary sm:size-13" aria-hidden="true">
          {index + 1}
        </span>
        <div>
          <p className="mb-1 text-[0.7rem] font-bold tracking-widest text-primary">
            {category.englishTitle}
          </p>
          <h2
            className="mb-2 font-display text-3xl font-bold leading-snug text-foreground"
            id={`category-title-${category.id}`}
          >
            {category.title}
          </h2>
          <p className="mb-0 leading-7 text-soft-beige">{category.description}</p>
        </div>
      </header>
      {category.resources.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {category.resources.map((resource) => (
            <AppCard key={resource.id} resource={resource} />
          ))}
        </div>
      ) : (
        <p className="mb-0 rounded-card border border-border bg-surface p-4 leading-7 text-soft-beige">
          ستُضاف ترشيحات هذا القسم بعد توفير تطبيقات وروابط موثوقة.
        </p>
      )}
      <aside className="mt-4 grid grid-cols-[auto_1fr] items-start gap-3 border-s-2 border-gold py-3 ps-4">
        <span className="text-xs font-bold text-primary" aria-hidden="true">
          نصيحة
        </span>
        <p className="mb-0 text-sm leading-7 text-soft-beige">{category.tip}</p>
      </aside>
    </section>
  );
}
