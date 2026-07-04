import Header from "@/components/Header";
import SortDropdown from "@/components/SortDropdown";
import ShelfTabs from "@/components/ShelfTabs";
import { books } from "@/lib/books";

export default function ListedBooksPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-8 pb-24 lg:px-[135px]">
        <section className="flex items-center justify-center rounded-3xl bg-[#131313]/5 px-8 py-8">
          <h1 className="font-serif text-4xl font-bold text-[#131313]">Books</h1>
        </section>

        <div className="mt-10 flex justify-center">
          <SortDropdown />
        </div>

        <section className="mt-10">
          <ShelfTabs books={books} />
        </section>
      </main>
    </div>
  );
}
