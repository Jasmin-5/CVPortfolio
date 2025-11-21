import Link from "next/link"
import { Github, Linkedin, Mail, Twitter } from "lucide-react"

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-background py-12">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
                    <div className="flex flex-col items-center gap-2 md:items-start">
                        <span className="text-lg font-bold text-white">
                            Jasmin<span className="text-primary">Kadiya</span>
                        </span>
                        <p className="text-sm text-muted-foreground">
                            Building digital experiences that matter.
                        </p>
                    </div>

                    <div className="flex space-x-6">
                        <Link
                            href="https://github.com"
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary"
                        >
                            <Github className="h-5 w-5" />
                            <span className="sr-only">GitHub</span>
                        </Link>
                        <Link
                            href="https://www.linkedin.com/in/jasmin-kadiya-12009740"
                            target="_blank"
                            rel="noreferrer"
                            className="text-muted-foreground transition-colors hover:text-primary"
                        >
                            <Linkedin className="h-5 w-5" />
                            <span className="sr-only">LinkedIn</span>
                        </Link>
                        <Link
                            href="mailto:jaskesari32@gmail.com"
                            className="text-muted-foreground transition-colors hover:text-primary"
                        >
                            <Mail className="h-5 w-5" />
                            <span className="sr-only">Email</span>
                        </Link>
                    </div>
                </div>
                <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center text-sm text-muted-foreground md:flex-row">
                    <p>&copy; {new Date().getFullYear()} Jasmin Kadiya. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="hover:text-foreground">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-foreground">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
