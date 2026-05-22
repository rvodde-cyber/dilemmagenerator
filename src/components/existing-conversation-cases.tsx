import {
  CONVERSATION_CASES,
  FIXED_REFLECTION_QUESTIONS,
} from "@/lib/conversation-cards";

export function ExistingConversationCases() {
  return (
    <section className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone-500">
        Bestaande casuistiek
      </p>

      <div className="space-y-3">
        {CONVERSATION_CASES.map((caseItem) => (
          <details
            key={caseItem.id}
            className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition open:shadow-md"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 transition hover:bg-stone-50">
              <span className="font-serif text-lg font-semibold text-stone-950">
                {caseItem.title}
              </span>
              <span className="text-sm text-stone-500 transition group-open:rotate-180">
                v
              </span>
            </summary>

            <div className="space-y-4 px-5 pb-5">
              <p className="text-sm leading-7 text-stone-700">{caseItem.text}</p>
              <blockquote className="rounded-r-xl border-l-2 border-blue-300 bg-blue-50 px-4 py-3 font-serif text-base italic text-blue-800">
                {caseItem.question}
              </blockquote>
              <div className="flex flex-wrap gap-2">
                {caseItem.values.map((value) => (
                  <span
                    key={value}
                    className="rounded-full border border-black/10 bg-stone-100 px-3 py-1 text-xs font-medium text-stone-600"
                  >
                    {value}
                  </span>
                ))}
              </div>
              <p className="text-sm font-semibold text-stone-900">
                {FIXED_REFLECTION_QUESTIONS.join("  -  ")}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
