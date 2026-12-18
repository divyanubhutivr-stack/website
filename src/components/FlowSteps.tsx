import { ArrowDown, ArrowRight } from "lucide-react";
import { Icon } from "./Icon";

/** Visual signage: numbered icon steps joined by arrows (horizontal on desktop, vertical on phones). */
export function FlowSteps({ steps, dark }: { steps: { icon: string; title: string; body: string }[]; dark?: boolean }) {
  return (
    <ol className="grid gap-3 lg:flex lg:items-stretch lg:gap-0">
      {steps.map((s, i) => (
        <li key={s.title} className="contents">
          <div className={`relative flex flex-1 gap-4 rounded-3xl p-5 lg:flex-col lg:gap-0 ${dark ? "border border-white/10 bg-white/5" : "card"}`}>
            <div className="relative h-12 w-12 shrink-0">
              <span className={`grid h-12 w-12 place-items-center rounded-2xl ${dark ? "bg-saffron-500 text-white" : "bg-plum-500 text-white"}`}>
                <Icon name={s.icon} />
              </span>
              <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gold-400 text-[11px] font-bold text-plum-900">{i + 1}</span>
            </div>
            <div className="lg:mt-4">
              <h3 className={`font-semibold leading-snug ${dark ? "text-white" : "text-plum-700"}`}>{s.title}</h3>
              <p className={`mt-1 text-sm leading-relaxed ${dark ? "text-white/65" : "text-ink/60"}`}>{s.body}</p>
            </div>
          </div>
          {i < steps.length - 1 && (
            <span className={`grid place-items-center lg:w-8 ${dark ? "text-saffron-400" : "text-saffron-500"}`} aria-hidden>
              <ArrowDown size={18} className="lg:hidden" />
              <ArrowRight size={18} className="hidden lg:block" />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
