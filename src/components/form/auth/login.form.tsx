"use client";

import { useForm } from "@tanstack/react-form";
import { Eye, EyeOff, LockKeyhole, Mail, LoaderCircle } from "lucide-react";
import { useState } from "react";

type LoginValues = { email: string; password: string };

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const form = useForm({
    defaultValues: { email: "", password: "" } as LoginValues,
    onSubmit: ({ value }) => {
      console.info("Login submitted", value.email, value.password);
    },
  });

  return (
        <form
            autoComplete="off"
            className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="email">
        {(field) => {
          const error =
            field.state.meta.isTouched &&
            field.state.meta.errors[0] &&
            field.state.value.length > 0;
          return (
            <div className="space-y-2">
              <label
                htmlFor={field.name}
                className="text-sm font-semibold text-slate-800"
              >
                Email address
              </label>
              <div
                className={`flex h-12 items-center rounded-xl border bg-white px-3 ${error ? "border-red-400 ring-2 ring-red-100" : "border-slate-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10"}`}
              >
                <Mail className="mr-3 size-4 text-slate-400" />
                <input
                  id={field.name}
                  name={field.name}
                  type="email"
                  autoComplete="off"
                  placeholder="you@example.com"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  className="login-input h-full min-w-0 flex-1 text-sm text-slate-900 placeholder:text-slate-400"
                />
              </div>
              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}
            </div>
          );
        }}
      </form.Field>

      <form.Field name="password">
        {(field) => {
          const error =
            field.state.meta.isTouched &&
            field.state.meta.errors[0] &&
            field.state.value.length > 0;
          return (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label
                  htmlFor={field.name}
                  className="text-sm font-semibold text-slate-800"
                >
                  Password
                </label>
                <a
                  href="#forgot-password"
                  className="text-xs font-semibold text-primary hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <div
                className={`flex h-12 items-center rounded-xl border px-3 ${error ? "border-red-400 ring-2 ring-red-100" : "border-slate-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10"}`}
              >
                <LockKeyhole className="mr-3 size-4 text-slate-400" />
                <input
                  id={field.name}
                  name={field.name}
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Enter your password"
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  className="login-input h-full min-w-0 flex-1 text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="rounded-md p-1 text-slate-400 hover:text-slate-700"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="size-4" />
                  ) : (
                    <Eye className="size-4" />
                  )}
                </button>
              </div>
              {error && (
                <p className="text-xs font-medium text-red-600">{error}</p>
              )}
            </div>
          );
        }}
      </form.Field>

 

       
          <button
            type="submit"
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            
             Sign in to RapidAid
          </button>
    
      
    </form>
  );
};

export default LoginForm;
