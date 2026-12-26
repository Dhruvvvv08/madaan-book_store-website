import { fullAddress, phoneDisplay } from "./business";

export const faqs = [
  {
    question: "Where is Madaan Book Store?",
    answer: `The shop is at ${fullAddress}. Use the Get Directions button to open the address in Google Maps.`,
  },
  {
    question: "What does the shop sell?",
    answer:
      "Books and educational materials, school stationery, office supplies, notebooks and registers, pens and writing supplies, and art and craft supplies.",
  },
  {
    question: "How do I find out if a particular item is in stock?",
    answer:
      `Call or send a WhatsApp message to ${phoneDisplay} before you visit. Stock changes through the year, so this website doesn’t show live availability or prices.`,
  },
  {
    question: "What should I bring when buying school books?",
    answer:
      "Bring the school’s printed book list. If you don’t have it, note the class, board, subject, exact title, publisher and edition year. Similar titles are easy to mix up.",
  },
  {
    question: "Can I order through this website?",
    answer:
      "No. The website is a guide to the range and how to reach us. Purchases are made at the shop.",
  },
];
