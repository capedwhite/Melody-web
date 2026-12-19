import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MelodyLogo } from "./melody-logo";

type AuthShellProps = {
  children: React.ReactNode;
  prompt: {
    text: string;
    href: string;
    label: string;
  };
};

export function AuthShell({ children, prompt }: AuthShellProps) {
  return (
    <div className="grid min-h-screen bg-[#fbf7f0] text-[#1c1c1c] lg:grid-cols-2">
      <section className="flex min-h-screen flex-col px-6 py-6 sm:px-10 lg:px-14">
        <MelodyLogo />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">
          {children}
        </div>
      </section>

      <aside className="relative min-h-72 bg-[#f4ecda] lg:sticky lg:top-0 lg:h-screen lg:min-h-screen">
        <div className="absolute top-6 right-6 text-sm text-[#6f6a62] sm:top-7 sm:right-8">
          {prompt.text}{" "}
          <Link
            href={prompt.href}
            className="inline-flex items-center gap-1 font-semibold text-[#e8892f] hover:text-[#d4761d]"
          >
            {prompt.label}
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
