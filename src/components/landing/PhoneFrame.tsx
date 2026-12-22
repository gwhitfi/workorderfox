import { LockIcon } from "@/components/Icons";

// A phone drawn in CSS: metal rim with its buttons, black glass, the camera pill, the status bar and, since contractors
// open a link rather than an app, the browser's address bar above the home indicator. `children` is the page on
// screen; it runs under the bars and is cut off at the bottom like a real one. Size it with a width on `className`.
export default function PhoneFrame({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}): React.ReactElement {
    const key = "absolute w-[3px] bg-linear-to-r from-[#8d8d8d] to-[#3c3c3c]";
    return (
        <div className={`relative ${className}`}>
            <span className={`${key} top-[17%] -left-[2px] h-[4%] rounded-l-sm`} />
            <span className={`${key} top-[24%] -left-[2px] h-[8%] rounded-l-sm`} />
            <span className={`${key} top-[34%] -left-[2px] h-[8%] rounded-l-sm`} />
            <span className={`${key} top-[27%] -right-[2px] h-[12%] rotate-180 rounded-l-sm`} />
            <div className="relative rounded-[3.1rem] bg-[linear-gradient(135deg,#a3a3a3_0%,#4a4a4a_18%,#2b2b2b_50%,#565656_82%,#9a9a9a_100%)] p-[3px] shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6),0_12px_28px_-8px_rgb(0_0_0/0.4)]">
                <div className="rounded-[2.95rem] bg-black p-[9px]">
                    <div className="relative aspect-[9/19.3] overflow-hidden rounded-[2.4rem] bg-background">
                        {children}

                        <div className="tone-ink absolute inset-x-0 top-0 flex h-11 items-center justify-between bg-background px-5 text-foreground">
                            <span className="text-[13px] font-semibold tabular-nums">9:41</span>
                            <span className="absolute inset-x-0 top-2.5 mx-auto flex h-[1.375rem] w-[4.5rem] items-center justify-end rounded-full bg-black pr-1.5 ring-1 ring-white/10">
                                <span className="h-2 w-2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#33415c,#0b0f18_65%)]" />
                            </span>
                            <span className="flex items-center gap-[3px]">
                                <SignalGlyph />
                                <WifiGlyph />
                                <BatteryGlyph />
                            </span>
                        </div>

                        <div className="absolute inset-x-0 bottom-0 border-t border-line bg-strip px-4 pt-2 pb-2 text-foreground">
                            <p className="flex h-8 items-center justify-center gap-1.5 rounded-xl border border-line bg-surface text-[11px] font-medium">
                                <LockIcon size={10} className="text-muted" />
                                workorderfox.com
                            </p>
                            <span className="mx-auto mt-2.5 block h-1 w-[34%] rounded-full bg-foreground" />
                        </div>

                        {/* The light catching the glass. */}
                        <span className="pointer-events-none absolute inset-0 rounded-[2.4rem] bg-[linear-gradient(115deg,rgb(255_255_255/0.10)_0%,transparent_28%)] ring-1 ring-white/10 ring-inset" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function SignalGlyph() {
    return (
        <svg width="14" height="10" viewBox="0 0 16 11" fill="currentColor" aria-hidden>
            <rect x="0" y="7.5" width="3" height="3.5" rx="0.8" />
            <rect x="4.3" y="5" width="3" height="6" rx="0.8" />
            <rect x="8.6" y="2.5" width="3" height="8.5" rx="0.8" />
            <rect x="12.9" y="0" width="3" height="11" rx="0.8" />
        </svg>
    );
}

function WifiGlyph() {
    return (
        <svg width="13" height="10" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M1 3.9a9.3 9.3 0 0 1 13 0" strokeLinecap="round" />
            <path d="M3.5 6.5a5.7 5.7 0 0 1 8 0" strokeLinecap="round" />
            <circle cx="7.5" cy="9.3" r="1.3" fill="currentColor" stroke="none" />
        </svg>
    );
}

function BatteryGlyph() {
    return (
        <svg width="21" height="10" viewBox="0 0 23 11" fill="none" aria-hidden>
            <rect x="0.5" y="0.5" width="19" height="10" rx="3" stroke="currentColor" strokeOpacity="0.5" />
            <rect x="2" y="2" width="16" height="7" rx="1.8" fill="currentColor" />
            <path d="M21 3.7v3.6c1.9-.7 1.9-2.9 0-3.6Z" fill="currentColor" fillOpacity="0.5" />
        </svg>
    );
}
