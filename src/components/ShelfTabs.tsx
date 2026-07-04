"use client";

import { useState } from "react";
import BookListItem from "./BookListItem";
import type { Book } from "@/lib/books";

export default function ShelfTabs({ books }: { books: Book[] }) {
  const [tab, setTab] = useState<"read" | "wishlist">("read");
  const filtered = books.filter((book) => book.shelf === tab);

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex w-full border-b border-[#131313]/15">
        <TabButton active={tab === "read"} onClick={() => setTab("read")}>
          Read Books
        </TabButton>
        <TabButton active={tab === "wishlist"} onClick={() => setTab("wishlist")}>
          Wishlist Books
        </TabButton>
      </div>

      <div className="flex flex-col gap-6">
        {filtered.map((book) => (
          <BookListItem key={book.id} book={book} />
        ))}
      </div>
    </div>
  );
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-6 py-3.5 text-lg ${
        active
          ? "border-b-2 border-[#131313] font-semibold text-[#131313]"
          : "text-[#131313]/50"
      }`}
    >
      {children}
    </button>
  );
}
