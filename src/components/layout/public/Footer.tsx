import Link from "next/link";
import { Ambulance, Mail, MapPin, Phone } from "lucide-react";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Request Ambulance", href: "/request" },
    { label: "Track", href: "/track" },
    { label: "Hospitals", href: "/hospitals" },
];

const supportLinks = [
    { label: "Contact", href: "/contact" },
    { label: "Driver Login", href: "/login" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
    return (
        <footer className="border-t bg-muted/40">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
                {/* Logo + short intro */}
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                            <Ambulance className="size-5" />
                        </span>
                        <span className="text-lg font-bold">
                            Rapid<span className="text-primary">Aid</span>
                        </span>
                    </Link>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                        Fast ambulance dispatch when every minute matters. Request a ride,
                        track it live and reach the nearest hospital.
                    </p>
                </div>

                {/* Quick links */}
                <div>
                    <h3 className="mb-4 text-sm font-semibold">Quick Links</h3>
                    <ul className="space-y-2">
                        {quickLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Support links */}
                <div>
                    <h3 className="mb-4 text-sm font-semibold">Support</h3>
                    <ul className="space-y-2">
                        {supportLinks.map((link) => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact + emergency number */}
                <div>
                    <h3 className="mb-4 text-sm font-semibold">Contact</h3>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                            <Mail className="size-4" /> support@rapidaid.com
                        </li>
                        <li className="flex items-center gap-2">
                            <MapPin className="size-4" /> Chattogram, Bangladesh
                        </li>
                    </ul>

                    <a
                        href="tel:999"
                        className="mt-5 flex items-center gap-3 rounded-lg border border-primary/20 bg-primary/5 p-3"
                    >
                        <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                            <Phone className="size-4" />
                        </span>
                        <span>
                            <span className="block text-xs text-muted-foreground">Emergency hotline</span>
                            <span className="text-lg font-bold text-primary">999</span>
                        </span>
                    </a>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t">
                <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-muted-foreground">
                    © {new Date().getFullYear()} RapidAid. All rights reserved.
                </p>
            </div>
        </footer>
    );
}