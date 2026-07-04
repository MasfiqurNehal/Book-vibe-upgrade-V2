export default function Tag({ label, hash = false }: { label: string; hash?: boolean }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#23be0a]/5 px-4 py-[7px] text-base font-medium text-[#23be0a]">
      {hash ? `#${label}` : label}
    </span>
  );
}
