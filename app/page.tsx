export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0f] px-6 text-center">
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none fixed -left-40 -top-40 h-[600px] w-[600px] rounded-full bg-[#7c5cfc] opacity-[0.15] blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-[#c85aef] opacity-[0.15] blur-[120px]"
      />

      <div className="relative z-10 max-w-lg">
        <h1 className="bg-gradient-to-br from-[#7c5cfc] to-[#c85aef] bg-clip-text text-5xl font-semibold tracking-tight text-transparent sm:text-6xl">
          otomogroove
        </h1>

        <div className="mx-auto my-6 h-px w-10 bg-gradient-to-r from-[#7c5cfc] to-[#c85aef]" />

        <p className="text-base font-light leading-relaxed text-[#6b6a7e]">
          Something new is on its way.
          <br />
          We&apos;re putting the finishing touches on it.
        </p>

        <span className="mt-8 inline-block rounded-full border border-[#7c5cfc]/30 bg-[#7c5cfc]/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-[#7c5cfc]">
          Coming Soon
        </span>
      </div>

      <footer className="fixed bottom-7 text-xs tracking-wide text-[#6b6a7e]">
        &copy; {new Date().getFullYear()} otomogroove
      </footer>
    </main>
  );
}
