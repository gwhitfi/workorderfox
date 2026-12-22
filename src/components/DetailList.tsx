import Link from "next/link";
import { cardClass } from "@/lib/ui";

export type Detail = {
    label: string;
    // The main line. Links to `href` when given.
    value: React.ReactNode;
    href?: string;
    // Smaller lines under the value: phone, email, city.
    extra?: React.ReactNode;
    // Shown in a quieter color, for "Not assigned" and the like.
    empty?: boolean;
};

// A card of labelled facts (Property, Contractor, Tenant…), one per row. Replaces a row of separate cards, so the
// details stay compact on phones and leave room for the work itself. `title` adds a heading row.
export default function DetailList({
    details,
    title,
    className = "",
}: {
    details: Detail[];
    title?: string;
    className?: string;
}): React.ReactElement {
    return (
        <section className={`${cardClass} @container ${className}`} aria-label={title}>
            {title && (
                <h2 className="rounded-t-xl border-b border-line bg-strip px-4 py-3 text-sm font-semibold sm:px-5">
                    {title}
                </h2>
            )}
            {/* Label beside the value when the card is wide enough, above it in a narrow sidebar. */}
            <dl className="divide-y divide-line">
                {details.map((detail) => (
                    <div
                        key={detail.label}
                        className="grid gap-1 px-4 py-3 sm:px-5 @sm:grid-cols-[6.5rem_minmax(0,1fr)] @sm:gap-3"
                    >
                        <dt className="pt-px text-xs font-medium text-subtle">{detail.label}</dt>
                        <dd className="min-w-0 text-sm">
                            <DetailValue detail={detail} />
                        </dd>
                    </div>
                ))}
            </dl>
        </section>
    );
}

// The same facts side by side, as the bottom row of a page's top card on wide screens. Smaller ones show them as a
// DetailList instead.
export function DetailStrip({ details }: { details: Detail[] }): React.ReactElement {
    return (
        <dl className="hidden divide-x divide-line border-t border-line bg-strip lg:grid lg:auto-cols-fr lg:grid-flow-col">
            {details.map((detail) => (
                <div key={detail.label} className="min-w-0 px-6 py-4">
                    <dt className="text-xs font-medium text-subtle">{detail.label}</dt>
                    <dd className="mt-1 text-sm">
                        <DetailValue detail={detail} />
                    </dd>
                </div>
            ))}
        </dl>
    );
}

// A fact's main line (a link when it has a page) and the smaller lines under it.
function DetailValue({ detail }: { detail: Detail }) {
    return (
        <>
            <div
                className={`[overflow-wrap:anywhere] ${detail.empty ? "text-subtle" : "font-medium text-foreground"}`}
            >
                {detail.href ? (
                    // A light underline marks the record link before it's hovered (touch has no hover).
                    <Link
                        href={detail.href}
                        className="underline decoration-line-strong underline-offset-4 hover:text-accent-ink hover:decoration-current"
                    >
                        {detail.value}
                    </Link>
                ) : (
                    detail.value
                )}
            </div>
            {detail.extra && (
                <div className="mt-0.5 space-y-0.5 text-muted [overflow-wrap:anywhere]">{detail.extra}</div>
            )}
        </>
    );
}

// A phone number or email under a detail, as a tap-to-call or tap-to-email link. A long email breaks after the "@"
// rather than in the middle of a word.
export function ContactLine({ href, children }: { href: string; children: React.ReactNode }): React.ReactElement {
    const text =
        typeof children === "string" && children.includes("@") ? (
            <>
                {children.slice(0, children.indexOf("@") + 1)}
                <wbr />
                {children.slice(children.indexOf("@") + 1)}
            </>
        ) : (
            children
        );
    return (
        <a
            href={href}
            className="block w-fit max-w-full underline decoration-line-strong underline-offset-2 [overflow-wrap:break-word] hover:text-foreground hover:decoration-current"
        >
            {text}
        </a>
    );
}
