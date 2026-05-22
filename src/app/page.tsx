import { ExistingConversationCases } from "@/components/existing-conversation-cases";
import { ConversationCardMaker } from "@/components/conversation-card-maker";
import { MakerHeader } from "@/components/maker-header";

export default function Home() {
  return (
    <>
      <MakerHeader />
      <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <section className="mb-8 space-y-4">
          <p className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-stone-500 shadow-sm">
            Moreel beraad in kaartvorm
          </p>
          <div className="grid gap-4 lg:grid-cols-[1fr_0.72fr] lg:items-end">
            <h2 className="max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight text-stone-950 sm:text-5xl">
              Maak prikkelende gesprekskaarten voor ETZ of algemene dilemma&apos;s.
            </h2>
            <p className="text-base leading-8 text-stone-600">
              Een schaalbare Next.js-app met server-side AI-generatie, herbruikbare
              casusdata en een rustige, zakelijke interface voor reflectie en
              moreel beraad.
            </p>
          </div>
        </section>

        <section className="space-y-8">
          <ConversationCardMaker />
          <ExistingConversationCases />
        </section>
      </main>
    </>
  );
}
