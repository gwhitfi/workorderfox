import Link from "next/link";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import { BottomTabs, NavIconLink, SideLink, SideLinks } from "./NavLinks";
import NotificationBell from "./NotificationBell";
import { PlusIcon, SearchIcon } from "./Icons";
import { FoxDispatch } from "./FoxMarks";
import { INFO_LINKS } from "@/lib/defaults";
import { buttonClass, iconButtonClass } from "@/lib/ui";

const AI_LINK = { href: "/work-orders/new/ai", label: "Fox Bot", title: "Fox Bot: draft a work order with AI" };

// The signed-in navigation. Wide screens: a black sidebar (New work order, the main pages, Fox Bot) and a bar across
// the content with search, notifications and the account. Phones and tablets: a black bar at the top and the main
// pages as tabs at the bottom, within reach of a thumb. The page makes room for the sidebar in globals.css, which
// looks for `data-app-sidebar`.
// `showAi` is true only once the user has turned Fox Bot on (it starts off).
export default function Nav({ showAi, unreadCount }: { showAi: boolean; unreadCount: number }): React.ReactElement {
    return (
        <>
            <aside
                data-app-sidebar
                className="tone-ink fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-background lg:flex print:hidden"
            >
                <Link
                    href="/"
                    aria-label="Work Order Fox dashboard"
                    className="mx-3 mt-3 flex h-14 items-center rounded-lg px-2 text-foreground"
                >
                    <Logo className="h-9 w-auto" />
                </Link>
                <div className="px-3 pt-4 pb-5">
                    <Link href="/work-orders/new" className={buttonClass({ variant: "primary", full: true })}>
                        <PlusIcon />
                        New work order
                    </Link>
                </div>
                <SideLinks />
                {showAi && (
                    <div className="mx-3 mt-4 border-t border-line pt-4">
                        <SideLink href={AI_LINK.href} label={AI_LINK.label} title={AI_LINK.title}>
                            <FoxDispatch className="-ml-1 h-7 w-7" />
                        </SideLink>
                    </div>
                )}
                <p className="mt-auto flex gap-4 px-6 py-5 text-xs text-subtle">
                    {INFO_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-foreground hover:underline">
                            {link.label}
                        </Link>
                    ))}
                </p>
            </aside>

            <header className="tone-ink lg:tone-page sticky top-0 z-30 border-b border-line bg-background lg:bg-surface print:hidden">
                <div className="mx-auto flex h-16 max-w-[80rem] items-center gap-1 px-4 sm:px-6 lg:px-8">
                    <Link href="/" aria-label="Work Order Fox dashboard" className="mr-auto shrink-0 rounded lg:hidden">
                        <Logo className="h-8 w-auto sm:h-9" />
                    </Link>
                    <form action="/search" role="search" className="relative mr-auto hidden w-full max-w-md lg:block">
                        <label htmlFor="global-search" className="sr-only">
                            Search everything
                        </label>
                        <SearchIcon
                            size={16}
                            className="pointer-events-none absolute inset-y-0 left-3 my-auto text-subtle"
                        />
                        <input
                            id="global-search"
                            type="search"
                            name="q"
                            autoComplete="off"
                            maxLength={100}
                            placeholder="Search work orders, contacts and properties"
                            className="h-10 w-full rounded-lg border border-line bg-background pr-3 pl-9 text-sm text-foreground placeholder:text-muted hover:border-line-strong focus:border-accent-ink focus:bg-surface focus:ring-2 focus:ring-accent-ink focus:outline-none"
                        />
                    </form>
                    <NavIconLink
                        href="/search"
                        aria-label="Search"
                        title="Search"
                        className={iconButtonClass({ className: "lg:hidden" })}
                    >
                        <SearchIcon size={18} />
                    </NavIconLink>
                    {showAi && (
                        <NavIconLink
                            href={AI_LINK.href}
                            title={AI_LINK.title}
                            aria-label={AI_LINK.title}
                            className={iconButtonClass({ className: "lg:hidden" })}
                        >
                            <FoxDispatch className="h-7 w-7" />
                        </NavIconLink>
                    )}
                    <NotificationBell unreadCount={unreadCount} />
                    <NavMenu infoLinks={INFO_LINKS} />
                </div>
            </header>

            <BottomTabs />
        </>
    );
}
