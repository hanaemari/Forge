import type { Insight } from "@/lib/types";

/**
 * What each contributor says about how they actually do the work.
 *
 * Recognition-based on purpose: the worker picks a question rather than
 * composing one, and the answer is specific enough to change how they start.
 * This is the whole "don't start from zero" mechanic — no messaging involved.
 */
export const INSIGHTS: Record<string, Insight[]> = {
  "c-andre": [
    {
      question: "What did you look for first?",
      answer:
        "I separated factual errors from tone problems before judging anything. Once those are two different piles, the batch gets much easier to review consistently.",
    },
    {
      question: "What was harder than expected?",
      answer:
        "Staying consistent. By item twelve I was being stricter than I'd been at item two, so I started writing my own reasons down and re-reading them every few items.",
    },
    {
      question: "How did you organize the work?",
      answer:
        "Two passes. First pass I only flagged, no labels. Second pass I labelled the flags, which meant I was comparing them against each other instead of against nothing.",
    },
    {
      question: "What would you do differently?",
      answer:
        "I'd stop trying to fix the bad replies. Nobody asked for a rewrite — the useful output is 'this would upset a real customer, and here's why'.",
    },
  ],
  "c-luis": [
    {
      question: "What did you look for first?",
      answer:
        "Where the same information gets typed in twice. That's almost always where the process is quietly broken, and it's the easiest thing to prove.",
    },
    {
      question: "What was harder than expected?",
      answer:
        "People describe the process they're supposed to follow, not the one they use. I had to watch a shift before the documentation was worth anything.",
    },
    {
      question: "How did you organize the work?",
      answer:
        "One line per handoff — who hands what to whom, and what breaks if it's late. Everything else is detail you can add after.",
    },
    {
      question: "What would you do differently?",
      answer:
        "Ask what the owner is planning to change before I map anything. I documented three steps in detail that got deleted the week after.",
    },
  ],
  "c-priya": [
    {
      question: "What did you look for first?",
      answer:
        "The complaint that shows up in three different wordings. That's one problem wearing three hats, and it's usually the one worth writing up.",
    },
    {
      question: "What was harder than expected?",
      answer:
        "Not deciding the themes in advance. I had four buckets in my head before I read anything, and two of them turned out not to exist.",
    },
    {
      question: "How did you organize the work?",
      answer:
        "Read everything once with no sorting at all, then sort on the second pass. Sorting while reading locks you into the first few items you saw.",
    },
    {
      question: "What would you do differently?",
      answer:
        "Keep the exact quotes. A summary of a complaint is easy to argue with; the customer's own sentence isn't.",
    },
  ],
  "c-wes": [
    {
      question: "What did you look for first?",
      answer:
        "Anything impossible rather than anything wrong — deliveries before pickups, dates in the future. Impossible is fast to spot and never a judgement call.",
    },
    {
      question: "What was harder than expected?",
      answer:
        "Duplicates that aren't identical. Trailing spaces and capital letters hide them, so I normalize the column before I trust any dedupe.",
    },
    {
      question: "How did you organize the work?",
      answer:
        "Sort by the column I'm checking. Problems cluster once things are next to each other, and you stop scanning row by row.",
    },
    {
      question: "What would you do differently?",
      answer:
        "Write down what I fixed as I went. I cleaned 1,400 rows and then couldn't tell the owner what had actually been wrong with them.",
    },
  ],
};

export function insightsFor(contributorId: string): Insight[] {
  return INSIGHTS[contributorId] ?? [];
}
