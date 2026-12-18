import {
    Ambulance,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    UserRoundPlus,
} from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Hero = () => {
    return (
        <section className="relative isolate overflow-hidden">
          

            <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
                <div className="max-w-2xl">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-white px-3 py-1.5 text-sm font-medium text-primary ">
                        <span className="flex size-6 items-center justify-center rounded-full bg-primary/10">
                            <ShieldCheck className="size-4" />
                        </span>
                        Emergency care, coordinated faster
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
                        Help is on the way
                        <span className="block text-primary">when every second matters.</span>
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                        Request a trusted ambulance in seconds. RapidAid connects you with the nearest available team and keeps you informed from dispatch to hospital.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link href="/all_ambulance" className={cn(buttonVariants({ size: "lg" }), "h-12 gap-2 px-6 text-base shadow-lg shadow-primary/20") }>
                            Request an ambulance
                            <ArrowRight className="size-4" />
                        </Link>
                        <Link href="/applied_as_driver" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-12 gap-2 px-6 text-base bg-white") }>

                            <UserRoundPlus className="size-4 text-primary"></UserRoundPlus>
                            Applied as Driver
                        </Link>
                    </div>

                    <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                        <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-600" />Verified response teams</span>
                        <span className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-600" />Live ambulance tracking</span>
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-lg">
                
                    <div className="relative overflow-hidden rounded-[1.75rem] border border-white bg-white p-4 shadow-xl  sm:p-6">
                        <div className="relative flex h-72 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-red-50 via-white to-slate-100">
                            <div className="absolute -right-10 -top-10 size-48 rounded-full" />
                            <div className="absolute bottom-0 h-20 w-[130%] -rotate-3 bg-slate-800/95" />
                            <div className="absolute bottom-9 flex w-full items-center gap-7 opacity-60">
                                <span className="h-1 w-16 rounded-full bg-white" /><span className="h-1 w-16 rounded-full bg-white" /><span className="h-1 w-16 rounded-full bg-white" /><span className="h-1 w-16 rounded-full bg-white" />
                            </div>
                            <div className="absolute left-10 top-24 flex items-center gap-2 opacity-60"><span className="h-1 w-10 rounded-full bg-primary/40" /><span className="h-1 w-5 rounded-full bg-primary/25" /></div>
                            <div className="relative z-10 flex -translate-y-4 animate-pulse items-center rounded-2xl bg-primary px-5 py-4 text-white shadow-xl shadow-primary/30">
                                <div className="absolute -top-3 left-1/2 size-3 -translate-x-1/2 rounded-full bg-red-500 shadow-[0_0_0_6px_rgba(239,68,68,0.18)]" />
                                <Ambulance className="size-16" strokeWidth={1.5} />
                            </div>

                            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm"><span className="size-2 animate-pulse rounded-full bg-emerald-500" /> Response team dispatched</div>
                            <div className="absolute bottom-4 right-4 rounded-xl bg-white px-3 py-2 text-right shadow-md"><p className="text-[10px] uppercase tracking-wider text-slate-500">On the way</p><p className="text-sm font-bold text-primary">RapidAid 04</p></div>
                        </div>

                        <div className="mt-4 rounded-xl bg-slate-50 p-4">
                            <p className="text-sm font-semibold text-slate-900">You call. We coordinate. Help moves.</p>
                            <p className="mt-1 text-sm leading-6 text-slate-500">Stay calm — our response team is ready to guide you through every step.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
