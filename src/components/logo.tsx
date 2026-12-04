import { Drop } from "./icons";
import { site } from "@/content/site";

/** Wordmark until Splash sends its logo (put it in public/assets/logo and swap this). */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Drop className={`h-7 w-7 ${light ? "text-foam" : "text-splash"}`} />
      <span className="flex flex-col leading-none">
        <span className="display text-2xl">{site.shortName}</span>
        <span className={`text-[0.7rem] font-semibold ${light ? "text-foam" : "text-ink-soft"}`}>Mobile car detailing</span>
      </span>
    </span>
  );
}
