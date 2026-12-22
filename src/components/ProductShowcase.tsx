import { AlertIcon, ArrowDownIcon, BellIcon, CheckIcon, ClipboardIcon, HomeIcon, SparklesIcon } from "./Icons";
import { FoxDispatch } from "./FoxMarks";
import { StatusBadge } from "./StatusBadge";
import { AreaCard, JobHeader, NextStep, ProgressBar, ScreenTitle } from "./landing/AppScreens";
import {
    CONTRACTOR,
    EXHAUST,
    FOX_BOT_JOB,
    GROUNDS,
    HEATER,
    OFFICE,
    REPAINT,
    REPAINT_AREAS,
    ROACHES,
    type StoryJob,
} from "./landing/story";
import { buttonClass, cardClass } from "@/lib/ui";

// Each feature has a picture drawn with the app's own styles (src/components/landing) so it stays sharp and follows the
// theme. The jobs in them are the same ones as in the hero and the four steps.

type Row = {
    // The feature's name with its mark, in the feature's color.
    label: React.ReactElement;
    title: string;
    body: string;
    points: string[];
    picture: React.ReactElement;
    caption: string;
};

function Label({ name, Icon, tint }: { name: string; Icon: typeof HomeIcon; tint: string }) {
    return (
        <span className={`flex items-center gap-3 text-base font-semibold ${tint}`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-current/12">
                <Icon size={18} />
            </span>
            {name}
        </span>
    );
}

const [DASHBOARD, WORK_ORDERS, UPDATES, FOX_BOT]: Row[] = [
    {
        label: <Label name="Dashboard" Icon={HomeIcon} tint="text-status-sent" />,
        title: "See what needs your attention",
        body: "Open the app and see which work orders are still open, what's finished and waiting for your review, and what's past due.",
        points: [
            "Easily see overdue work flagged in red",
            "Search by job, contact, and property",
            "Your properties, units and tenants on file",
        ],
        picture: <DashboardPicture />,
        caption:
            "The dashboard: counts of drafts, active, to-review and overdue work orders, and a list of the ones that need attention.",
    },
    {
        label: <Label name="Work orders" Icon={ClipboardIcon} tint="text-status-completed" />,
        title: "See the whole job on one page",
        body: "List the work by area, with a priority and photos for each item. The page shows you what to do next.",
        points: [
            "A link for the contractor, no app or account needed",
            "Print or save as PDF for contractors who need it",
            "Optional: Email the tenant when it's sent",
        ],
        picture: <WorkOrderPicture />,
        caption: "Work order showing room-by-room tasks, progress, and what to do next.",
    },
    {
        label: <Label name="Updates" Icon={BellIcon} tint="text-status-closed" />,
        title: "Receive notifications on changes",
        body: "Get notifications when something happens on a work order, such as a contractor opening the link or marking the job as completed.",
        points: ["Choose which updates you are sent"],
        picture: <UpdatesPicture />,
        caption: "Notifications: a contractor checked off items and finished a job.",
    },
    {
        label: (
            <span className="flex items-center gap-3 text-xl font-semibold text-brand-fox sm:text-2xl">
                <FoxDispatch className="h-16 w-16 sm:h-20 sm:w-20" />
                Fox Bot (AI)
            </span>
        ),
        title: "Fox Bot drafts work orders for you",
        body: "Type or use voice mode on your phone to tell Fox Bot about your job in plain English, and let it handle creating the work order for you.",
        points: ["You review it before anything is created", "Optional: you choose whether to turn it on"],
        picture: <FoxBotPicture />,
        caption: "Fox Bot: a typed description of a job, and the draft work order each part of it turns into.",
    },
];

// The features as panels: the dashboard across the full width, work orders beside updates, then Fox Bot in black.
export default function ProductShowcase(): React.ReactElement {
    return (
        <section
            aria-labelledby="features-title"
            className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
        >
            <h2
                id="features-title"
                className="text-[2.5rem] leading-none font-semibold tracking-tight sm:text-5xl lg:text-6xl"
            >
                Features
            </h2>
            <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:mt-14 lg:grid-cols-12">
                <article className="overflow-hidden rounded-2xl bg-surface lg:col-span-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
                    <FeatureText row={DASHBOARD} />
                    <FeaturePicture row={DASHBOARD} className="rounded-tl-xl lg:mt-10 lg:h-[31.5rem]" />
                </article>
                <article className="flex flex-col overflow-hidden rounded-2xl bg-surface lg:col-span-7">
                    <FeatureText row={WORK_ORDERS} />
                    <FeaturePicture row={WORK_ORDERS} className="mt-auto rounded-tl-xl" />
                </article>
                <article className="flex flex-col overflow-hidden rounded-2xl bg-surface lg:col-span-5">
                    <FeatureText row={UPDATES} />
                    <FeaturePicture row={UPDATES} className="mt-auto rounded-tl-xl" />
                </article>
                <article className="tone-focus overflow-hidden rounded-2xl bg-surface lg:col-span-12 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center">
                    <FeatureText row={FOX_BOT} />
                    <FeaturePicture row={FOX_BOT} className="rounded-tl-xl lg:my-10 lg:rounded-l-xl" />
                </article>
            </div>
        </section>
    );
}

function FeatureText({ row }: { row: Row }) {
    return (
        <div className="p-6 sm:p-8 lg:p-10">
            <h3>{row.label}</h3>
            <p className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-balance sm:text-[1.75rem]">
                {row.title}
            </p>
            <p className="mt-3 max-w-prose leading-relaxed text-pretty text-muted">{row.body}</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm text-secondary">
                {row.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                        <CheckIcon size={15} className="mt-0.5 shrink-0 text-foreground" />
                        {point}
                    </li>
                ))}
            </ul>
        </div>
    );
}

