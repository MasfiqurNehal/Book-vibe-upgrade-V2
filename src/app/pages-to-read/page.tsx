import Header from "@/components/Header";
import PagesChart from "@/components/PagesChart";
import { pagesToRead } from "@/lib/books";

export default function PagesToReadPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-8 pb-24 lg:px-[135px]">
        <PagesChart data={pagesToRead} />
      </main>
    </div>
  );
}
