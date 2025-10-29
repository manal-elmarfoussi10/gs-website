"use client";
import clsx from "clsx";
import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost";
  className?: string;
}

export default function Button({
  href = "#",
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-medium transition";

  const styles = {
    primary: "bg-orange-500 text-white shadow hover:shadow-md",
    outline: "border border-neutral-200 hover:border-neutral-300",
    ghost: "text-neutral-700 hover:bg-neutral-50",
  }[variant];

  return (
    <Link href={href} className={clsx(base, styles, className)}>
      {children}
    </Link>
  );
}