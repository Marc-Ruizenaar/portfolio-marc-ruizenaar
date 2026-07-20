export type PostContentBlock =
  | { type: 'p'; text: string }
  | { type: 'blockquote'; text: string };

export type PostBlock =
  | PostContentBlock
  | { type: 'h2'; text: string }
  | {
      type: 'tabs';
      tabs: { id: string; label: string; content: PostContentBlock[] }[];
    }
  | {
      type: 'contact';
      label?: string;
      heading?: string;
      text?: string;
    };

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readingTime: string;
  content: PostBlock[];
};

export const POSTS: Post[] = [
  {
    slug: 'how-to-cut-llm-token-costs',
    title: 'How to cut your LLM token bill by 60% without losing quality',
    date: '2026-07-16',
    excerpt:
      'Spending hundreds of euros a month on LLM tokens? Better prompts beat bigger models. Here is the workflow that worked for me.',
    tags: ['AI', 'Workflow', 'Productivity'],
    readingTime: '7 min read',
    content: [
      {
        type: 'p',
        text: 'Lately I keep seeing posts from developers who spend hundreds of euros a month on LLM tokens. They all ask the same thing: is it worth it?',
      },
      {
        type: 'p',
        text: "I'll admit it. A few months ago, I was doing the exact same thing. My token bills kept going up. I blamed the models for raising prices. The real problem was my workflow.",
      },
      {
        type: 'h2',
        text: 'The problem is not the model',
      },
      {
        type: 'p',
        text: "Let's be real. If you're throwing hundreds of euros at LLM costs, you probably need to check your prompts first.",
      },
      {
        type: 'p',
        text: 'Stop using the most expensive model to change a single line of CSS.',
      },
      {
        type: 'blockquote',
        text: 'A pricey model does not fix a bad prompt. It just makes a bad prompt cost more.',
      },
      {
        type: 'h2',
        text: 'Two halves of the bill',
      },
      {
        type: 'p',
        text: 'Token waste splits into two places.',
      },
      {
        type: 'p',
        text: 'Input tokens: you keep re-explaining your project because the model never learned your language.',
      },
      {
        type: 'p',
        text: 'Output tokens: the model opens with "Sure! Happy to help" and wraps one useful line in five filler sentences. You pay for all of it.',
      },
      {
        type: 'p',
        text: 'Fix one and you save a bit. Fix both and it starts to add up. That is the whole story behind my 60% drop.',
      },
      {
        type: 'h2',
        text: 'What I changed',
      },
      {
        type: 'p',
        text: 'I combined /grill-with-docs and /caveman and together they cut my tokes by about 60%. But not only that it improved my speed and the output got better too.',
      },
      {
        type: 'p',
        text: 'Here is how each one works.',
      },
      {
        type: 'tabs',
        tabs: [
          {
            id: 'grill-with-docs',
            label: '/grill-with-docs',
            content: [
              {
                type: 'p',
                text: '/grill-with-docs is built by [Matt Pocock](https://www.aihero.dev/), an educator, content creator and engineer. Most token waste does not come from one bad answer. It comes from the back and forth. You ask something, the model guesses what you mean. You correct it, it guesses again.',
              },
              {
                type: 'p',
                text: 'Each round costs input and output tokens. Most of that cost is the model re-learning your project from scratch.',
              },
              {
                type: 'p',
                text: '/grill-with-docs fixes that at the source. It reads your repo first, finds the words that actually matter, and asks you short, pointed questions until everything is clear. Then it writes that down in a file called CONTEXT.md.',
              },
              {
                type: 'p',
                text: 'The workflow has four steps: orient, mine, grill, write. Orient finds where context already lives, or creates the first CONTEXT.md. Mine searches the codebase for domain terms: type names, API fields, event names, user-facing copy. It looks for places where the same word means two different things.',
              },
              {
                type: 'p',
                text: 'Grill is the important part. The model asks one question at a time, tied to real evidence from your code. Not "what is an order?" but "in checkout.js you call this Purchase, and in billing you call it Order. Which word should we use everywhere?"',
              },
              {
                type: 'p',
                text: 'That sounds slow, but it is cheap compared to fixing wrong assumptions later. One clear answer now can save ten correction later.',
              },
            ],
          },
          {
            id: 'caveman',
            label: '/caveman',
            content: [
              {
                type: 'p',
                text: '/caveman is built by [Julius Brussee](https://github.com/JuliusBrussee/caveman/blob/main/README.md), a developer who built a tool that cuts output tokens by about 65%, without losing technical accuracy.',
              },
              {
                type: 'p',
                text: 'Normal mode opens with "Sure! I would be happy to help." Then it restates your question. Then it finally gets to the point. You pay for every word.',
              },
              {
                type: 'p',
                text: 'Caveman mode keeps the facts and drops all the chit-chat. Same technical content just fewer words.',
              },
              {
                type: 'p',
                text: 'Normal mode might say: "Sure! I would be happy to help. The issue you are experiencing is likely caused by a bug in the auth middleware, where the token expiry check uses less-than instead of less-than-or-equal." Caveman mode says: "Bug in auth middleware. Token expiry check use < not <=. Fix:"',
              },
              {
                type: 'p',
                text: 'Same diagnosis, same fix, roughly a third of the tokens.',
              },
              {
                type: 'p',
                text: '/caveman has two modes you pick when you run it: lite and full.',
              },
              {
                type: 'p',
                text: 'Lite still writes normal sentences. It just stops opening with "Sure! Happy to help" and cuts words like basically, actually, and I think. Good for day-to-day work when you want shorter replies that still read professional.',
              },
              {
                type: 'p',
                text: 'Full goes full caveman. It drops a and the and picks shorter words. Ask "why does my React component re-render?" and lite says: "Your component re-renders because you create a new object reference each render. Wrap it in useMemo." Full says: "New object ref each render. Inline object prop = new ref = re-render. Wrap in useMemo."',
              },
              {
                type: 'p',
                text: 'Same answer. Full costs fewer tokens. Switch with /caveman lite or /caveman full. Default is full, I do prefer to use lite for day-to-day work. But if you need to save a lot of tokens, full is the way to go.',
              },
            ],
          },
        ],
      },
      {
        type: 'h2',
        text: 'Why they work better together',
      },
      {
        type: 'p',
        text: '/grill-with-docs reduces the rounds of back and forth and makes sure the model knows your project inside out. /caveman reduces word count and makes the model answer shorter and more to the point. One fixes input quality over time and the other fixes output size on every reply.',
      },
      {
        type: 'p',
        text: 'Say you already have CONTEXT.md defining your terms. Caveman answers get even shorter because the model already knows what you mean.',
      },
      {
        type: 'h2',
        text: 'What you can learn from this',
      },
      {
        type: 'p',
        text: 'You do not need these exact skills. You need the ideas behind them.',
      },
      {
        type: 'p',
        text: 'Write down your project overview once, before you ask the model to build features. Ask one precise feature/change at a time. Pick canonical names and stick to them.',
      },
      {
        type: 'p',
        text: 'Then tell the model to answer short. No "Sure! Happy to help." opener. My girlfriend would say, "React like a Dutchman" directly to the point. The LLM can do the same.',
      },
      {
        type: 'p',
        text: 'Match the tool to the task. A CSS tweak does not need your most expensive model. Put time into creating a better workflow, this will save you time, frustration and money in the long run.',
      },
      {
        type: 'blockquote',
        text: 'Better prompts beat bigger models, every single time!',
      },
      {
        type: 'contact',
        label: 'Need a hand?',
        heading: "Let's chat",
        text: 'Stuck setting up your AI workflow? Want to talk through token costs or just say hi? I am happy to help or grab a virtual coffee.',
      },
    ],
  },
  {
    slug: 'delete-most-of-your-docs',
    title: 'You should delete most of your docs',
    date: '2026-07-18',
    excerpt:
      'Extra docs feel helpful for AI. But old docs lie. Here is what to delete, what to keep, and how to write code AI can read.',
    tags: ['AI', 'Workflow', 'Developer Experience'],
    readingTime: '6 min read',
    content: [
      {
        type: 'p',
        text: 'You ask your AI tool to change the checkout code. It reads ARCHITECTURE.md first. The doc says: orders live in the billing folder.',
      },
      {
        type: 'p',
        text: 'But someone moved orders to the commerce folder six months ago. Nobody updated the doc. AI makes the wrong change and you spend twenty minutes fixing it.',
      },
      {
        type: 'p',
        text: 'Sound familiar? You should delete most of your docs. Not every README, just the docs you trust more than your code (this is a subjective judgement).',
      },
      {
        type: 'h2',
        text: 'The problem is not "no docs at all"',
      },
      {
        type: 'p',
        text: 'You wrote those files to help AI, that is fine.',
      },
      {
        type: 'p',
        text: 'The mistake is this: the doc says one thing, the code says another. AI does not know which one is true.',
      },
      {
        type: 'p',
        text: 'Docs are just text files, they do not run, they do not get tested, so they get old fast. Your code changes every week, your doc stays the same, and soon you have a mismatch between the two.',
      },
      {
        type: 'blockquote',
        text: 'When the doc and the code do not match, AI has two answers and no way to pick the right one',
      },
      {
        type: 'h2',
        text: 'What you should delete',
      },
      {
        type: 'p',
        text: 'Delete docs that say the same thing as your code.',
      },
      {
        type: 'p',
        text: 'Long "how the app works" files. Folder guides that just list file names. Docs you wrote once and never updated.',
      },
      {
        type: 'p',
        text: 'Question yourself: could you fix this with a better function name instead of a doc? Then delete the doc and fix the code.',
      },
      {
        type: 'p',
        text: 'A good book to read about keeping your code clean and understandable is "Clean Code" by Robert C. Martin. It is a classic and a must-read for anyone who writes code.',
      },
      {
        type: 'h2',
        text: 'What you should keep',
      },
      {
        type: 'p',
        text: 'Most of the knowledge should live in your code. Clear names, small files, one job per file.',
      },
      {
        type: 'p',
        text: 'Keep a few docs for things code cannot say:',
      },
      {
        type: 'p',
        text: 'Decision notes: why you picked plan A and not plan B. A word list: in your app, is it Order, Purchase, or Cart? A short map: where is checkout, billing, and shipping in the repo?',
      },
      {
        type: 'p',
        text: 'These docs help AI move faster. They do not replace reading the code.',
      },
      {
        type: 'h2',
        text: 'What about CONTEXT.md?',
      },
      {
        type: 'p',
        text: 'In my post [How to cut your LLM token bill by 60% without losing quality](/blog/how-to-cut-llm-token-costs), I wrote about /grill-with-docs and CONTEXT.md. That sounds like the opposite advice. It is not.',
      },
      {
        type: 'p',
        text: 'Here is the difference. A bad doc tries to explain your whole app in words. CONTEXT.md only stores the things AI cannot guess from code alone.',
      },
      {
        type: 'p',
        text: '/grill-with-docs is a skill built by [Matt Pocock](https://www.aihero.dev/). You run it once (or when your project changes a lot). It reads your repo and looks for confusing spots. Same idea in three files? Different names for the same thing? Rules that live only in someone\'s head?',
      },
      {
        type: 'p',
        text: 'Then it asks you one short question at a time. Not ten questions in one message. Just one. You answer. It asks the next one.',
      },
      {
        type: 'p',
        text: 'Example: your app calls the same thing Order in one place and Purchase in another. Which word is correct? You pick one. It writes that down.',
      },
      {
        type: 'p',
        text: 'Another example: you chose Redis for caching and not Memcached. Why? You explain in one sentence. That goes in too.',
      },
      {
        type: 'p',
        text: 'All of this lands in one small file: CONTEXT.md. Think of it as a cheat sheet for AI. Your word list. Your big decisions. Not a copy of your folder tree.',
      },
      {
        type: 'p',
        text: 'Why does this help? Without it, AI guesses. You say "fix the order flow." It is not sure if you mean Order, Purchase, or Cart. It picks wrong. You correct it. That back and forth costs time and tokens.',
      },
      {
        type: 'p',
        text: 'With CONTEXT.md, AI reads your words once and stops guessing. Fewer wrong edits. Fewer "no, I meant the other file" messages.',
      },
      {
        type: 'p',
        text: 'You should use CONTEXT.md for words and decisions code cannot show. You should not use a huge ARCHITECTURE.md to replace reading your code.',
      },
      {
        type: 'blockquote',
        text: 'Better code beats better docs, every single time.',
      },
      {
        type: 'contact',
        label: 'Need help cleaning up?',
        heading: "Let's chat",
        text: 'Want help with docs, code structure, or AI workflows? Happy to help or grab a virtual coffee.',
      },
    ],
  },
];

export function getAllPosts(): Post[] {
  return [...POSTS].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getAllPostSlugs(): string[] {
  return POSTS.map((post) => post.slug);
}

export function formatPostDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(isoDate));
}