// The picture runs off the panel's right (and, stacked, bottom) edge, so it reads as part of a bigger screen.
function FeaturePicture({ row, className }: { row: Row; className: string }) {
    return (
        <figure
            className={`tone-page ml-6 min-w-0 cursor-default overflow-hidden bg-background shadow-2xl shadow-black/15 select-none sm:ml-8 lg:ml-10 ${className}`}
        >
            <div aria-hidden className="p-4 sm:p-6">
                {row.picture}
            </div>
            <figcaption className="sr-only">{row.caption}</figcaption>
        </figure>
    );
}

function DashboardPicture() {
    const tiles = [
        { label: "Drafts", hint: "Not sent yet", value: 4, dot: "bg-status-draft" },
        { label: "Active", hint: "Sent or in progress", value: 9, dot: "bg-status-sent" },
        { label: "To review", hint: "Ready to close", value: 1, dot: "bg-status-completed" },
        { label: "Overdue", hint: "Past the due date", value: 2, dot: "bg-danger", alert: true },
    ];
    return (
        <div>
            <ScreenTitle title="Dashboard" subtitle={OFFICE} />
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
                {tiles.map((tile) => (
                    <div key={tile.label} className={`p-3.5 ${tile.alert ? "tone-focus bg-background" : "bg-surface"}`}>
                        <p className="flex items-center gap-1.5 text-[0.8125rem] font-medium text-secondary">
                            <span className={`h-2 w-2 rounded-full ${tile.dot}`} />
                            {tile.label}
                        </p>
                        <p className={`mt-1.5 text-3xl font-semibold tabular-nums ${tile.alert ? "text-danger" : ""}`}>
                            {tile.value}
                        </p>
                        <p className="mt-0.5 text-xs text-muted">{tile.hint}</p>
                    </div>
                ))}
            </div>
            <p className="mt-6 text-lg font-semibold">Needs attention</p>
            <JobGroup title="To review" dot="bg-status-completed" jobs={[{ ...HEATER, status: "COMPLETED" }]} />
            <JobGroup title="Overdue" dot="bg-danger" jobs={[EXHAUST, ROACHES]} />
        </div>
    );
}

// A dashboard group in its stacked form, as the app shows it in a narrow column.
function JobGroup({ title, dot, jobs }: { title: string; dot: string; jobs: StoryJob[] }) {
    return (
        <>
            <p className="mt-3 mb-2 flex items-center gap-2 text-sm font-semibold">
                <span className={`h-2 w-2 rounded-full ${dot}`} />
                {title}
                <span className="font-normal text-muted">{jobs.length}</span>
            </p>
            <div className={`${cardClass} divide-y divide-line overflow-hidden`}>
                {jobs.map((job) => (
                    <div key={job.number} className="px-4 py-2.5">
                        <p className="text-sm font-medium">{job.title}</p>
                        <p className="text-sm text-muted">
                            {job.place} · {job.contractor}
                        </p>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] text-subtle">
                            <StatusBadge status={job.status} />
                            <span className="tabular-nums">#{job.number}</span>
                            <span className={`ml-auto ${job.late ? "font-medium text-danger" : "text-muted"}`}>
                                {job.late ?? `Due ${job.due}`}
                            </span>
                        </p>
                    </div>
                ))}
            </div>
        </>
    );
}

function WorkOrderPicture() {
    return (
        <div>
            <JobHeader job={REPAINT} where={`${REPAINT.property} · ${REPAINT.contractor}`}>
                <ProgressBar done={3} total={5} />
            </JobHeader>
            <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,1fr)_13rem]">
                <div className="flex flex-col gap-4 max-sm:order-last">
                    {REPAINT_AREAS.map((area) => (
                        <AreaCard key={area.name} area={area} />
                    ))}
                </div>
                <NextStep primary={false} actions={[{ label: "Mark as completed" }]}>
                    <strong className="font-medium text-foreground">{REPAINT.contractor}</strong> is working on it: 3 of
                    5 items done.
                </NextStep>
            </div>
        </div>
    );
}

