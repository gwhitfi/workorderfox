import Link from "next/link";
import Logo from "./Logo";
import { INFO_LINKS } from "@/lib/defaults";
import { SUPPORT_EMAIL } from "@/lib/support";

// The footer for signed-out pages: the logo, a line about the product, and the demo, sign-in and legal links.
export default function PublicFooter(): React.ReactElement {
    return (
        <footer className="tone-ink relative border-t border-line bg-background text-center md:text-left">
            <div className="mx-auto flex max-w-[76rem] flex-col items-center gap-5 px-4 py-8 sm:px-6 md:flex-row md:items-start md:justify-between md:py-10 lg:px-8">
                <div className="max-w-xs">
                    <Logo className="mx-auto h-8 w-auto text-foreground md:mx-0" />
                    <p className="mt-2 text-sm text-muted">Work orders for small property managers and their contractors.</p>
                </div>
                <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-muted sm:gap-x-6 [&>a]:py-1.5">
                    <Link href="/demo" className="hover:text-foreground">
                        Demo
                    </Link>
                    <Link href="/sign-in" className="hover:text-foreground">
                        Sign in
                    </Link>
                    {INFO_LINKS.map((link) => (
                        <Link key={link.href} href={link.href} className="hover:text-foreground">
                            {link.label}
                        </Link>
                    ))}
                    {/* The same address the Terms and Privacy pages give for questions. */}
                    <a href={`mailto:${SUPPORT_EMAIL}?subject=Work%20Order%20Fox`} className="hover:text-foreground">
                        Contact
                    </a>
                </nav>
            </div>
            <p className="mx-auto max-w-[76rem] px-4 pb-8 text-xs text-subtle sm:px-6 lg:px-8">&copy; {new Date().getFullYear()} Work Order Fox</p>
        </footer>
    );
}
