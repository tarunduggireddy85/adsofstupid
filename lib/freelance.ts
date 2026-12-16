/*
 * freelance.adsofstupid.com: client-facing content for app/freelance.
 * Every number matches lib/portfolio.ts (Meta Ads Manager
 * exports and Tharun's resume). Change a number there, change it here too.
 * Fees are not listed yet.
 */
import { PERSON } from "./portfolio";

export const FREELANCE_URL = "https://freelance.adsofstupid.com";

const WHATSAPP_NUMBER = PERSON.phoneHref.replace("tel:+", "");

export const wa = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

export const HELLO = wa("Hi Tharun, I saw your page and want more enquiries for my business.");

export interface Account {
  id: string;
  client: string;
  /** What the visitor would call their own business. */
  business: string;
  enquiries: number;
  /** Rupees per enquiry. */
  cost: number;
  story: string;
}

/* Cheapest enquiry first. */
export const ACCOUNTS: Account[] = [
  { id: "homestay", client: "Balaji Homestay", business: "Homestay", enquiries: 260, cost: 2.34, story: "Booking enquiries straight to WhatsApp. The whole campaign cost ₹609." },
  { id: "product", client: "Perfume bottle brand", business: "Product brand", enquiries: 224, cost: 4.13, story: "An engagement ad first, then a click-to-WhatsApp ad shown only to the people who reacted." },
  { id: "pg", client: "Nexa PG & co-living", business: "PG or co-living", enquiries: 1412, cost: 4.73, story: "Four click-to-WhatsApp campaigns to fill beds. The best one brought 856 enquiries on its own." },
  { id: "pg-calls", client: "Durga PG", business: "PG, with calls", enquiries: 206, cost: 8.23, story: "WhatsApp and call ads together, for people who would rather ring than type." },
  { id: "builder", client: "Shiv Nirman", business: "Builder or architect", enquiries: 903, cost: 21, story: "Nine campaigns for people planning a house, plus site reels I edited myself. One reel reached 379K views." },
  { id: "supplements", client: "MyVitaa", business: "Supplements brand", enquiries: 302, cost: 43, story: "Lead and engagement campaigns, with catalogue and customer-style video tests alongside." }
];

export const SERVICES = [
  { name: "WhatsApp enquiry ads", what: "Facebook and Instagram ads that open a chat with you. I set up the campaign, make the ads, and move the budget to whichever ad brings enquiries cheapest.", proof: "4,600+ enquiries started" },
  { name: "Reels and ad creatives", what: "Site reels, product ads and motion videos, scripted and edited by me.", proof: "379K views on one reel" },
  { name: "Website or online store", what: "A Shopify or Wix store you can update yourself, or a custom-built site.", proof: "5+ small businesses taken online" },
  { name: "Google Ads", what: "Search ads for people already looking for what you sell, and install campaigns for apps.", proof: "350+ app installs a day at ₹2–4 each" },
  { name: "SEO", what: "Technical fixes, page content and links, so you get found without paying for every click.", proof: "+30% organic traffic in six months" }
];

export const STEPS = [
  { title: "You message me", body: "Tell me what you sell, where you sell it, and a monthly ad budget you are comfortable with." },
  { title: "I send a plan and a price", body: "Which ads to run, what I need from you, and what my work costs. The ad budget is separate and goes to Meta or Google." },
  { title: "The ads go live", body: "You see what each enquiry costs. What works gets more budget and what doesn't gets switched off." }
];

export const SOURCE = "Source: Meta Ads Manager exports, Oct 2023 to Nov 2026. Past results, not a promise of yours.";
export const SPEC_NOTE = "The product ads are spec work: real brands, but I made the ads on my own, not on commission.";
