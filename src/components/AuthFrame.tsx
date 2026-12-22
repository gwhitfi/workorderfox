import Link from "next/link";
import Logo from "./Logo";
import { FoxFront } from "./FoxMarks";
import { ArrowLeftIcon } from "./Icons";

// The page around Clerk's sign-in and sign-up widgets. Wide screens split it: the brand on a black half, the form on
// the other. Narrower ones get a black bar with the logo above the form. The terms line sits under the form.
export default function AuthFrame({
    agreement,
    children,
}: {
    agreement: string;
    children: React.ReactNode;
}): React.ReactElement {
    return (
        <div className="min-h-screen text-foreground lg:grid lg:grid-cols-2">
            <div className="tone-ink relative overflow-hidden bg-background bg-[radial-gradient(40rem_30rem_at_50%_100%,#303030_0,transparent_70%)] lg:sticky lg:top-0 lg:h-screen">
                <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:h-auto lg:px-10 lg:pt-10">
                    <Link href="/" aria-label="Work Order Fox home" className="rounded">
                        <Logo className="h-9 w-auto lg:h-10" />
                    </Link>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-foreground"
                    >
                        <ArrowLeftIcon size={14} />
                        Home
                    </Link>
                </div>
                <p className="hidden max-w-[16ch] px-10 pt-20 text-4xl leading-[1.08] font-semibold tracking-tight text-balance lg:block xl:text-5xl">
                    Work orders for small property managers and their contractors.
                </p>
                <FoxFront className="absolute -bottom-[20%] left-1/2 hidden w-[min(34rem,80%)] -translate-x-1/2 lg:block" />
            </div>
            <main
                id="main"
                className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-5 px-4 py-10 lg:min-h-screen"
            >
                {children}
                <p className="max-w-sm text-center text-xs text-subtle">
                    {agreement}{" "}
                    <Link href="/terms" className="underline hover:text-foreground">
                        Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link href="/privacy" className="underline hover:text-foreground">
                        Privacy Policy
                    </Link>
                    .
                </p>
            </main>
        </div>
    );
}
