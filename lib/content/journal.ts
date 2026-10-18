// Journal / Field Notes entries. Structured blocks so a CMS can replace this later.

export type JournalFormat = "Field Notes" | "Behind the Pieces" | "People in Composure";

export type JournalBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "h"; text: string }
  | { type: "image"; src: string; alt: string; width: number; height: number; caption?: string };

export interface JournalEntry {
  slug: string;
  title: string;
  format: JournalFormat;
  date: string;
  excerpt: string;
  cover: { src: string; alt: string; width: number; height: number };
  blocks: JournalBlock[];
  /** Product handles referenced by the entry. */
  products?: string[];
}

export const journal: JournalEntry[] = [
  {
    slug: "stillness-is-not-stagnation",
    title: "Stillness is not stagnation",
    format: "Field Notes",
    date: "2026-10-12",
    excerpt: "On the difference between standing still and standing firm — and why the quiet seasons matter.",
    cover: {
      src: "/models/library-reading-room.jpg",
      alt: "Model in a Composure tee reading alone at a table in a quiet library",
      width: 1200,
      height: 896,
    },
    blocks: [
      {
        type: "p",
        text: "There is a kind of stillness that looks like nothing is happening. From the outside it reads as hesitation. From the inside it is often the opposite: a decision not to react before you understand.",
      },
      {
        type: "p",
        text: "We tend to measure progress by motion — by announcements, launches, visible change. But a lot of the work that matters most is invisible for a long time. Learning a craft. Rebuilding after something falls apart. Working out what you actually want, rather than what you were told to want.",
      },
      { type: "quote", text: "Not every season of growth looks like progress." },
      {
        type: "p",
        text: "Composure is not the absence of movement. It is choosing where your movement comes from. Sometimes that means waiting. Sometimes it means starting again. Neither one means you have lost your way.",
      },
      { type: "h", text: "A note to keep" },
      {
        type: "p",
        text: "If this season feels slow, it might not be stagnation. It might be the part before anyone else can see it.",
      },
    ],
  },
  {
    slug: "behind-the-mark",
    title: "Behind the mark",
    format: "Behind the Pieces",
    date: "2026-10-06",
    excerpt: "Two triangles, and why every Composure graphic is drawn inside them.",
    cover: {
      src: "/products/photos/ball-hoodie-white-wall.jpg",
      alt: "Ball Collection Hoodie in White against a weathered wall, the mark on the back",
      width: 1024,
      height: 1024,
    },
    products: ["ballerina-chaos-line-hoodie", "ball-collection-hoodie", "apollo-tee", "the-crowd-tee"],
    blocks: [
      {
        type: "p",
        text: "The Composure mark is two right triangles: a large one, and a smaller one set just off its diagonal, following it. It appears on the woven label, on the keychains, and across the back of most of the range.",
      },
      { type: "h", text: "A frame, not a logo" },
      {
        type: "p",
        text: "Rather than placing a logo next to a graphic, the graphics live inside the mark. The Ballerina Chaos Line draws a dancer from one tangled, continuous line. The Ball Collection catches a player mid-drive. Apollo is engraved into it with his lyre. The Crowd fills it with a city street washed in red.",
      },
      { type: "quote", text: "A collection should communicate an idea or a feeling — not fill empty space." },
      { type: "h", text: "On the back" },
      {
        type: "p",
        text: "Most statements are printed on the back, often signed with the red Composure script. The front stays quiet — a single word on the chest. The idea is for the people behind you.",
      },
    ],
  },
  {
    slug: "people-in-composure-the-long-middle",
    title: "The long middle",
    format: "People in Composure",
    date: "2026-09-28",
    excerpt: "A conversation about the stretch between starting something and anyone noticing it.",
    cover: {
      src: "/models/group-five.jpg",
      alt: "Five people in Composure tees in a concrete hall",
      width: 2304,
      height: 1728,
    },
    blocks: [
      {
        type: "p",
        text: "People in Composure profiles people working towards something of their own. This first entry is a placeholder for a real conversation — the format we will use with collaborators, artists and customers.",
      },
      { type: "h", text: "What are you building?" },
      {
        type: "p",
        text: "Each profile opens with the work itself: what they make, where, and why it matters to them.",
      },
      { type: "h", text: "What does the middle feel like?" },
      {
        type: "p",
        text: "The part between the idea and the recognition. The doubts, the discipline, the days when nothing seems to move.",
      },
      { type: "quote", text: "You can be a work in progress and still stand firmly in who you are." },
      { type: "h", text: "What does composure mean to you?" },
      { type: "p", text: "Every profile ends with the same question, answered in their own words." },
    ],
  },
  {
    slug: "you-can-decide-what-happens-next",
    title: "You can decide what happens next",
    format: "Field Notes",
    date: "2026-09-15",
    excerpt: "Control, response and the small space between them.",
    cover: {
      src: "/models/garage-navy-back.jpg",
      alt: "Model in the Navy Find Your Purpose Tee, seen from behind, in a concrete garage",
      width: 1200,
      height: 896,
    },
    blocks: [
      {
        type: "p",
        text: "You cannot control everything that happens. Opinions arrive uninvited. Plans fail for reasons that have nothing to do with you.",
      },
      {
        type: "p",
        text: "But between what happens and what you do next, there is a small space. Composure lives there.",
      },
      { type: "quote", text: "You cannot control everything that happens. You can decide what happens next." },
      {
        type: "p",
        text: "It is not about suppressing the reaction. Feel it fully. Then choose the response you will still respect tomorrow.",
      },
    ],
  },
];

export const getEntry = (slug: string) => journal.find((e) => e.slug === slug);
