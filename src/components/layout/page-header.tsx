import type { LucideIcon } from "lucide-react";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0 max-w-3xl wrap-anywhere">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-accent">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-semibold tracking-[-0.035em] sm:text-[1.75rem]">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{description}</p>
      </div>
      {action}
    </header>
  );
}

export function PrimaryAction({
  children,
  icon: Icon,
  disabled = false,
  onClick,
}: {
  children: React.ReactNode;
  icon?: LucideIcon;
  disabled?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1c2825] px-4 text-sm font-medium text-white shadow-[var(--shadow-sm)] transition hover:bg-[#2d3b37] disabled:cursor-not-allowed disabled:opacity-45"
    >
      {Icon && <Icon aria-hidden="true" className="size-4" />}
      {children}
    </button>
  );
}
