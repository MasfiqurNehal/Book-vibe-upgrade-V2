export type Book = {
  id: string;
  title: string;
  author: string;
  tags: string[];
  genre: string;
  category: string;
  rating: number;
  pages: number;
  publisher: string;
  publishedYear: number;
  cover: string;
  review: string;
  shelf: "read" | "wishlist";
};

export const books: Book[] = [
  {
    id: "why-do-you-hate-money",
    title: "Why Do You Hate Money?",
    author: "Joey Percia",
    tags: ["Young Adult", "Identity"],
    genre: "Fiction",
    category: "Classic",
    rating: 4.8,
    pages: 281,
    publisher: "J.B Lippincott & Co.",
    publishedYear: 1960,
    cover: "/images/books/why-do-you-hate-money.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing lectus. Morbi elementum a auctor erat diam tellus. Fermentum faucibus nulla enim ornare. Id neque neque pretium enim platea urna non dictum. Faucibus dignissim ridiculus nibh tristique massa non.",
    shelf: "read",
  },
  {
    id: "the-scholarship-monthly-planner",
    title: "The Scholarship Monthly Planner",
    author: "Awlad Hossain",
    tags: ["Young Adult", "Identity"],
    genre: "Non-Fiction",
    category: "Classic",
    rating: 4.5,
    pages: 192,
    publisher: "Scribner",
    publishedYear: 1924,
    cover: "/images/books/kindpng-4022054.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing lectus. Morbi elementum a auctor erat diam tellus. Fermentum faucibus nulla enim ornare.",
    shelf: "read",
  },
  {
    id: "the-lost-art-of-good-conversation",
    title: "The Lost Art of Good Conversation",
    author: "Sakyong Mipham",
    tags: ["Young Adult", "Identity"],
    genre: "Non-Fiction",
    category: "Classic",
    rating: 4.5,
    pages: 224,
    publisher: "Harmony Books",
    publishedYear: 2017,
    cover: "/images/books/kindpng-5624060.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing lectus.",
    shelf: "read",
  },
  {
    id: "annotated-texas-family-code",
    title: "Annotated Texas Family Code 2019",
    author: "State Bar of Texas",
    tags: ["Young Adult", "Identity"],
    genre: "Reference",
    category: "Classic",
    rating: 4.5,
    pages: 512,
    publisher: "Texas Family Law Foundation",
    publishedYear: 2019,
    cover: "/images/books/kindpng-81724.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac.",
    shelf: "read",
  },
  {
    id: "the-dating-playbook-for-men",
    title: "The Dating Playbook for Men",
    author: "Andrew Ferebee",
    tags: ["Young Adult", "Identity"],
    genre: "Self-Help",
    category: "Classic",
    rating: 4.5,
    pages: 264,
    publisher: "KnowledgeForMen",
    publishedYear: 2021,
    cover: "/images/books/hero-dating-playbook.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac. Nec accumsan euismod nulla adipiscing lectus. Morbi elementum a auctor erat diam tellus.",
    shelf: "wishlist",
  },
  {
    id: "why-do-you-hate-money-2",
    title: "Why Do You Hate Money?",
    author: "Joey Percia",
    tags: ["Young Adult", "Identity"],
    genre: "Fiction",
    category: "Classic",
    rating: 5.0,
    pages: 281,
    publisher: "Scribner",
    publishedYear: 1924,
    cover: "/images/books/why-do-you-hate-money.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac.",
    shelf: "wishlist",
  },
  {
    id: "the-scholarship-monthly-planner-2",
    title: "The Scholarship Monthly Planner",
    author: "Awlad Hossain",
    tags: ["Young Adult", "Identity"],
    genre: "Non-Fiction",
    category: "Classic",
    rating: 5.0,
    pages: 192,
    publisher: "Scribner",
    publishedYear: 1924,
    cover: "/images/books/kindpng-4022054.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac.",
    shelf: "wishlist",
  },
  {
    id: "the-lost-art-of-good-conversation-2",
    title: "The Lost Art of Good Conversation",
    author: "Sakyong Mipham",
    tags: ["Young Adult", "Identity"],
    genre: "Non-Fiction",
    category: "Classic",
    rating: 5.0,
    pages: 224,
    publisher: "Harmony Books",
    publishedYear: 2017,
    cover: "/images/books/kindpng-5624060.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac.",
    shelf: "read",
  },
  {
    id: "annotated-texas-family-code-2",
    title: "Annotated Texas Family Code 2019",
    author: "State Bar of Texas",
    tags: ["Young Adult", "Identity"],
    genre: "Reference",
    category: "Classic",
    rating: 5.0,
    pages: 512,
    publisher: "Texas Family Law Foundation",
    publishedYear: 2019,
    cover: "/images/books/kindpng-81724.png",
    review:
      "Sit amet consectetur. Interdum porta pulvinar non sit aliquam. Aenean pulvinar blandit vel non enim elementum penatibus pellentesque ac.",
    shelf: "read",
  },
];

export function getBookById(id: string) {
  return books.find((book) => book.id === id);
}

export type PagesToReadEntry = {
  title: string;
  pages: number;
  color: string;
};

export const pagesToRead: PagesToReadEntry[] = [
  { title: "The Great Gatsby", pages: 192, color: "#0085f6" },
  { title: "To kill a mocking bird", pages: 281, color: "#1fc98c" },
  { title: "1984", pages: 328, color: "#ffb020" },
  { title: "The Alchemist", pages: 177, color: "#ff7a30" },
  { title: "Pride and prejudice", pages: 279, color: "#ff3b30" },
];
