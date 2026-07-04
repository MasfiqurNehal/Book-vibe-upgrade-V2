import Image from "next/image";
import Link from "next/link";
import Tag from "./Tag";
import type { Book } from "@/lib/books";

export default function BookListItem({ book }: { book: Book }) {
  return (
    <div className="flex w-full flex-col gap-6 rounded-2xl border border-[#131313]/15 p-6 md:flex-row">
      <div className="relative h-[229px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#131313]/5 md:w-[230px]">
        <Image
          src={book.cover}
          alt={book.title}
          fill
          sizes="230px"
          className="object-contain p-6"
        />
      </div>

      <div className="flex w-full flex-col items-start gap-4">
        <div className="flex flex-col items-start">
          <p className="font-serif text-2xl font-bold text-[#131313]">{book.title}</p>
          <p className="mt-3 text-base font-medium text-[#131313]/80">By : {book.author}</p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <span className="text-base font-bold text-[#131313]">Tag</span>
          {book.tags.map((tag) => (
            <Tag key={tag} label={tag} hash />
          ))}
          <MetaItem icon="location" label={`Year of Publishing: ${book.publishedYear}`} muted={false} />
          <MetaItem icon="person" label={`Publisher: ${book.publisher}`} muted />
          <MetaItem icon="page" label={`Page ${book.pages}`} muted />
        </div>

        <div className="h-px w-full border-t border-dashed border-[#131313]/15" />

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-[#328eff]/15 px-5 py-[11px] text-base text-[#328eff]">
            Category: {book.category}
          </span>
          <span className="rounded-full bg-[#ffac33]/15 px-5 py-[11px] text-base text-[#ffac33]">
            Rating: {book.rating.toFixed(1)}
          </span>
          <Link
            href={`/books/${book.id}`}
            className="rounded-full bg-[#23be0a] px-5 py-[10px] text-lg font-medium text-white"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}

function MetaItem({
  icon,
  label,
  muted,
}: {
  icon: "location" | "person" | "page";
  label: string;
  muted: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-base ${
        muted ? "text-[#131313]/60" : "text-[#131313]/80"
      }`}
    >
      <Image src={`/images/icons/${icon}.svg`} alt="" width={24} height={24} />
      {label}
    </span>
  );
}
