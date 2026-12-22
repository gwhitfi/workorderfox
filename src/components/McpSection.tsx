import { CheckIcon, PencilIcon, SearchIcon, SendIcon } from "./Icons";
import { EXHAUST, ROACHES } from "./landing/story";

const ABILITIES = [
    {
        Icon: SearchIcon,
        title: "Look things up",
        body: "Find a property, a tenant or a contractor, and read any work order with its history.",
    },
    {
        Icon: PencilIcon,
        title: "Write and edit",
        body: "Draft new work orders, change open ones, and add properties, units and contacts.",
    },
    {
        Icon: SendIcon,
        title: "Send, if you allow it",
        body: "Sending and cancelling are off unless you turn them on for that key.",
    },
];

// Only assistants that can connect to our server: it signs in with an API key in a header, not OAuth. The logos are the
// companies' own files, unaltered (their brand rules forbid recolouring or redrawing them).
const ASSISTANTS = [
    { name: "Claude Duet", logo: "/assistants/claude.svg", href: "https://claude.com/product/claude-duet" },
    { name: "Claude Code", logo: "/assistants/claude.svg", href: "https://claude.com/product/claude-code" },
    { name: "Codex", logo: "/assistants/openai.png", href: "https://openai.com/codex/" },
    // The desktop app only: ChatGPT on the web and on phones needs OAuth.
    { name: "ChatGPT desktop", logo: "/assistants/openai.png", href: "https://chatgpt.com/download" },
    { name: "Grok Bot", logo: "/assistants/grok-bot.png", href: "https://grok.com/product/bot" },
    { name: "Grok Build", logo: "/assistants/grok-build.svg", href: "https://grok.com/product/build" },
];

// The landing page's section on the MCP server: what it can do, then two examples, one in a terminal and one with a
// chat assistant. The tools named in them are real (src/lib/mcp/tools.ts) and the jobs are the page's sample ones.
export default function McpSection(): React.ReactElement {
    return (
        <section
            aria-labelledby="mcp-title"
            className="mx-auto max-w-[76rem] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28"
        >
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-16">
                <h2
                    id="mcp-title"
                    className="text-[2.5rem] leading-[1.02] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
                >
                    Work Order Fox MCP
                </h2>
                <div>
                    <p className="max-w-prose text-lg leading-relaxed text-pretty text-secondary">
                        Already use an AI assistant? Connect it to Work Order Fox and run your work orders from there.
                        Ask in plain English, and it does the work in your account.
                    </p>
                    <ul aria-label="Works with" className="mt-5 flex flex-wrap gap-2">
                        {ASSISTANTS.map(({ name, logo, href }) => (
                            <li key={name}>
                                <a
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 rounded-full bg-surface py-1.5 pr-3.5 pl-2 text-sm font-medium transition-colors hover:bg-surface-hover"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element -- tiny icons, nothing to optimize */}
                                    <img src={logo} alt="" width={24} height={24} className="h-6 w-6 rounded-md" />
                                    {name}
                                    <span className="sr-only"> (opens in a new tab)</span>
                                </a>
                            </li>
                        ))}
                        <li className="py-2 text-sm text-muted">and other tools that connect with an API key</li>
                    </ul>
                </div>
            </div>

            <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
                <Terminal />
                <Assistant />
            </div>

            <ul className="mt-10 grid gap-8 md:grid-cols-3 lg:mt-14">
                {ABILITIES.map(({ Icon, title, body }) => (
                    <li key={title}>
                        <Icon size={20} className="text-brand-fox" />
                        <h3 className="mt-3 text-lg font-semibold tracking-tight">{title}</h3>
                        <p className="mt-1 leading-relaxed text-pretty text-muted">{body}</p>
                    </li>
                ))}
            </ul>
            <p className="mt-8 flex items-start gap-2.5 text-sm text-secondary">
                <CheckIcon size={15} className="mt-0.5 shrink-0" />
                An admin creates the API key in Settings, and you can revoke it any time.
            </p>
        </section>
    );
}

function Terminal() {
    const calls = [
        { tool: "search_properties", result: "Pelham Court, 4 units" },
        { tool: "search_contacts", result: "Marcus Hill, Hill Plumbing & Drain" },
        { tool: "create_draft_work_order", result: "#2026-1031, Draft" },
    ];
    return (
        <figure className="tone-ink flex min-w-0 flex-col overflow-hidden rounded-2xl bg-background shadow-2xl shadow-black/20">
            <figcaption className="flex items-center gap-1.5 bg-strip px-4 py-3 text-xs text-muted">
                {[0, 1, 2].map((dot) => (
                    <span key={dot} aria-hidden className="h-2.5 w-2.5 rounded-full bg-line-strong/70" />
                ))}
                <span className="ml-2">From a terminal</span>
            </figcaption>
            <div className="flex-1 p-4 font-mono text-[0.8125rem] leading-relaxed sm:p-6 lg:text-[0.9375rem]">
                <p className="text-muted">
                    <span className="text-success">$</span> claude mcp add --transport http work-order-fox \
                </p>
                <p className="pl-4 [overflow-wrap:anywhere] text-muted">https://www.workorderfox.com/api/mcp \</p>
                <p className="pl-4 text-muted">--header &quot;Authorization: Bearer pr_…&quot;</p>
                <p className="mt-5 flex gap-2.5 text-foreground">
                    <span aria-hidden className="font-semibold text-brand-fox">
                        &gt;
                    </span>
                    No hot water at Pelham Court unit 3. Write it up for Marcus Hill, due Monday.
                </p>
                <ul className="mt-5 flex flex-col gap-2.5">
                    {calls.map((call) => (
                        <li key={call.tool} className="flex items-start gap-2.5">
                            <CheckIcon size={14} strokeWidth={3} className="mt-1 shrink-0 text-success" />
                            <span className="min-w-0">
                                <span className="block [overflow-wrap:anywhere] text-foreground">{call.tool}</span>
                                <span className="block text-subtle">{call.result}</span>
                            </span>
                        </li>
                    ))}
                </ul>
                <p className="mt-5 text-secondary">
                    Drafted <span className="text-foreground">#2026-1031 No hot water</span> for Pelham Court, Unit 3,
                    due Monday, Nov 23. Marcus hasn&apos;t been told yet. Want me to send it?
                </p>
            </div>
        </figure>
    );
}

function Assistant() {
    const you = "ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-accent px-4 py-2.5 text-on-accent";
    const bot = "max-w-[92%] rounded-2xl rounded-bl-md bg-strip px-4 py-3";
    return (
        <figure className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-surface shadow-2xl shadow-black/15">
            <figcaption className="px-5 pt-4 pb-1 text-xs text-muted">From your AI assistant</figcaption>
            <div className="flex flex-1 flex-col justify-end gap-3 p-4 text-sm leading-relaxed sm:p-5">
                <p className={you}>What&apos;s past due?</p>
                <div className={bot}>
                    <p>Two work orders:</p>
                    <ul className="mt-2 flex flex-col gap-2">
                        {[EXHAUST, ROACHES].map((job) => (
                            <li key={job.number}>
                                <span className="font-medium">{job.title}</span>
                                <span className="block text-muted">
                                    {job.place} · {job.contractor}
                                </span>
                                <span className="block text-[0.8125rem] font-medium text-danger">{job.late}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <p className={you}>Move the roach treatment to Friday and add the laundry room.</p>
                <p className={bot}>
                    Done. Roach treatment is due Friday, Nov 20, and I added “Treat the laundry room” to the list. Jeff
                    will see it on the same link.
                </p>
            </div>
        </figure>
    );
}