function UpdatesPicture() {
    const updates = [
        {
            job: HEATER,
            text: `${HEATER.contractor} marked the work complete`,
            time: "2m ago",
            status: "COMPLETED",
            unread: true,
        },
        {
            job: REPAINT,
            text: `${REPAINT.contractor} checked off “Paint walls, two coats”`,
            time: "1h ago",
            status: "IN_PROGRESS",
            unread: true,
        },
        {
            job: GROUNDS,
            text: `${GROUNDS.contractor} opened the work order`,
            time: "3h ago",
            status: "SENT",
            tag: "Opened",
        },
        { job: ROACHES, text: "Was due Nov 13, 2026", time: "Nov 13" },
    ];
    return (
        <div className={`${cardClass} divide-y divide-line overflow-hidden`}>
            <p className="px-4 py-3 text-sm font-semibold">Notifications</p>
            {updates.map(({ job, text, time, status, tag, unread }) => (
                <div key={job.number} className={`px-4 py-3.5 ${unread ? "bg-accent/[0.04]" : ""}`}>
                    <p className="flex items-baseline gap-3 text-sm">
                        <span className="min-w-0 flex-1 font-medium">
                            {unread && <span className="mr-2 inline-block h-2 w-2 rounded-full bg-accent" />}
                            {job.title}
                        </span>
                        <span className="text-[0.8125rem] text-muted">{time}</span>
                    </p>
                    <p className="mt-0.5 text-sm text-muted">{text}</p>
                    <p className="mt-1.5 flex items-center gap-2 text-[0.8125rem] text-subtle">
                        {status ? (
                            <StatusBadge status={status} label={tag} />
                        ) : (
                            <span className="inline-flex items-center gap-1 font-medium text-danger">
                                <AlertIcon size={13} />
                                Overdue
                            </span>
                        )}
                        <span className="tabular-nums">#{job.number}</span>
                    </p>
                </div>
            ))}
        </div>
    );
}

// The words in the description and the part of the work order each becomes carry the same mark.
const MARKS = {
    place: "bg-status-sent/20 decoration-status-sent",
    who: "bg-status-closed/25 decoration-status-closed",
    when: "bg-status-in-progress/20 decoration-status-in-progress",
    work: "bg-status-completed/20 decoration-status-completed",
};

function Mark({ kind, children }: { kind: keyof typeof MARKS; children: React.ReactNode }) {
    return (
        <span
            className={`rounded-sm box-decoration-clone px-1 py-0.5 text-foreground underline decoration-2 underline-offset-4 ${MARKS[kind]}`}
        >
            {children}
        </span>
    );
}

function FoxBotPicture() {
    const areas = [
        {
            name: "Kitchen",
            items: [{ text: "Fix the leak under the sink cabinet" }, { text: "Clear the jammed disposal" }],
        },
        { name: "Bathroom", items: [{ text: "Recaulk the tub" }] },
    ];
    return (
        <div>
            <div className={`${cardClass} p-4 sm:p-5`}>
                <p className="text-sm font-medium text-secondary">Describe the work</p>
                <p className="mt-2 rounded-md border border-line-strong bg-surface px-3 py-2.5 text-sm leading-[1.9]">
                    <Mark kind="place">Pelham Court unit 4</Mark>. The <Mark kind="work">kitchen sink is leaking</Mark>{" "}
                    under the cabinet, the <Mark kind="work">disposal is jammed</Mark> and the{" "}
                    <Mark kind="work">tub needs recaulking</Mark>. Give it to <Mark kind="who">Marcus Hill</Mark>, done
                    by <Mark kind="when">Friday</Mark>.
                </p>
                <div className="mt-3 flex justify-end">
                    <span className={buttonClass({ variant: "primary" })}>
                        <SparklesIcon size={16} />
                        Draft the work order
                    </span>
                </div>
            </div>

            {/* The fox carries one into the other. */}
            <p className="relative z-10 mx-auto -my-3 flex w-fit items-center gap-2 rounded-full bg-surface-hover py-1.5 pr-4 pl-2 text-sm font-semibold shadow-lg shadow-black/15">
                <FoxDispatch className="h-9 w-9" />
                Fox Bot writes it up
                <ArrowDownIcon size={15} strokeWidth={2.5} className="text-brand-fox" />
            </p>

            <JobHeader
                job={FOX_BOT_JOB}
                due={<Mark kind="when">Due {FOX_BOT_JOB.due}</Mark>}
                where={
                    <>
                        <Mark kind="place">{FOX_BOT_JOB.property}</Mark> · <Mark kind="who">{CONTRACTOR.name}</Mark>
                    </>
                }
            />
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {areas.map((area) => (
                    <AreaCard
                        key={area.name}
                        area={area}
                        building
                        renderText={(text) => <Mark kind="work">{text}</Mark>}
                    />
                ))}
            </div>
        </div>
    );
}
