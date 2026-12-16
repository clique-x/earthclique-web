export default function HeroFallback() {
  return (
    <div
      aria-hidden
      className="absolute inset-0 overflow-hidden pointer-events-none"
    >
      <div
        className="absolute right-[-12%] top-1/2 h-[70vw] w-[70vw] max-h-[720px] max-w-[720px] -translate-y-1/2 rounded-full opacity-80 blur-[44px]"
        style={{
          background:
            "radial-gradient(circle at 32% 30%, rgba(232,180,74,0.7), rgba(204,107,62,0.32) 46%, rgba(14,13,11,0) 72%)",
        }}
      />
      <div
        className="absolute left-[-20%] bottom-[-10%] h-[55vw] w-[55vw] max-h-[520px] max-w-[520px] rounded-full opacity-50 blur-[60px]"
        style={{
          background:
            "radial-gradient(circle, rgba(157,176,126,0.22), rgba(14,13,11,0) 70%)",
        }}
      />
    </div>
  );
}
