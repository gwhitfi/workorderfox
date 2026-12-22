import Link from "next/link";
import PublicHeader from "@/components/PublicHeader";
import PublicFooter from "@/components/PublicFooter";
import HowItWorks from "@/components/HowItWorks";
import HeroPreview from "@/components/HeroPreview";
import ProductShowcase from "@/components/ProductShowcase";
import { CheckIcon, PhoneIcon } from "@/components/Icons";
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
        <div className="text-foreground">
            <PublicHeader />

            <main id="main">
                <section className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 px-4 pt-8 pb-12 sm:px-6 sm:py-14 md:grid-cols-[minmax(0,1fr)_42%] md:gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16 lg:px-4 lg:pt-12 lg:pb-16">
                    <div className="mx-auto w-full max-w-xl text-center md:max-w-none md:text-left">
                        <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium text-balance text-muted max-[360px]:text-[11px]">
                            <PhoneIcon size={13} className="shrink-0 text-accent-ink" />
                            Works in all browsers, no app download required!
                        </p>
                        <h1 className="mt-5 text-[clamp(1.875rem,8.5vw,2.5rem)] leading-[1.1] font-semibold tracking-tight text-balance md:text-[clamp(2.25rem,4.7vw,3rem)] lg:text-5xl lg:leading-[1.1]">
                            Work orders shouldn&apos;t be hard to manage, let&apos;s take care of it for you.
                        </h1>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-balance text-muted md:text-pretty lg:mt-5 lg:text-lg lg:leading-relaxed">
                            Create work orders big or small, organize tasks by area, and send your contractor a single
                            link. They can check off work, share updates, and complete the job right from their phone.
                        </p>
                        <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start lg:mt-8">
                            <Link href="/sign-up" className={buttonClass({ variant: "primary", size: "lg" })}>
                                Get started
                            </Link>
                            <Link href="/demo" className={buttonClass({ size: "lg" })}>
                                Try the demo
                            </Link>
                        </div>
                        <p className="mt-3 text-sm font-medium text-secondary">Free plans available!</p>
                        <ul className="mx-auto mt-5 flex w-fit flex-col gap-x-5 gap-y-2 text-left text-sm text-muted sm:flex-row md:mx-0 md:flex-col lg:mt-6 lg:flex-row">
                            {HIGHLIGHTS.map((highlight) => (
                                <li key={highlight} className="flex items-center gap-1.5">
                                    <CheckIcon size={14} className="shrink-0 text-accent-ink" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="min-w-0 pb-16">
                        <HeroPreview />
                    </div>
                </section>

                <div className="border-t border-line bg-surface/40">
                    <HowItWorks />
                </div>

                <ProductShowcase />

                <section aria-labelledby="audience-title" className="border-t border-line bg-surface/40">
                    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-4 lg:py-20">
                        <p className="text-center text-sm font-semibold text-accent-ink lg:text-left">Who it&apos;s for</p>
                        <h2 id="audience-title" className="mt-2 text-center text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-left">
                            Landlords and property managers
                        </h2>
                        <div className="mx-auto mt-8 grid max-w-md gap-6 md:max-w-none md:grid-cols-3 lg:gap-8">
                            {AUDIENCE.map((group) => (
                                <div key={group.title} className="border-l-2 border-accent/40 pl-4">
                                    <h3 className="font-semibold">{group.title}</h3>
                                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{group.body}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section aria-labelledby="cta-title" className="border-t border-line">
                    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-4 lg:py-24">
                        <div className="rounded-2xl border border-accent/30 bg-accent/[0.06] px-4 py-8 text-center sm:px-12 sm:py-12">
                            <h2 id="cta-title" className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
                                Send your first work order now
                            </h2>
                            <p className="mx-auto mt-3 max-w-md text-balance text-muted">
                                Add a property and a contractor, list the work, and send them a link. Free plans
                                available!
                            </p>
                            <div className="mx-auto mt-6 flex max-w-xs flex-col justify-center gap-3 sm:mt-8 sm:max-w-none sm:flex-row">
                                <Link href="/sign-up" className={buttonClass({ variant: "primary", size: "lg" })}>
                                    Get started
                                </Link>
                                <Link href="/demo" className={buttonClass({ size: "lg" })}>
                                    Try the demo first
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <PublicFooter />
        </div>
    );
}
