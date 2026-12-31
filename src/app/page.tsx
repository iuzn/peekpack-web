import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

function DownloadLink() {
  return (
    <a
      href="https://apps.apple.com/app/id6751173624"
      className="inline-block rounded-xl ring-1 ring-white/50 transition-transform hover:scale-105 focus-visible:outline-offset-4 motion-reduce:transform-none"
    >
      <Image
        src="/images/app-store.svg"
        width={162}
        height={54}
        alt="Download PeekPack on the App Store"
      />
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fff8eb] text-[#422617] dark:bg-[#211913] dark:text-[#fff3de]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-3 text-xl font-bold tracking-tight">
          <Image src="/images/logo.png" alt="" width={40} height={40} className="rounded-xl" />
          PeekPack
        </div>
        <ThemeToggle />
      </header>

      <main className="mx-auto max-w-6xl px-6">
        <section className="grid items-center gap-10 py-8 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div className="text-center lg:text-left">
            <h1 className="text-balance text-5xl font-extrabold leading-[1.03] tracking-tight sm:text-7xl">
              Can you get the lid to close?
            </h1>
            <p className="mx-auto my-6 max-w-md text-lg leading-relaxed lg:mx-0">
              Help the Ada family move to a house by the sea. Fit everything
              under the rim, then find a home for every last jar and book.
            </p>
            <DownloadLink />
            <p className="mt-3 text-sm">Free on iPhone · Optional one-time ad removal</p>
          </div>
          <div className="mx-auto grid w-full max-w-md grid-cols-2 items-center py-4">
            <Image
              src="/images/packing.webp"
              alt="Sorting toiletries and clocks into two open moving boxes"
              width={660}
              height={1216}
              priority
              className="-rotate-6 rounded-3xl shadow-xl"
            />
            <Image
              src="/images/unpacking.webp"
              alt="Unpacking groceries into the fridge in the new house"
              width={660}
              height={1216}
              priority
              className="rotate-6 rounded-3xl shadow-xl"
            />
          </div>
        </section>

        <section className="my-10 grid items-center gap-8 rounded-[2rem] bg-[#f5e5cc] px-6 py-10 sm:grid-cols-[1fr_2fr] sm:px-12 dark:bg-[#37291e]">
          <Image
            src="/images/books.webp"
            alt="Peek watching the last few books go on the shelf"
            width={660}
            height={1216}
            className="mx-auto w-44 rounded-2xl shadow-lg sm:w-52"
          />
          <div className="max-w-lg space-y-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">360 puzzles. Take your time.</h2>
            <p className="leading-relaxed">
              Pack the old flat in 200 levels. Check what comes next before
              you drop each item. Leave enough room for the awkward ones.
            </p>
            <p className="leading-relaxed">
              Then unpack across 160 levels. Pair the shoes, fill the shelves
              and try for three stars. There are no timers or lives to run out of.
            </p>
            <p className="text-sm">Short ads appear between levels. One purchase removes them for good.</p>
            <DownloadLink />
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-wrap justify-between gap-5 px-6 pb-10 text-sm">
        <a href="https://x.com/ibrahimuzn" className="hover:underline">Ibrahim Uzun</a>
        <nav className="flex flex-wrap gap-5" aria-label="Legal">
          <Link href="/privacy-policy" className="hover:underline">Privacy Policy</Link>
          <Link href="/terms" className="hover:underline">Terms of Service</Link>
        </nav>
      </footer>
    </div>
  );
}
