import Logo from "@/components/Logo";
import { FoxDispatch } from "@/components/FoxMarks";
import { PriorityBadge, StatusBadge } from "@/components/StatusBadge";
import {
    BellIcon,
    BuildingIcon,
    CheckIcon,
    ClipboardIcon,
    HomeIcon,
    MoreIcon,
    PlusIcon,
    SearchIcon,
    UsersIcon,
} from "@/components/Icons";
import { buttonClass, cardClass, cardTitleClass } from "@/lib/ui";
import { OFFICE, type StoryArea, type StoryJob } from "./story";

// The app's screens as pictures, for the home page. They use the app's own classes and copy its layouts (Nav, the work
// order page, SpaceCard, the contractor's page) at real size, but hold no links or fields: they're decorative, so
// whatever wraps them is aria-hidden. When one of those screens changes, change it here too.

const NAV = [
    { label: "Dashboard", Icon: HomeIcon },
    { label: "Work orders", Icon: ClipboardIcon },
    { label: "Contacts", Icon: UsersIcon },
    { label: "Properties", Icon: BuildingIcon },
] as const;

export type NavLabel = (typeof NAV)[number]["label"];

// A browser window with the app in it: the black sidebar and search bar when it's wide, the black top bar when not.
export function AppWindow({
    path,
    active,
    children,
}: {
    path: string;
    active: NavLabel;
    children: React.ReactNode;
}): React.ReactElement {
    return (
        <div className="tone-page overflow-hidden rounded-2xl border border-line-strong/60 bg-background text-foreground shadow-2xl shadow-black/20">
            <div className="flex items-center gap-1.5 border-b border-line bg-strip px-4 py-2.5">
                {[0, 1, 2].map((dot) => (
                    <span key={dot} className="h-2.5 w-2.5 rounded-full bg-line-strong/70" />
                ))}
                <span className="mx-auto max-w-[70%] truncate rounded-md border border-line bg-surface px-4 py-1 text-xs text-muted sm:px-10">
                    www.workorderfox.com<span className="max-sm:hidden">{path}</span>
                </span>
                <span className="w-9" />
            </div>
            <div className="lg:grid lg:grid-cols-[13.5rem_minmax(0,1fr)]">
                <div className="tone-ink hidden flex-col border-r border-line bg-background lg:flex">
                    <Logo className="mt-4 ml-4 h-8 w-auto self-start text-foreground" />
                    <span className={buttonClass({ variant: "primary", className: "mx-3 mt-5 mb-5" })}>
                        <PlusIcon />
                        New work order
                    </span>
                    <ul className="flex flex-col gap-1 px-3">
                        {NAV.map(({ label, Icon }) => (
                            <li
                                key={label}
                                className={`relative flex h-10 items-center gap-3 rounded-lg px-3 text-sm ${
                                    label === active
                                        ? "bg-surface font-medium text-foreground before:absolute before:inset-y-2 before:-left-3 before:w-1 before:rounded-r-full before:bg-brand-fox"
                                        : "text-muted"
                                }`}
                            >
                                <Icon size={18} />
                                {label}
                            </li>
                        ))}
                    </ul>
                    <div className="mx-3 mt-4 flex h-14 items-center gap-3 border-t border-line px-2 pt-4 text-sm text-muted">
                        <FoxDispatch className="h-7 w-7" />
                        Fox Bot
                    </div>
                </div>
                <div className="min-w-0">
                    <div className="tone-ink lg:tone-page flex h-14 items-center gap-4 border-b border-line bg-background px-4 lg:bg-surface lg:px-6">
                        <Logo className="mr-auto h-7 w-auto text-foreground lg:hidden" />
                        <span className="mr-auto hidden h-9 w-full max-w-sm items-center gap-2 rounded-lg border border-line bg-background px-3 text-sm text-muted lg:flex">
                            <SearchIcon size={15} />
                            Search work orders, contacts and properties
                        </span>
                        <BellIcon size={18} className="shrink-0 text-muted" />
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line-strong text-xs font-semibold text-foreground">
                            O
                        </span>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle: string }): React.ReactElement {
    return (
        <div className="mb-5">
            <p className="text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{title}</p>
            <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
        </div>
    );
}

