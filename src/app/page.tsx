import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import BookCard from "@/components/BookCard";
import { books } from "@/lib/books";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-8 pb-24 lg:px-[135px]">
        <section className="relative flex flex-col items-start gap-8 overflow-hidden rounded-3xl bg-[#131313]/5 px-8 py-16 md:flex-row md:items-center md:justify-between md:px-16">
          <div className="flex max-w-xl flex-col items-start gap-8">
            <h1 className="font-serif text-4xl font-bold leading-tight text-[#131313] md:text-[56px] md:leading-[84px]">
              Books to freshen up your bookshelf
            </h1>
            <Link
              href="/listed-books"
              className="rounded-lg bg-[#23be0a] px-7 py-[21px] text-xl font-bold text-white"
            >
              View The List
            </Link>
          </div>
          <div className="relative h-[280px] w-full max-w-[318px] shrink-0 md:h-[394px]">
            <Image
              src="/images/books/hero-dating-playbook.png"
              alt="The Dating Playbook for Men"
              fill
              className="object-contain"
              priority
            />
          </div>
        </section>

        <section className="mt-20 flex flex-col items-center gap-14">
          <h2 className="font-serif text-4xl font-bold text-[#131313]">Books</h2>
          <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {books.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
