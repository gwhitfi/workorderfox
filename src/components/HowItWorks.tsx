"use client";

import { useState } from "react";
import { CheckIcon, SendIcon, XIcon } from "./Icons";
import {
    AppWindow,
    AreaCard,
    ContractorScreen,
    type Fact,
    FilledField,
    FormRow,
    JobHeader,
    NextStep,
    ProgressBar,
    ScreenTitle,
} from "./landing/AppScreens";
import PhoneFrame from "./landing/PhoneFrame";
import { CONTRACTOR, HEATER, PROPERTY, TENANT, heaterArea } from "./landing/story";
import Steps from "./Steps";
import { buttonClass, cardClass } from "@/lib/ui";

// `example` is what the step adds to the job in the pictures; each one carries on from the last.
const STEPS = [
    {
        title: "Add a property",
        description: "Save the address and its units once, so the next repair is quick to write up.",
        example: PROPERTY.name,
    },
    {
        title: "Add a contractor",
        description: "Save each contractor's phone number and email address. Star the ones you use most.",
        example: CONTRACTOR.name,
    },
    {
        title: "Write up the work",
        description: "Pick the property and the contractor, set a due date, and list the work room by room.",
        example: HEATER.title,
    },
    {
        title: "Send it",
        description:
            "Your contractor gets a link by email. They check items off from their phone while you follow along.",
        example: `Sent to ${CONTRACTOR.name}`,
    },
];

