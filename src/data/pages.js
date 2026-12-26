/**
 * Content for the four product pages, rendered by components/CategoryPage.
 * Item lists describe what each category usually includes. Ask the shop to
 * review them and remove anything it doesn’t sell.
 */
export const categoryPages = {
  stationery: {
    path: "/stationery",
    label: "Stationery",
    metaTitle: "Stationery Shop in Jangpura, New Delhi | Madaan Book Store",
    metaDescription:
      "Notebooks, registers, pens, pencils and art supplies at Madaan Book Store, Shiv Market, Jangpura. See the range and choose the right ruling and pen.",
    heading: "Stationery for school, work and making things",
    intro:
      "Notebooks and registers, pens and pencils, colours and craft paper. Here is what each section covers, with a short guide to choosing notebooks.",
    image: "/images/sketchbook-markers.jpg",
    alt: "Spiral sketchbook with a pile of markers on its cover",
    groups: [
      {
        id: "notebooks",
        title: "Notebooks & registers",
        text: "Pick by ruling first, then by size and page count. A thicker book lasts longer, but a thinner one is lighter in a school bag.",
        items: ["Single-line notebooks", "Four-line notebooks", "Square-line maths notebooks", "Unruled notebooks", "Long books", "Registers", "Spiral notebooks", "Diaries"],
      },
      {
        id: "pens",
        title: "Pens & writing supplies",
        text: "Ball pens dry quickly and suit everyday notes. Gel pens write darker with less pressure. Fountain pens are best on smoother paper that resists feathering.",
        items: ["Ball pens", "Gel pens", "Fountain pens & ink", "Pencils", "Mechanical pencils & leads", "Highlighters", "Whiteboard & permanent markers", "Erasers & sharpeners"],
      },
      {
        id: "art",
        title: "Art & craft supplies",
        text: "Match the paper to the colour. Watercolour needs a heavier sheet that resists buckling, while pencils and crayons work well on ordinary drawing paper.",
        items: ["Colour pencils", "Crayons & oil pastels", "Watercolours & poster colours", "Paint brushes", "Drawing books", "Chart paper", "Craft paper", "Glue & scissors"],
      },
    ],
    related: ["school-supplies", "office-supplies"],
  },
  books: {
    path: "/books",
    label: "Books",
    metaTitle: "Book Shop in Jangpura, Bhogal | Madaan Book Store",
    metaDescription:
      "Looking for school books, workbooks, guides or reference books near Bhogal? Visit Madaan Book Store in Shiv Market, Jangpura, New Delhi.",
    heading: "Books and educational materials",
    intro:
      "Textbooks, practice books and reference titles for students and general readers. Bring the exact details and it’s far easier to find the right edition.",
    image: "/images/book-stack.jpg",
    alt: "Stack of hardback and paperback books against a dark background",
    groups: [
      {
        id: "school-books",
        title: "School books",
        text: "Schools often name a specific publisher and edition. Bring the printed list so each title can be matched line by line.",
        items: ["Textbooks", "Workbooks", "Practice papers", "Grammar & composition", "Atlases", "Activity books"],
      },
      {
        id: "reference",
        title: "Reference & exam preparation",
        text: "For exam books, check the edition year against the current syllabus before you buy. An older edition may miss changes in the pattern.",
        items: ["Dictionaries", "Subject guides", "Question banks", "Sample papers", "General knowledge", "Competitive exam books"],
      },
      {
        id: "early-learning",
        title: "Early learning",
        text: "Short, sturdy books with large pictures suit first readers. Tracing and colouring books help build pencil control before writing begins.",
        items: ["Alphabet & number books", "Picture books", "Colouring books", "Tracing books", "Story books"],
      },
    ],
    related: ["school-supplies", "stationery"],
  },
  "school-supplies": {
    path: "/school-supplies",
    label: "School Supplies",
    metaTitle: "School Stationery Shop in Jangpura | Madaan Book Store",
    metaDescription:
      "School stationery in Jangpura: notebooks, geometry boxes, pencils, covers and project material. Use our back-to-school checklist before you visit.",
    heading: "School supplies, from first pencils to board exams",
    intro:
      "What a student needs changes with each stage. Use this page to plan one trip for the term, then keep the checklist for top-ups.",
    image: "/images/pencils-scattered.jpg",
    alt: "Coloured pencils scattered across a white surface",
    groups: [
      {
        id: "everyday",
        title: "Everyday classroom needs",
        text: "These run out first. Keeping a few spares at home saves a rushed trip on a school morning.",
        items: ["Pencils & pens", "Erasers & sharpeners", "Rulers", "Glue sticks", "Pencil boxes & pouches", "Notebooks"],
      },
      {
        id: "geometry",
        title: "Maths & geometry",
        text: "Check that the compass holds its position and the ruler markings are clear. Both matter more than the box they come in.",
        items: ["Geometry boxes", "Compasses", "Protractors & set squares", "Graph books", "Square-line notebooks", "Calculators"],
      },
      {
        id: "projects",
        title: "Projects & presentation",
        text: "Buy one extra sheet of chart paper for every project, in case the first attempt goes wrong the night before.",
        items: ["Chart paper", "Project files", "Colour pencils & sketch pens", "Book covers & labels", "Craft paper", "Practice maps"],
      },
    ],
    related: ["books", "stationery"],
  },
  "office-supplies": {
    path: "/office-supplies",
    label: "Office Supplies",
    metaTitle: "Office Stationery Shop in South Delhi | Madaan Book Store",
    metaDescription:
      "Files, registers, printer paper, pens and desk supplies for offices and shops around Jangpura, Bhogal and South Delhi. Visit Madaan Book Store.",
    heading: "Office supplies for desks, shops and home offices",
    intro:
      "Paper, files, pens and the small items that stop work when they run out. Plan your restock here before you visit the shop.",
    image: "/images/office-clips-pins.jpg",
    alt: "Binder clips, push pins and paper clips on a yellow surface",
    groups: [
      {
        id: "paper",
        title: "Paper & printing",
        text: "For everyday printing, 70 to 80 GSM paper is the usual choice. Go heavier for certificates, covers and anything that will be handled often.",
        items: ["A4 printer paper", "Legal-size paper", "Envelopes", "Letter pads", "Carbon paper", "Labels"],
      },
      {
        id: "filing",
        title: "Files & records",
        text: "Use box files for papers you add to all year, and slim folders for papers that travel. Label the spine, not only the cover.",
        items: ["Box files", "Lever arch files", "Clear folders", "Document folders", "Registers", "Cash & account books"],
      },
      {
        id: "desk",
        title: "Desk essentials",
        text: "Check which staple size your stapler takes before buying refills. It’s usually marked on the stapler or its box.",
        items: ["Staplers & staples", "Punching machines", "Paper & binder clips", "Sticky notes", "Tape & dispensers", "Stamp pads", "Pens & markers", "Calculators"],
      },
    ],
    related: ["stationery", "books"],
  },
};
