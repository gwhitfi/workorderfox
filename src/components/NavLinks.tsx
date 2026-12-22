"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BuildingIcon, ClipboardIcon, HomeIcon, PlusIcon, UsersIcon } from "./Icons";

const LINKS = [
    { href: "/", label: "Dashboard", Icon: HomeIcon },
    { href: "/work-orders", label: "Work orders", Icon: ClipboardIcon },
    { href: "/contacts", label: "Contacts", Icon: UsersIcon },
    { href: "/properties", label: "Properties", Icon: BuildingIcon },
];

const FOX_BOT = "/work-orders/new/ai";

// True when `pathname` is the link's page or one under it. The dashboard ("/") only matches itself.
export function isActive(pathname: string, href: string): boolean {
    return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

// The look of a header icon button for the page you're on (Search, Draft with AI, the bell on /inbox).
export const ACTIVE_ICON_CLASS = "bg-surface-hover text-foreground";

// A header icon link (Search, Draft with AI) that shows when you're on its page.
export function NavIconLink({
    href,
    className,
    children,
    ...rest
}: { href: string; className: string; children: React.ReactNode } & Omit<
    React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "href" | "className"
>): React.ReactElement {
    const active = isActive(usePathname(), href);
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={`${className} ${active ? ACTIVE_ICON_CLASS : ""}`}
            {...rest}
        >
            {children}
        </Link>
    );
}

// One row of the sidebar: an icon and a label, with a mark in the fox's orange on the page you're on.
export function SideLink({
    href,
    label,
    title,
    children,
}: {
    href: string;
    label: string;
    title?: string;
    children: React.ReactNode;
}): React.ReactElement {
    const pathname = usePathname();
    // Fox Bot sits under /work-orders but has its own row, so only one of the two is marked.
    const active = isActive(pathname, href) && (href === FOX_BOT || !isActive(pathname, FOX_BOT));
    return (
        <Link
            href={href}
            title={title}
            aria-current={active ? "page" : undefined}
            className={`relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm transition-colors hover:bg-surface-hover hover:text-foreground ${
                active
                    ? "bg-surface font-medium text-foreground before:absolute before:inset-y-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-brand-fox"
                    : "text-muted"
            }`}
        >
            <span className="flex w-5 shrink-0 justify-center">{children}</span>
            {label}
        </Link>
    );
}

export function SideLinks(): React.ReactElement {
    return (
        <nav aria-label="Main" className="px-3">
            <ul className="flex flex-col gap-1">
                {LINKS.map(({ href, label, Icon }) => (
                    <li key={href}>
                        <SideLink href={href} label={label}>
                            <Icon size={18} />
                        </SideLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

// Phones and tablets: the main pages as tabs along the bottom, with New work order in the middle.
export function BottomTabs(): React.ReactElement {
    const pathname = usePathname();
    const tabs = [...LINKS.slice(0, 2), null, ...LINKS.slice(2)];
    return (
        <nav
            aria-label="Main"
            className="tone-ink fixed inset-x-0 bottom-0 z-30 border-t border-line bg-background pb-[env(safe-area-inset-bottom)] lg:hidden print:hidden"
        >
            <ul className="mx-auto grid max-w-xl grid-cols-5">
                {tabs.map((tab) => {
                    if (!tab) {
                        return (
                            <li key="new" className="flex items-center justify-center">
                                <Link
                                    href="/work-orders/new"
                                    aria-label="New work order"
                                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-on-accent hover:bg-accent-hover"
                                >
                                    <PlusIcon size={20} />
                                </Link>
                            </li>
                        );
                    }
                    const active = isActive(pathname, tab.href);
                    return (
                        <li key={tab.href}>
                            <Link
                                href={tab.href}
                                aria-current={active ? "page" : undefined}
                                className={`relative flex h-16 flex-col items-center justify-center gap-1 text-[0.6875rem] ${
                                    active
                                        ? "font-medium text-foreground before:absolute before:inset-x-5 before:top-0 before:h-0.5 before:rounded-full before:bg-brand-fox"
                                        : "text-muted hover:text-foreground"
                                }`}
                            >
                                <tab.Icon size={20} />
                                {tab.label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}