// A form row as the create pages lay it out: the group's title beside its fields.
export function FormRow({ title, children }: { title: string; children: React.ReactNode }): React.ReactElement {
    return (
        <div className="grid gap-x-10 gap-y-3 border-t border-line pt-5 first:border-t-0 first:pt-0 md:grid-cols-[10rem_minmax(0,1fr)]">
            <p className="text-base font-semibold">{title}</p>
            <div className="flex min-w-0 flex-col gap-3">{children}</div>
        </div>
    );
}

export function FilledField({
    label,
    value,
    hint,
    className = "",
}: {
    label: string;
    value: string;
    hint?: string;
    className?: string;
}): React.ReactElement {
    return (
        <div className={`min-w-0 ${className}`}>
            <p className="mb-1 text-sm font-medium text-secondary">{label}</p>
            <p className="truncate rounded-md border border-line-strong bg-surface px-3 py-2 text-sm">{value}</p>
            {hint && <p className="mt-1 text-[0.8125rem] text-muted">{hint}</p>}
        </div>
    );
}

export function ProgressBar({
    done,
    total,
    label = "done",
}: {
    done: number;
    total: number;
    label?: string;
}): React.ReactElement {
    return (
        <div className="flex items-center gap-3">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                <div className="h-full rounded-full bg-success" style={{ width: `${(done / total) * 100}%` }} />
            </div>
            <span className="shrink-0 text-sm tabular-nums text-muted">
                {done} of {total} {label}
            </span>
        </div>
    );
}

export type Fact = { label: string; value: React.ReactNode; lines?: string[] };

