import Link from "next/link";

export type FilterTab = { label: string; href: string; active: boolean; count?: number };

// A list's filters as a row of tabs, for wide screens. Phones use the compact FilterMenu instead.
export default function FilterTabs({ tabs, label }: { tabs: FilterTab[]; label: string }): React.ReactElement {
    return (
        <nav aria-label={label} className="hidden min-w-0 md:block">
            <ul className="flex flex-wrap gap-0.5 rounded-lg border border-line bg-surface p-1">
                {tabs.map((tab) => (
                    <li key={tab.label} className="shrink-0">
                        <Link
                            href={tab.href}
                            scroll={false}
                            aria-current={tab.active ? "page" : undefined}
                            className={`inline-flex h-8 items-center gap-1.5 rounded-md px-3 text-sm transition-colors ${
                                tab.active
                                    ? "bg-accent font-medium text-on-accent"
                                    : "text-muted hover:bg-surface-hover hover:text-foreground"
                            }`}
                        >
                            {tab.label}
                            {tab.count !== undefined && (
                                <span className="rounded-full bg-surface-hover px-1.5 text-xs tabular-nums text-subtle">
                                    {tab.count}
                                </span>
                            )}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
