export default function AboutPage() {
  return (
    <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center space-y-6 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2b6cb0]">
          About Us
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#013050] md:text-4xl">
          Personal Touches for Every Person
        </h1>
      </div>

      <p className="text-base leading-relaxed text-stone-600">
        At Laurus Personalized Gifts, we believe the best gifts feel like they
        were made just for them. Instead of settling for generic items off a
        shelf, we focus on intentional details, custom touches, and memorable
        keepsakes tailored to the people and moments that matter most.
      </p>

      <div className="grid gap-4 pt-2 sm:grid-cols-2">
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[#013050]">Our Mission</h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Make meaningful gift-giving effortless by pairing thoughtful curation
            with custom details that reflect the recipient&apos;s personality.
          </p>
        </div>
        <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-semibold text-[#013050]">
            What We Value
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-stone-600">
            Craftsmanship, warmth, and attention to detail—from the first
            idea to the final wrapped package.
          </p>
        </div>
      </div>
    </section>
  );
}