// The top of the work order page: number, status, due date, title, `children` (the steps or the progress bar) and the
// facts across the bottom.
export function JobHeader({
    job,
    due,
    where,
    facts,
    children,
}: {
    job: StoryJob;
    due?: React.ReactNode;
    where?: React.ReactNode;
    facts?: Fact[];
    children?: React.ReactNode;
}): React.ReactElement {
    return (
        <div className={`${cardClass} overflow-hidden`}>
            <div className="px-4 pt-4 pb-4 sm:px-5 sm:pt-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-muted">
                    <span className="font-medium tabular-nums">#{job.number}</span>
                    <StatusBadge status={job.status} />
                    <span className="whitespace-nowrap text-subtle">{due ?? `Due ${job.due}`}</span>
                </div>
                <p className="mt-1.5 text-xl leading-tight font-semibold tracking-tight sm:text-2xl">{job.title}</p>
                {where && <p className="mt-1.5 text-sm font-medium text-secondary">{where}</p>}
                {children && <div className="mt-4">{children}</div>}
            </div>
            {facts && (
                <dl className="hidden grid-cols-3 divide-x divide-line border-t border-line bg-strip md:grid">
                    {facts.map((fact) => (
                        <div key={fact.label} className="min-w-0 px-5 py-3">
                            <dt className="text-xs font-medium text-subtle">{fact.label}</dt>
                            <dd className="mt-0.5 text-sm">
                                <span className="font-medium">{fact.value}</span>
                                {fact.lines?.map((line) => (
                                    <span key={line} className="block truncate text-muted">
                                        {line}
                                    </span>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            )}
        </div>
    );
}

// One area on the office's work order page. `split` puts its name in a column on the left, as the page does with room.
export function AreaCard({
    area,
    building = false,
    split = false,
    addItem = false,
    renderText = (text) => text,
}: {
    area: StoryArea;
    building?: boolean;
    split?: boolean;
    addItem?: boolean;
    renderText?: (text: string) => React.ReactNode;
}): React.ReactElement {
    const done = area.items.filter((item) => item.done).length;
    return (
        <div className={`${cardClass} overflow-hidden ${split ? "md:grid md:grid-cols-[11rem_minmax(0,1fr)]" : ""}`}>
            <div
                className={`flex items-center gap-2 border-b border-line bg-strip px-4 py-2.5 ${split ? "md:items-start md:border-r md:border-b-0" : ""}`}
            >
                <p
                    className={`flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2 text-base font-semibold ${split ? "md:flex-col" : ""}`}
                >
                    {area.name}
                    <span className="text-[0.8125rem] font-normal text-muted">
                        {building
                            ? `${area.items.length} ${area.items.length === 1 ? "item" : "items"}`
                            : `${done} of ${area.items.length} done`}
                    </span>
                </p>
                <MoreIcon size={16} className="shrink-0 text-muted" />
            </div>
            <div className="min-w-0">
                <ul className="divide-y divide-line px-4">
                    {area.items.map((item) => (
                        <li key={item.text} className="flex items-start gap-2.5 py-2.5 text-sm">
                            {!building && (
                                <span
                                    className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${item.done ? "bg-success/15 text-success" : ""}`}
                                >
                                    {item.done ? (
                                        <CheckIcon size={10} strokeWidth={3} />
                                    ) : (
                                        <span className="h-0.5 w-2 rounded-full bg-line-strong" />
                                    )}
                                </span>
                            )}
                            <span className={`min-w-0 flex-1 ${item.done ? "text-muted" : ""}`}>
                                {renderText(item.text)}
                                {item.priority && !item.done && (
                                    <span className="mt-1 flex">
                                        <PriorityBadge priority={item.priority} />
                                    </span>
                                )}
                            </span>
                            <MoreIcon size={16} className="shrink-0 text-muted" />
                        </li>
                    ))}
                </ul>
                {addItem && (
                    <p className="flex items-center gap-2 border-t border-line px-4 py-2.5 text-sm font-medium">
                        <PlusIcon />
                        Add item
                    </p>
                )}
            </div>
        </div>
    );
}

// The black "Next step" card. `actions` are the buttons, the first one solid when `primary`.
export function NextStep({
    children,
    actions,
    primary = true,
}: {
    children: React.ReactNode;
    actions: { label: string; icon?: React.ReactNode }[];
    primary?: boolean;
}): React.ReactElement {
    return (
        <div className="tone-focus h-fit rounded-xl border border-line bg-background p-4 shadow-lg shadow-black/10 sm:p-5">
            <p className={cardTitleClass}>Next step</p>
            <p className="mt-1.5 text-sm leading-relaxed text-secondary">{children}</p>
            <div className="mt-4 flex flex-col gap-2">
                {actions.map((action, i) => (
                    <span
                        key={action.label}
                        className={buttonClass({ variant: primary && i === 0 ? "primary" : "secondary", full: true })}
                    >
                        {action.icon}
                        {action.label}
                    </span>
                ))}
            </div>
        </div>
    );
}

// The contractor's page for a job, sized for the phone in PhoneFrame (whose bars it leaves room for).
export function ContractorScreen({ job, area }: { job: StoryJob; area: StoryArea }): React.ReactElement {
    const done = area.items.filter((item) => item.done).length;
    return (
        <div className="text-foreground">
            <div className="tone-ink bg-background px-4 pt-13 pb-4">
                <p className="truncate text-[11px] text-muted">{OFFICE}</p>
                <div className="mt-2 flex items-center gap-2 text-[11px] text-muted">
                    <span className="tabular-nums">#{job.number}</span>
                    <StatusBadge status={job.status} className="px-1.5! text-[11px]!" />
                </div>
                <p className="mt-1.5 text-lg leading-tight font-semibold tracking-tight">{job.title}</p>
                <div className="mt-3 flex items-center gap-2.5">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                        <div
                            className="h-full rounded-full bg-success"
                            style={{ width: `${(done / area.items.length) * 100}%` }}
                        />
                    </div>
                    <span className="text-[11px] tabular-nums text-muted">
                        {done} of {area.items.length} done
                    </span>
                </div>
            </div>
            <div className="px-3 pt-3">
                <div className={`${cardClass} overflow-hidden`}>
                    <p className="flex items-baseline justify-between border-b border-line bg-strip px-3 py-2 text-[13px] font-semibold">
                        {area.name}
                        <span className="text-[11px] font-normal text-subtle">
                            {done} of {area.items.length} done
                        </span>
                    </p>
                    <ul className="divide-y divide-line">
                        {area.items.map((item) => (
                            <li key={item.text} className="flex items-start gap-2.5 px-3 py-2.5">
                                <span
                                    className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border-2 ${
                                        item.done
                                            ? "border-success bg-success text-background"
                                            : "border-line-strong bg-surface"
                                    }`}
                                >
                                    {item.done && <CheckIcon size={11} strokeWidth={3.5} />}
                                </span>
                                <span className={`text-[12.5px] leading-[1.4] ${item.done ? "text-muted" : ""}`}>
                                    {item.text}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className={`${cardClass} mt-3 p-3`}>
                    <p className="text-[13px] font-semibold">Finish up</p>
                    <span className="mt-2 block rounded-md bg-accent py-2.5 text-center text-xs font-semibold text-on-accent">
                        Mark as completed
                    </span>
                </div>
            </div>
        </div>
    );
}
