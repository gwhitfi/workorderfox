import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import HowItWorks from "@/components/HowItWorks";
import HeroPreview from "@/components/HeroPreview";
import McpSection from "@/components/McpSection";
import ProductShowcase from "@/components/ProductShowcase";
import { CheckIcon, PhoneIcon } from "@/components/Icons";
import { FoxFront } from "@/components/FoxMarks";
import { buttonClass } from "@/lib/ui";

// "Who it's for": the three kinds of people the product is built around, each with what it does for them.
const AUDIENCE = [
    {
        title: "Independent landlords",
        body: "No matter the size of your portfolio, send repair requests to your trusted contractors with confidence.",
    },
    {
        title: "Property managers",
        body: "One shared list of every open job across the properties you manage: who it's assigned to, what's finished, and what's past due.",
    },
    {
        title: "Turnover coordinators",
        body: "Write up a detailed turnover work order, attach pictures, and hand off to a contractor or your own crew.",
    },
];

const HIGHLIGHTS = ["No app download required", "Real-time progress tracking", "Print or save as PDF"];

export default function Landing() {
    return (
        <div className="overflow-x-clip text-foreground">
            <PublicHeader line={false} />

            <main id="main">
                {/* Black in both themes. The product picture hangs over the edge into the next section. */}
                <section className="tone-ink bg-background bg-[radial-gradient(60rem_36rem_at_75%_70%,#303030_0,transparent_70%)]">
                    <div className="mx-auto max-w-[76rem] px-4 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
                        <div className="grid gap-y-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-x-16">
                            <div>
                                <p className="inline-flex items-center gap-1.5 rounded-full bg-foreground/10 px-3 py-1.5 text-xs font-medium text-secondary">
                                    <PhoneIcon size={13} className="shrink-0" />
                                    Works in all browsers, no app download required!
                                </p>
                                {/* Below lg the fox stands beside the headline; on wide screens it's over the buttons. */}
                                <div className="mt-6 flex items-end justify-between gap-3">
                                    <h1 className="max-w-[11ch] text-[clamp(2.5rem,11.5vw,3.25rem)] leading-[1.02] font-semibold tracking-[-0.03em] sm:max-w-[13ch] sm:text-7xl lg:text-[5.5rem] lg:leading-[0.98]">
                                        Work orders should be easy.
                                    </h1>
                                    <FoxFront className="-mb-1 w-24 shrink-0 min-[400px]:w-28 sm:w-44 lg:hidden" />
                                </div>
                                <p className="mt-4 text-2xl font-medium tracking-tight text-secondary sm:text-3xl lg:mt-6 lg:text-4xl">
                                    Let&apos;s make it happen.
                                </p>
                                <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted sm:text-lg lg:mt-8">
                                    Create work orders big or small, organize tasks by area, and send your contractor a
                                    single link. They can check off work, share updates, and complete the job right from
                                    their phone.
                                </p>
                                <ul className="mt-6 flex flex-col gap-x-6 gap-y-2 text-sm text-secondary sm:flex-row sm:flex-wrap">
                                    {HIGHLIGHTS.map((highlight) => (
                                        <li key={highlight} className="flex items-center gap-2">
                                            <CheckIcon size={14} className="shrink-0" />
                                            {highlight}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex flex-col lg:items-center">
                                <FoxFront className="mb-8 hidden w-72 lg:block xl:w-80" />
                                <div className="flex flex-wrap gap-3">
                                    <Link
                                        href="/sign-up"
                                        className={buttonClass({
                                            variant: "primary",
                                            size: "lg",
                                            className: "h-12 px-7",
                                        })}
                                    >
                                        Get started
                                    </Link>
                                    <Link
                                        href="/demo"
                                        className={buttonClass({ variant: "soft", size: "lg", className: "h-12 px-7" })}
                                    >
                                        Try the demo
                                    </Link>
                                </div>
                                <p className="mt-3 text-sm font-medium text-secondary">Free plans available!</p>
                            </div>
                        </div>
                        <div className="relative z-10 mt-14 -mb-16 lg:mt-20 lg:-mb-28">
                            <HeroPreview />
                        </div>
                    </div>
                </section>

                <div className="pt-16 md:pt-36 lg:pt-48">
                    <HowItWorks />
                </div>

                <div className="tone-mist bg-background">
                    <ProductShowcase />
                </div>

                <McpSection />

                <section aria-labelledby="audience-title" className="bg-surface">
                    <div className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                        <h2 id="audience-title" className="text-3xl font-semibold tracking-tight lg:text-4xl">
                            Who it&apos;s for
                        </h2>
                        <div className="mt-8 grid gap-8 md:grid-cols-3 md:gap-10 lg:mt-10">
                            {AUDIENCE.map((group) => (
                                <div key={group.title}>
                                    <h3 className="text-xl font-semibold tracking-tight">{group.title}</h3>
                                    <p className="mt-2 leading-relaxed text-pretty text-muted">{group.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Black, running straight into the footer. The footer's top line stays: it's the edge the fox looks over. */}
                <section aria-labelledby="cta-title" className="tone-ink overflow-hidden bg-background">
                    <div className="mx-auto grid max-w-[76rem] items-end gap-6 px-4 pt-16 sm:px-6 sm:pt-20 md:grid-cols-[minmax(0,1fr)_auto] lg:px-8 lg:pt-28">
                        <div className="pb-4 md:pb-24 lg:pb-28">
                            <h2
                                id="cta-title"
                                className="max-w-[14ch] text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
                            >
                                Send your first work order now
                            </h2>
                            <p className="mt-5 max-w-md text-lg text-pretty text-muted">
                                Add a property and a contractor, list the work, and send them a link. Free plans
                                available!
                            </p>
                            <div className="mt-8 flex flex-wrap gap-3">
                                <Link
                                    href="/sign-up"
                                    className={buttonClass({ variant: "primary", size: "lg", className: "h-12 px-7" })}
                                >
                                    Get started
                                </Link>
                                <Link
                                    href="/demo"
                                    className={buttonClass({ variant: "soft", size: "lg", className: "h-12 px-7" })}
                                >
                                    Try the demo first
                                </Link>
                            </div>
                        </div>
                        <FoxFront className="mx-auto -mb-[22%] w-64 md:-mb-20 md:w-80 lg:-mb-28 lg:w-[27rem]" />
                    </div>
                </section>
            </main>

            <PublicFooter />
        </div>
    );
}
