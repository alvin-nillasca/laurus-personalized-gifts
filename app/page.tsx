import Link from "next/link";
import Button from "../components/button";

export default function HomePage() {
  return (
    <section className="flex flex-1 flex-col items-start justify-center rounded-xl bg-[#2b6cb0]/10 p-8 md:p-12">
      <p className="text-xs font-semibold uppercase tracking-widest text-[#2b6cb0]">
        Laurus Personalized Gifts
      </p>
      <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#013050] md:text-5xl">
        Thoughtful, Personalized Gifts for Every Person
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600 md:text-lg">
        From custom keepsakes to meaningful everyday details, we help you turn
        special moments into gifts they will actually love.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/about">
          <Button variant="primary" className="px-6 py-3 text-base">
            Explore Gifts
          </Button>
        </Link>
        <Link href="/contact">
          <Button variant="secondary" className="px-6 py-3 text-base">
            Get in Touch
          </Button>
        </Link>
      </div>
    </section>
  );
}