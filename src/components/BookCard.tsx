import Image from "next/image";
import Link from "next/link";
import Tag from "./Tag";
import type { Book } from "@/lib/books";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link
      href={`/books/${book.id}`}
      className="flex w-full flex-col items-start gap-6 rounded-2xl border border-[#131313]/15 p-6 transition-shadow hover:shadow-md"
    >
      <div className="relative h-[230px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#f3f3f3]">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-contain p-6"
        />
      </div>

      <div className="flex w-full flex-col items-start gap-5">
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-start gap-3">
            {book.tags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>

          <div className="flex flex-col items-start">
            <p className="font-serif text-2xl font-bold text-[#131313]">{book.title}</p>
            <p className="mt-4 text-base font-medium text-[#131313]/80">By : {book.author}</p>
          </div>
        </div>

        <div className="h-px w-full border-t border-dashed border-[#131313]/15" />

        <div className="flex w-full items-start justify-between">
          <p className="text-base font-medium text-[#131313]/80">{book.genre}</p>
          <div className="flex items-center gap-2">
            <p className="text-base font-medium text-[#131313]/80">{book.rating.toFixed(2)}</p>
            <StarIcon />
          </div>
        </div>
      </div>
    </Link>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="size-6 shrink-0">
      <path
        d="M12 2.5l2.9 6.02 6.6.87-4.85 4.6 1.24 6.6L12 17.6l-5.89 3-1.24-6.6-4.85-4.6 6.6-.87L12 2.5z"
        stroke="#131313"
        strokeOpacity="0.6"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
