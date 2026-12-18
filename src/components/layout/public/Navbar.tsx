"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ambulance, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const routes = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },

];

export default function Navbar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
                {/* Left: logo */}
                <Link href="/" className="flex items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Ambulance className="size-5" />
                    </span>
                    <span className="text-lg font-bold">
                        Rapid<span className="text-primary">Aid</span>
                    </span>
                </Link>

                {/* Middle: routes */}
                <ul className="hidden items-center gap-1 md:flex">
                    {routes.map((route) => {
                        const active = pathname === route.href;
                        return (

                            <li key={route.href}>
                                <Link
                                    href={route.href}
                                    className={cn(
                                        "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                        active
                                            ? "bg-primary/10 text-primary"
                                            : "text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    {route.label}
                                </Link>
                            </li>

                        );
                    })}
                </ul>

                {/* Right: login */}
                <div className="flex items-center gap-2">
                    <Link href="/login" className={buttonVariants({ size: "sm" })}>
                        Login
                    </Link>

                    <button
                        onClick={() => setOpen(!open)}
                        className="rounded-md p-2 md:hidden"
                        aria-label="Toggle menu"
                    >
                        {open ? <X className="size-5" /> : <Menu className="size-5" />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {open && (
                <ul className="border-t px-4 py-2 md:hidden">
                    {routes.map((route) => (
                        <li key={route.href}>
                            <Link
                                href={route.href}
                                onClick={() => setOpen(false)}
                                className={cn(
                                    "block rounded-md px-3 py-2 text-sm font-medium",
                                    pathname === route.href
                                        ? "bg-primary/10 text-primary"
                                        : "text-muted-foreground"
                                )}
                            >
                                {route.label}
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </header>
    );
}