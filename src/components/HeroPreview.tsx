import { CheckIcon } from "./Icons";
import { StatusBadge } from "./StatusBadge";
import { ContractorScreen, ProgressBar } from "./landing/AppScreens";
import PhoneFrame from "./landing/PhoneFrame";
import { GROUNDS, HEATER, LEAK, LISTING, REPAINT, heaterArea } from "./landing/story";

const AREA = heaterArea(3);

// The landing page's product picture: one job on both screens, the office's window and the contractor's phone. Drawn
// with the app's own styles so it follows the theme. Decorative; the text above it says what it shows. Phones show the
// phone alone.
export default function HeroPreview(): React.ReactElement {
    return (
        <div
            role="img"
            aria-label="The same work order on two screens: the office's list and progress, and the contractor's phone with three of five items checked off"
            className="tone-page relative cursor-default select-none"
        >
            <div className="hidden overflow-hidden rounded-2xl border border-line-strong/50 bg-background shadow-2xl shadow-black/40 md:mr-24 md:block lg:mr-32">
                <div className="flex items-center gap-1.5 border-b border-line bg-strip px-4 py-3">
                    {[0, 1, 2].map((dot) => (
                        <span key={dot} className="h-2.5 w-2.5 rounded-full bg-line-strong/70" />
                    ))}
                </div>
                <div className="grid grid-cols-[15.5rem_minmax(0,1fr)] lg:grid-cols-[20rem_minmax(0,1fr)]">
                    <div className="border-r border-line bg-surface">
                        <p className="border-b border-line px-5 py-3.5 text-sm font-semibold">Work orders</p>
                        <ul className="divide-y divide-line">
                            {[HEATER, LEAK, GROUNDS, REPAINT, LISTING].map((job) => (
                                <li
                                    key={job.number}
                                    className={`px-5 py-4 ${job === HEATER ? "bg-surface-hover" : ""}`}
                                >
                                    <p className="truncate text-sm font-medium">{job.title}</p>
                                    <div className="mt-1.5 flex items-center justify-between gap-2">
                                        <span className="truncate text-xs text-muted">{job.place}</span>
                                        <StatusBadge status={job.status} className="text-xs" />
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="p-7 pr-52 lg:p-9 lg:pr-60">
                        <div className="flex items-center gap-2 text-xs text-muted">
                            #{HEATER.number} <StatusBadge status={HEATER.status} />
                        </div>
                        <p className="mt-2 text-xl font-semibold tracking-tight lg:text-2xl">{HEATER.title}</p>
                        <p className="mt-1 text-sm text-muted">
                            {HEATER.property} · {HEATER.contractor}
                        </p>
                        <div className="mt-5">
                            <ProgressBar done={3} total={AREA.items.length} />
                        </div>
                        <div className="mt-6 rounded-xl border border-line bg-surface">
                            <p className="rounded-t-xl border-b border-line bg-strip px-4 py-2.5 text-sm font-semibold">
                                {AREA.name}
                            </p>
                            <ul className="divide-y divide-line">
                                {AREA.items.map((item) => (
                                    <li key={item.text} className="flex items-start gap-2.5 px-4 py-2.5 text-sm">
                                        <span
                                            className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 ${
                                                item.done
                                                    ? "border-success bg-success text-background"
                                                    : "border-line-strong"
                                            }`}
                                        >
                                            {item.done && <CheckIcon size={10} strokeWidth={3.5} />}
                                        </span>
                                        <span className={`leading-snug ${item.done ? "text-muted" : ""}`}>
                                            {item.text}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <PhoneFrame className="mx-auto w-[17.5rem] rotate-[3deg] md:absolute md:right-1 md:-bottom-20 md:w-[17rem] md:rotate-[5deg] lg:right-4 lg:w-[17.75rem]">
                <ContractorScreen job={HEATER} area={AREA} />
            </PhoneFrame>
        </div>
    );
}
