// Shared class names for the UI building blocks, so buttons, cards and badges look the same on every page.
// Safe to import from server and client components.

export type ButtonVariant =
    | "primary"
    | "secondary"
    | "soft"
    | "ghost"
    | "accent-ghost"
    | "danger"
    | "danger-outline"
    | "danger-ghost";
export type ButtonSize = "sm" | "md" | "lg";

const BUTTON_BASE =
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors " +
    "hover:cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:cursor-not-allowed aria-disabled:opacity-50 " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink";

// A disabled primary or secondary button turns grey rather than dimming the accent, so it never looks like a pressable
// one.
const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
    primary:
        "bg-accent text-on-accent hover:bg-accent-hover disabled:bg-surface-hover disabled:text-subtle disabled:opacity-100",
    secondary:
        "border border-line-strong bg-surface text-foreground hover:border-line-hover hover:bg-surface-hover " +
        "disabled:border-line disabled:bg-surface-hover disabled:text-subtle disabled:opacity-100",
    // The secondary button without an outline, for the landing page: a tint of the text color, so it works on any tone.
    soft: "bg-foreground/12 text-foreground hover:bg-foreground/20",
    ghost: "text-muted hover:bg-surface-hover hover:text-foreground",
    "accent-ghost": "text-accent-ink hover:bg-surface-hover hover:text-accent-ink-hover",
    danger: "bg-danger-strong text-white hover:bg-danger-strong-hover",
    "danger-outline": "border border-danger/60 bg-surface text-danger hover:border-danger hover:bg-danger/10",
    "danger-ghost": "text-danger hover:bg-danger/10",
};

// Heights: 32px, 40px and 44px. Small buttons get a 40px touch target on phones.
const BUTTON_SIZES: Record<ButtonSize, string> = {
    sm: "h-10 px-3 text-sm sm:h-8",
    md: "h-10 px-4 text-sm",
    lg: "h-11 px-5 text-base",
};

export function buttonClass({
    variant = "secondary",
    size = "md",
    full = false,
    className = "",
}: { variant?: ButtonVariant; size?: ButtonSize; full?: boolean; className?: string } = {}): string {
    return `${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${full ? "w-full" : ""} ${className}`.trim();
}

// A square button holding only an icon (header, card toolbars). Always give it an aria-label.
export function iconButtonClass({ size = "md", className = "" }: { size?: "sm" | "md"; className?: string } = {}): string {
    // Small ones are 32px with a mouse and 40px on touch screens.
    const box = size === "sm" ? "h-10 w-10 pointer-fine:h-8 pointer-fine:w-8" : "h-10 w-10";
    return (
        `inline-flex ${box} shrink-0 items-center justify-center rounded-md text-muted transition-colors ` +
        "hover:cursor-pointer hover:bg-surface-hover hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40 " +
        `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ink ${className}`
    ).trim();
}

// A text link inside running text or under a heading.
export const textLinkClass =
    "font-medium text-accent-ink underline decoration-accent-ink/40 underline-offset-4 hover:text-accent-ink-hover " +
    "hover:decoration-current hover:cursor-pointer";

// Cards: a bordered surface. `cardPadding` is the usual inside spacing.
export const cardClass = "rounded-xl border border-line bg-surface shadow-[0_1px_2px_rgb(0_0_0/0.05)]";
export const cardPadding = "p-4 sm:p-5";

// A card's own title ("Next step", "Notes for the contractor"), in sentence case. Small all-caps labels are kept for
// table headers and DetailList keys, where they mark a column or a fact rather than a section.
export const cardTitleClass = "text-sm font-semibold text-foreground";

// A section heading inside a page.
export const sectionTitleClass = "text-lg font-semibold text-foreground";

// Pill badges. Pass the color classes from STATUS_COLORS or PRIORITY_STYLES.
export const badgeClass =
    "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-2 py-0.5 text-[0.8125rem] font-medium leading-4";

// The smallest text that still carries information people act on (hints, dates, secondary lines): 13px.
export const smallTextClass = "text-[0.8125rem] leading-5";

// Message boxes, one per meaning. Info is neutral; success, warning and danger use their color.
export const noticeClass = {
    info: "rounded-lg border border-line-strong/60 bg-surface px-4 py-3 text-sm text-secondary",
    success: "rounded-lg border border-success/40 bg-success/10 px-4 py-3 text-sm text-foreground",
    warning: "rounded-lg border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground",
    danger: "rounded-lg border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-danger",
} as const;

// A heading's id from its text, for "On this page" links: "4. Your content" → "your-content".
export function headingId(text: string): string {
    return text
        .toLowerCase()
        .replace(/^\d+\.\s*/, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

// Page containers. Every signed-in page shares one width so the content lines up with the header. The extra space at
// the bottom on phones keeps the last content clear of the tab bar.
export const pageClass = "mx-auto w-full max-w-[80rem] px-4 pt-6 pb-28 sm:px-6 sm:pt-8 lg:px-8 lg:pb-16";
// The form inside a task page. It fills the page's column, which is already narrow enough to read.
export const readingClass = "w-full";
// Focused one-task pages (create and edit forms): a single centered column, with each group of fields beside its
// title when there's room (Field.tsx).
export const taskPageClass = "mx-auto w-full max-w-4xl px-4 pt-6 pb-28 sm:px-6 sm:pt-8 lg:pb-16";
