import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type CommonProps = {
  variant?: "primary" | "secondary" | "ghost" | "dark";
  children: ReactNode;
  className?: string;
};

const variants = {
  primary: "bg-brand-orange text-white shadow-lift hover:bg-orange-600 focus-visible:ring-brand-orange",
  secondary: "bg-white text-brand-ink ring-1 ring-slate-200 hover:bg-brand-cloud focus-visible:ring-brand-blue",
  ghost: "bg-transparent text-brand-ink hover:bg-brand-cloud focus-visible:ring-brand-blue",
  dark: "bg-brand-ink text-white hover:bg-slate-800 focus-visible:ring-brand-yellow",
};

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-extrabold transition duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

export function Button({ variant = "primary", className = "", ...props }: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />;
}

export function ButtonLink({ variant = "primary", className = "", ...props }: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={`${base} ${variants[variant]} ${className}`} {...props} />;
}
