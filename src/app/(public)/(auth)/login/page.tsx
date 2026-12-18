import { Ambulance, ShieldCheck } from "lucide-react";
import Link from "next/link";
import LoginForm from "@/components/form/auth/login.form";

const LoginPage = () => (
  <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-12 sm:px-6">
    <div className="absolute -left-24 -top-24 size-72 rounded-full bg-primary/10 blur-3xl" />
    <div className="absolute -bottom-32 -right-20 size-80 rounded-full bg-red-100/60 blur-3xl" />
    <section className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white bg-white shadow-2xl shadow-slate-200/70 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="hidden bg-primary p-10 text-white lg:flex lg:flex-col lg:justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-bold"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-white text-primary">
            <Ambulance className="size-5" />
          </span>
          RapidAid
        </Link>
        <div className="max-w-sm">
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-red-100">
            <ShieldCheck className="size-4" />
            Trusted emergency coordination
          </p>
          <h1 className="text-4xl font-bold leading-tight">
            Welcome back.
            <br />
            Help is always close.
          </h1>
          <p className="mt-5 text-sm leading-7 text-red-100">
            Sign in to request an ambulance, track your response team, and stay
            connected when every second matters.
          </p>
        </div>
        <p className="text-xs text-red-100">
          Available 24/7 for faster, safer response.
        </p>
      </div>
      <div className="p-7 sm:p-10 lg:p-14">
        <div className="mb-8 lg:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-bold text-slate-900"
          >
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
              <Ambulance className="size-5" />
            </span>
            RapidAid
          </Link>
        </div>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">
            Secure access
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Sign in to your account
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Manage your emergency requests from one place.
          </p>
        </div>
        <LoginForm />
        <p className="mt-8 text-center text-sm text-slate-500">
          New to RapidAid?{" "}
          <Link
            href="/register"
            className="font-bold text-primary hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </section>
  </main>
);

export default LoginPage;
