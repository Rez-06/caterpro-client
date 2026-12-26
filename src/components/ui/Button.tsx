import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "link"; dark?: boolean; href?: string; children: ReactNode };
const base = "inline-flex items-center justify-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-accent";
const box = "h-11 rounded-[2px] border px-7 ";
const styles = {
  primary: [box + "border-primary bg-primary text-base-100 hover:bg-[#360913]", box + "border-accent bg-accent text-base-content hover:bg-base-100"],
  secondary: [box + "border-base-content/30 hover:border-base-content hover:bg-base-content/5", box + "border-base-100/45 text-base-100 hover:border-base-100 hover:bg-base-100/10"],
  link: ["group border-b border-accent pb-1", "group border-b border-accent pb-1 text-base-100"],
};

export default function Button({ variant = "primary", dark, href, className = "", children, ...rest }: Props) {
  const cls = `${base} ${styles[variant][dark ? 1 : 0]} ${className}`;
  const body = <>{children}{variant === "link" && <span className="transition-transform group-hover:translate-x-1">&rarr;</span>}</>;
  return href ? <Link href={href} className={cls}>{body}</Link> : <button type="button" className={cls} {...rest}>{body}</button>;
}
