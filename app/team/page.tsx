const teamMembers = [
  {
    name: "Hannah Morales",
    role: "Founder & Lead Gift Curator",
    image: "/img-01.jpg",
    position: "object-top",
  },
  {
    name: "Devon Brooks",
    role: "Custom Design Specialist",
    image: "/img-02.jpg",
    position: "object-center",
  },
  {
    name: "Claire Lindqvist",
    role: "Client Experience & Packaging Lead",
    image: "/img-03.jpg",
    position: "object-center",
  },
];

export default function TeamPage() {
  return (
    <section className="flex flex-1 flex-col items-center justify-center py-6 text-center">
      <div className="w-full max-w-5xl">
        <h1 className="text-3xl font-bold tracking-tight text-[#013050]">
          Meet Our Team
        </h1>
        <p className="mt-2 text-stone-600">
          The people behind every custom keepsake at Laurus Personalized Gifts.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
          {teamMembers.map((member) => (
            <article
              key={member.name}
              className="flex w-64 flex-col items-center rounded-lg border border-stone-200 bg-white p-6 shadow-sm"
            >
              <img
                src={member.image}
                alt={member.name}
                className={`h-28 w-28 rounded-full object-cover ${member.position}`}
              />
              <h2 className="mt-4 text-lg font-semibold text-[#013050]">
                {member.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#2b6cb0]">
                {member.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}