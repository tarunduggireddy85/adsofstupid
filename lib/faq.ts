/*
 * Pull a post's FAQ section out of its markdown so the article page can emit
 * FAQPage schema.
 *
 * Deliberately scoped to a real FAQ section rather than "any heading ending in
 * a question mark". The existing posts prove why: google-ads-vs-meta-ads-india
 * has eight question-form headings, but one of them is "## Want someone to
 * build this for you?", a call to action sitting after the FAQ block. Grabbing
 * every "?" heading would publish that as a question-and-answer pair.
 *
 * The rule: find a level-2 FAQ heading, take the level-3 headings under it, and
 * stop at the next level-2. Writers get schema by writing a normal FAQ section,
 * with no extra admin field to remember.
 */

export type Faq = { question: string; answer: string };

const FAQ_SECTION = /^##\s+(frequently asked questions|faqs?|q\s*&\s*a|questions|common questions)\s*$/i;
const H2 = /^##\s+(?!#)/;
const H3 = /^###\s+(?!#)/;

/** Strip inline markdown so the schema carries clean text, not asterisks. */
function plain(text: string) {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/\*(.+?)\*/g, "$1")
    .replace(/_(.+?)_/g, "$1")
    .replace(/`(.+?)`/g, "$1")
    .replace(/\[(.+?)\]\((.+?)\)/g, "$1")
    .trim();
}

export function extractFaqs(content: string): Faq[] {
  const lines = content.split("\n");

  const start = lines.findIndex((l) => FAQ_SECTION.test(l.trim()));
  if (start === -1) return [];

  const faqs: Faq[] = [];
  let question: string | null = null;
  let answer: string[] = [];

  const flush = () => {
    if (!question) return;
    const text = plain(answer.join(" ").replace(/\s+/g, " "));
    // An empty or one-word answer is a formatting accident, not an FAQ.
    if (text.split(/\s+/).length >= 3) faqs.push({ question, answer: text });
    question = null;
    answer = [];
  };

  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];

    // A new level-2 heading ends the FAQ section.
    if (H2.test(line)) break;

    if (H3.test(line)) {
      flush();
      question = plain(line.replace(/^###\s+/, ""));
      continue;
    }

    if (question && line.trim()) answer.push(line.trim());
  }
  flush();

  return faqs;
}
