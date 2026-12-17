"use client";

import Link from "next/link";
import { forwardRef, type ComponentProps, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "gold" | "light" | "dark" | "danger";
type Size = "sm" | "md" | "lg";

const pad: Record<Size, string> = {
  sm: "px-3.5 py-2 text-[13px]",
  md: "px-5 py-3 text-sm",
  lg: "px-7 py-4 text-[15px]",
};

interface Common {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  frontClassName?: string;
}

/** Spawns a soft ripple at the click point inside the button face. */
function ripple(e: MouseEvent<HTMLElement>) {
  const front = e.currentTarget.querySelector<HTMLElement>(".btn3d-front");
  if (!front) return;
  const rect = front.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const el = document.createElement("span");
  el.className = "ripple";
  el.style.width = el.style.height = `${size}px`;
  el.style.left = `${e.clientX - rect.left - size / 2}px`;
  el.style.top = `${e.clientY - rect.top - size / 2}px`;
  front.appendChild(el);
  setTimeout(() => el.remove(), 700);
}

function Layers({ size = "md", frontClassName, children }: Pick<Common, "size" | "frontClassName" | "children">) {
  return (
    <>
      <span className="btn3d-shadow" aria-hidden />
      <span className="btn3d-edge" aria-hidden />
      <span className={cn("btn3d-front", pad[size], frontClassName)}>{children}</span>
    </>
  );
}

/** Tactile 3D push button — lifts on hover, sinks on press. */
export const Button = forwardRef<HTMLButtonElement, Common & Omit<ComponentProps<"button">, "children">>(
  function Button({ variant = "primary", size = "md", className, frontClassName, children, onClick, ...props }, ref) {
    return (
      <button
        ref={ref}
        data-variant={variant}
        data-size={size}
        className={cn("btn3d", className)}
        onClick={(e) => {
          ripple(e);
          onClick?.(e);
        }}
        {...props}
      >
        <Layers size={size} frontClassName={frontClassName}>
          {children}
        </Layers>
      </button>
    );
  },
);

/** Same 3D treatment, rendered as a Next.js link. */
export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  frontClassName,
  children,
  ...props
}: Common & { href: string } & Omit<ComponentProps<typeof Link>, "href" | "children">) {
  return (
    <Link href={href} data-variant={variant} data-size={size} className={cn("btn3d", className)} onClick={ripple} {...props}>
      <Layers size={size} frontClassName={frontClassName}>
        {children}
      </Layers>
    </Link>
  );
}

/** Quiet icon button with a subtle press-in effect, for toolbars and tables. */
export function IconButton({ className, children, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-ivory text-forest shadow-[0_2px_0_0_var(--color-line)] transition-all hover:-translate-y-px hover:shadow-[0_3px_0_0_var(--color-line)] active:translate-y-[2px] active:shadow-none disabled:opacity-40",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