// The landing page's walkthrough: the four steps across the top and, under them, the app's screen for the open step.
// All four follow one job (src/components/landing/story.ts), so what's added in a step shows up in the next ones.
export default function HowItWorks(): React.ReactElement {
    const [index, setIndex] = useState(0);

    return (
        <section
            aria-labelledby="how-it-works-title"
            className="mx-auto max-w-[76rem] px-4 pt-12 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-28"
        >
            <h2
                id="how-it-works-title"
                className="max-w-[14ch] text-[2.5rem] leading-[1.02] font-semibold tracking-tight text-balance sm:max-w-none sm:text-5xl lg:text-6xl"
            >
                Send a work order in 4 steps
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-8 lg:mt-14">
                {/* The open step is the filled one; finished steps have a green check. */}
                <ol className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
                    {STEPS.map((step, i) => {
                        const active = i === index;
                        const past = i < index;
                        return (
                            <li key={step.title}>
                                <button
                                    type="button"
                                    onClick={() => setIndex(i)}
                                    aria-current={active ? "step" : undefined}
                                    aria-controls="how-it-works-preview"
                                    className={`group flex h-full w-full flex-col rounded-2xl p-4 text-left transition-colors hover:cursor-pointer sm:p-5 ${
                                        active ? "bg-surface" : "hover:bg-surface/50"
                                    }`}
                                >
                                    <span
                                        className={`flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold tabular-nums ${active ? "bg-accent text-on-accent" : past ? "bg-success/15 text-success" : "bg-foreground/10 text-muted"}`}
                                    >
                                        {past ? <CheckIcon size={15} strokeWidth={3} /> : i + 1}
                                    </span>
                                    <span
                                        className={`mt-3 block text-base font-semibold tracking-tight text-balance sm:text-lg ${active ? "text-foreground" : "text-muted group-hover:text-foreground"}`}
                                    >
                                        {step.title}
                                    </span>
                                    <span className="mt-1.5 hidden text-sm leading-relaxed text-muted sm:block">
                                        {step.description}
                                    </span>
                                    <span
                                        className={`mt-auto hidden pt-4 text-[0.8125rem] sm:block ${active || past ? "text-foreground" : "text-muted"}`}
                                    >
                                        <span className="inline-flex items-center gap-1.5 rounded-full bg-foreground/8 px-2.5 py-1 font-medium">
                                            {step.example}
                                        </span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ol>

                <p className="text-sm text-muted sm:hidden" aria-live="polite">
                    {STEPS[index].description}
                </p>
                <figure id="how-it-works-preview" className="relative min-w-0 cursor-default select-none">
                    <figcaption className="sr-only" aria-live="polite">
                        Step {index + 1} of {STEPS.length}: {STEPS[index].title}. {STEPS[index].example}.
                    </figcaption>
                    <div aria-hidden>
                        {index === 0 && <PropertyStep />}
                        {index === 1 && <ContractorStep />}
                        {index === 2 && <WorkStep />}
                        {index === 3 && <SendStep />}
                    </div>
                </figure>
            </div>
        </section>
    );
}

// One height for every step on wide screens, so the page doesn't jump; longer screens run off the bottom.
const screen = "overflow-hidden p-4 sm:p-6 lg:h-[39rem] lg:px-8 lg:py-7";

function PropertyStep() {
    return (
        <AppWindow path="/properties/new" active="Properties">
            <div className={screen}>
                <div className="mx-auto max-w-3xl">
                    <ScreenTitle
                        title="New property"
                        subtitle="A house, a building or a commercial space you manage."
                    />
                    <div className={`${cardClass} flex flex-col gap-5 p-4 sm:p-6`}>
                        <FormRow title="The property">
                            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_10rem]">
                                <FilledField label="Name" value={PROPERTY.name} />
                                <FilledField label="Type" value={PROPERTY.type} />
                            </div>
                        </FormRow>
                        <FormRow title="Address">
                            <FilledField label="Street address" value={PROPERTY.street} />
                            <div className="grid grid-cols-[minmax(0,1fr)_4rem_5.5rem] gap-3">
                                <FilledField label="City" value={PROPERTY.city} />
                                <FilledField label="State" value={PROPERTY.state} />
                                <FilledField label="Zip code" value={PROPERTY.zip} />
                            </div>
                        </FormRow>
                        <FormRow title="Units">
                            <div className="flex flex-wrap gap-2">
                                {PROPERTY.units.map((unit) => (
                                    <span
                                        key={unit}
                                        className="flex items-center gap-2 rounded-full border border-line-strong bg-surface py-1 pr-2.5 pl-3 text-sm"
                                    >
                                        Unit {unit}
                                        <XIcon size={12} className="text-subtle" />
                                    </span>
                                ))}
                            </div>
                        </FormRow>
                    </div>
                    <FormFoot label="Add property" />
                </div>
            </div>
        </AppWindow>
    );
}

function ContractorStep() {
    return (
        <AppWindow path="/contacts/new" active="Contacts">
            <div className={screen}>
                <div className="mx-auto max-w-3xl">
                    <ScreenTitle
                        title="New contact"
                        subtitle="A contractor you send work to, a tenant, or anyone else you deal with."
                    />
                    <div className={`${cardClass} flex flex-col gap-5 p-4 sm:p-6`}>
                        <div className="grid grid-cols-3 gap-2">
                            {["Contractor", "Tenant", "Other"].map((type, i) => (
                                <span
                                    key={type}
                                    className={`flex items-center gap-2 rounded-lg border px-2.5 py-2.5 text-sm font-medium sm:px-3 ${i === 0 ? "border-accent bg-accent/10" : "border-line-strong"}`}
                                >
                                    <span
                                        className={`h-3.5 w-3.5 shrink-0 rounded-full border max-[400px]:hidden ${i === 0 ? "border-4 border-accent" : "border-line-strong"}`}
                                    />
                                    {type}
                                </span>
                            ))}
                        </div>
                        <FormRow title="Name">
                            <div className="grid grid-cols-2 gap-3">
                                <FilledField label="First name" value={CONTRACTOR.first} />
                                <FilledField label="Last name" value={CONTRACTOR.last} />
                            </div>
                            <FilledField label="Company" value={CONTRACTOR.company} />
                        </FormRow>
                        <FormRow title="How to reach them">
                            <div className="grid gap-3 sm:grid-cols-2">
                                <FilledField label="Phone" value={CONTRACTOR.phone} />
                                <FilledField label="Email" value={CONTRACTOR.email} hint="Work orders are sent here." />
                            </div>
                        </FormRow>
                    </div>
                    <FormFoot label="Add contact" />
                </div>
            </div>
        </AppWindow>
    );
}

function FormFoot({ label }: { label: string }) {
    return (
        <div className="mt-6 flex justify-end gap-2 border-t border-line pt-5">
            <span className={buttonClass({ variant: "primary" })}>{label}</span>
            <span className={buttonClass({ variant: "ghost" })}>Cancel</span>
        </div>
    );
}

const FACTS: Fact[] = [
    { label: "Property", value: HEATER.property, lines: [PROPERTY.street, HEATER.cityLine] },
    { label: "Contractor", value: CONTRACTOR.name, lines: [CONTRACTOR.phone, CONTRACTOR.email] },
    { label: "Tenant", value: TENANT.name, lines: [TENANT.phone] },
];

const WHERE = `${HEATER.property} · ${CONTRACTOR.name}`;

function WorkStep() {
    return (
        <AppWindow path="/work-orders" active="Work orders">
            <div className={screen}>
                <JobHeader job={{ ...HEATER, status: "DRAFT" }} where={WHERE} facts={FACTS}>
                    <Steps steps={["Details", "The work", "Send"]} current={2} className="" />
                </JobHeader>
                <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_16rem]">
                    <AreaCard area={heaterArea(0)} building split addItem />
                    <NextStep actions={[{ label: "Send by email", icon: <SendIcon /> }]}>
                        Ready to send to <strong className="font-medium text-foreground">{CONTRACTOR.name}</strong>.
                        They get an email with a link to check off the work. No account needed.
                    </NextStep>
                </div>
            </div>
        </AppWindow>
    );
}

// Both ends of a sent job: the office's page, and what the contractor's link opens on their phone.
function SendStep() {
    return (
        <div className="lg:pr-24">
            <AppWindow path="/work-orders" active="Work orders">
                <div className={`${screen} lg:pr-52`}>
                    <JobHeader job={{ ...HEATER, status: "SENT" }} where={WHERE}>
                        <ProgressBar done={0} total={5} />
                    </JobHeader>
                    <div className="mt-5">
                        <NextStep
                            primary={false}
                            actions={[{ label: "Mark as completed" }, { label: "Resend email", icon: <SendIcon /> }]}
                        >
                            Sent to <strong className="font-medium text-foreground">{CONTRACTOR.name}</strong>. Waiting
                            for them to start.
                        </NextStep>
                    </div>
                    <div className="mt-5 max-lg:hidden">
                        <AreaCard area={heaterArea(0)} />
                    </div>
                </div>
            </AppWindow>
            <PhoneFrame className="mx-auto -mt-10 w-[17rem] lg:absolute lg:right-0 lg:-bottom-8 lg:mt-0 lg:w-[17.75rem]">
                <ContractorScreen job={{ ...HEATER, status: "SENT" }} area={heaterArea(0)} />
            </PhoneFrame>
        </div>
    );
}
