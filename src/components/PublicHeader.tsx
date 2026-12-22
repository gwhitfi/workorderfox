import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import { buttonClass } from "@/lib/ui";

// The header for signed-out visitors: the logo on the left, the demo, theme, sign in and sign up on the right.
// On phones the logo can shrink to keep the sign-in and sign-up buttons in view. The landing page leaves out the line
// under it (`line={false}`).
export default function PublicHeader({ line = true }: { line?: boolean }): React.ReactElement {
    return (
        <header className={`tone-ink sticky top-0 z-40 bg-background ${line ? "border-b border-line" : ""}`}>
            <div className="mx-auto flex h-16 max-w-[76rem] items-center gap-0.5 px-3 min-[360px]:gap-1 min-[375px]:px-4 sm:gap-2 sm:px-6 lg:px-8 [&>button]:shrink-0">
                <Link href="/" aria-label="Work Order Fox home" className="mr-auto min-w-0 rounded text-foreground">
                    <Logo className="h-8 w-auto max-w-full sm:h-9" />
                </Link>
                <Link href="/demo" className={buttonClass({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}>
                    Try the demo
                </Link>
                <ThemeToggle />
                <Link
                    href="/sign-in"
                    className={buttonClass({ variant: "ghost", size: "sm", className: "max-sm:px-1.5 max-[360px]:text-[0.8125rem]" })}
                >
                    Sign in
                </Link>
                <Link
                    href="/sign-up"
                    className={buttonClass({ variant: "primary", size: "sm", className: "max-sm:px-2 max-[360px]:text-[0.8125rem]" })}
                >
                    Get started
                </Link>
            </div>
        </header>
    );
}
