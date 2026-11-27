import Button from "../../components/button";

export default function ContactPage() {
  return (
    <section className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center space-y-6 py-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-[#2b6cb0]">
          Contact Us
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#013050]">
          Let&apos;s Create Something Special
        </h1>
        <p className="mt-2 text-stone-600">
          Have a custom gift idea or question? Reach out to us at{" "}
          <span className="font-medium text-[#013050]">
            hello@laurusgifts.example
          </span>
          .
        </p>
      </div>

      <form className="space-y-4 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-stone-700"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Your name"
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-900 focus:border-[#2b6cb0] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-stone-700"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@example.com"
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-900 focus:border-[#2b6cb0] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-stone-700"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Tell us about the occasion or personalized gift you have in mind..."
            className="mt-1 w-full rounded-md border border-stone-300 px-3 py-2 text-sm text-stone-900 focus:border-[#2b6cb0] focus:outline-none"
          />
        </div>

        <Button type="submit" variant="primary">
          Send Message
        </Button>
      </form>
    </section>
  );
}