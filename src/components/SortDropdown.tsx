"use client";

import { useState } from "react";
import Image from "next/image";

const options = ["Rating", "Number of pages", "Publisher year"];

export default function SortDropdown() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-4 rounded-lg bg-[#23be0a] px-10 py-3.5 text-lg font-semibold text-white"
      >
        {selected ?? "Sort By"}
        <Image
          src="/images/icons/chevron.svg"
          alt=""
          width={24}
          height={24}
          className={`transition-transform ${open ? "-rotate-90" : "rotate-90"}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full z-10 mt-1 w-[185px] rounded-lg bg-[#131313]/5 py-3 text-center">
          {options.map((option) => (
            <button
              key={option}
              onClick={() => {
                setSelected(option);
                setOpen(false);
              }}
              className="block w-full py-1.5 text-base text-[#131313]/80 hover:text-[#23be0a]"
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
