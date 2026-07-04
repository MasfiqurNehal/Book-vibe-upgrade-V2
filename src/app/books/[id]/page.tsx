import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import Tag from "@/components/Tag";
import { books, getBookById } from "@/lib/books";

export function generateStaticParams() {
  return books.map((book) => ({ id: book.id }));
}

export default async function BookDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const book = getBookById(id);

  if (!book) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-8 pb-24 lg:px-[135px]">
        <div className="flex flex-col gap-14 lg:flex-row">
          <div className="relative h-[450px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#131313]/5 lg:h-[711px] lg:w-[573px]">
            <Image
              src={book.cover}
              alt={book.title}
              fill
              className="object-contain p-12"
              priority
            />
          </div>

          <div className="flex w-full flex-col items-start gap-6">
            <div>
              <h1 className="font-serif text-3xl font-bold text-[#131313] md:text-[40px]">
                {book.title}
              </h1>
              <p className="mt-3 text-xl font-medium text-[#131313]/80">By : {book.author}</p>
            </div>

            <div className="h-px w-full border-t border-[#131313]/15" />

            <p className="text-xl text-[#131313]/80">{book.genre}</p>

            <div className="h-px w-full border-t border-[#131313]/15" />

            <p className="text-base leading-[26px] text-[#131313]/70">
              <span className="font-bold text-[#131313]">Review : </span>
              {book.review}
            </p>

            <div className="flex items-center gap-4">
              <span className="text-base font-bold text-[#131313]">Tag</span>
              {book.tags.map((tag) => (
                <Tag key={tag} label={tag} hash />
              ))}
            </div>

            <div className="h-px w-full border-t border-[#131313]/15" />

            <div className="grid grid-cols-[auto_1fr] gap-x-10 gap-y-3 text-base">
              <span className="text-[#131313]/70">Number of Pages:</span>
              <span className="font-semibold text-[#131313]">{book.pages}</span>
              <span className="text-[#131313]/70">Publisher:</span>
              <span className="font-semibold text-[#131313]">{book.publisher}</span>
              <span className="text-[#131313]/70">Year of Publishing:</span>
              <span className="font-semibold text-[#131313]">{book.publishedYear}</span>
              <span className="text-[#131313]/70">Rating:</span>
              <span className="font-semibold text-[#131313]">{book.rating.toFixed(1)}</span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button className="rounded-lg border border-[#131313]/30 px-7 py-[18px] text-lg font-semibold text-[#131313]">
                Read
              </button>
              <button className="rounded-lg bg-[#50b1c9] px-7 py-[18px] text-lg font-semibold text-white">
                Wishlist
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
