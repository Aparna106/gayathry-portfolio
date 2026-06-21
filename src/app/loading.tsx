export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-rich-black">
      <div className="text-center">
        <p className="font-serif text-2xl uppercase tracking-[0.2em] text-ivory animate-pulse">
          Gayathry K Menon
        </p>
        <div className="mx-auto mt-8 h-px w-32 overflow-hidden bg-charcoal">
          <div className="h-full w-full origin-left animate-[loading_1.2s_ease-in-out_infinite] bg-gold" />
        </div>
      </div>
    </div>
  );
}
