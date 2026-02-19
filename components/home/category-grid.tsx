import Link from "next/link"
import { CategoryIcon } from "@/components/category-icon"
import { CATEGORIES } from "@/lib/types"

export function CategoryGrid({
  categoryCounts,
}: {
  categoryCounts: Record<string, number>
}) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold text-foreground">
        Browse by Category
      </h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/dashboard?category=${encodeURIComponent(cat)}`}
            className="flex flex-col items-center gap-2 rounded-xl border border-border bg-card p-4 text-center transition-shadow hover:shadow-md"
          >
            <CategoryIcon category={cat} size="lg" />
            <span className="text-sm font-medium text-foreground">{cat}</span>
            <span className="text-xs text-muted-foreground">
              {categoryCounts[cat] ?? 0} reports
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
