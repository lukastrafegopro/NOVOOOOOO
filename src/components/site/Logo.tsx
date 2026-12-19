import { cn } from "@/lib/utils";

/** Marca local, servida diretamente pela pasta public. */
export function Logo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <img
        src="/images/brand-mark.png"
        alt="Lukas Tráfego Pro"
        width={64}
        height={64}
        loading={eager ? "eager" : "lazy"}
        {...(eager ? { fetchPriority: "high" as const } : {})}
        className="h-10 w-10 shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span className="text-[0.82rem] font-extrabold tracking-tight text-foreground">LUKAS</span>
        <span className="mt-1 text-[0.56rem] font-bold tracking-[0.13em] text-gold">TRÁFEGO PRO</span>
      </span>
    </span>
  );
}
