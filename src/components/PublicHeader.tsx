import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import { buttonClass } from "@/lib/ui";

// The header for signed-out visitors: the logo on the left, the demo, theme, sign in and sign up on the right.
// On phones the logo can shrink to keep the sign-in and sign-up buttons in view.
export default function PublicHeader(): React.ReactElement {
    return (
        <header className="sticky top-0 z-40 border-b border-line bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
            <div className="mx-auto flex h-16 max-w-5xl items-center gap-0.5 px-3 min-[360px]:gap-1 min-[375px]:px-4 sm:gap-2 sm:px-6 lg:px-4 [&>button]:shrink-0">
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
