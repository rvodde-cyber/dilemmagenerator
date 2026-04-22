import { REFLECTION_QUESTIONS } from "@/lib/prompts";

type DilemmaCardProps = {
  story: string;
  imageUrl: string;
  createdAt?: string;
};

export function DilemmaCard({ story, imageUrl, createdAt }: DilemmaCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.45)]">
      {/* Using direct URL from DALL-E response; Next Image optimization is not required here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt="Gegenereerde illustratie van het dilemma"
        className="h-72 w-full object-cover sm:h-96"
      />
      <div className="space-y-6 p-6 sm:p-8">
        {createdAt ? (
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            Gegenereerd op {new Date(createdAt).toLocaleString("nl-NL")}
          </p>
        ) : null}
        <p className="text-base leading-8 text-slate-800">{story}</p>
        <div className="space-y-3 rounded-2xl bg-slate-50 p-5">
          {REFLECTION_QUESTIONS.map((question) => (
            <p key={question} className="text-sm font-medium text-slate-700">
              {question}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
