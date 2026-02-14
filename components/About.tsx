import Image from "next/image";

const HEADLINE = "Capturing Moments, Preserving Memories.";

const BIO = `I am a visual storyteller dedicated to capturing the raw beauty of the world through my lens. With a keen eye for detail and a passion for natural light, my work explores the intersection of human emotion and the environments we inhabit. Whether it's a candid street portrait or a sprawling landscape, my goal is to create timeless images that resonate with authenticity.`;

const EXPERTISE = [
  "Portrait & Editorial Photography",
  "Landscape & Nature Exploration",
  "Event & Commercial Storytelling",
];

export function About() {
  return (
    <section
      id="about"
      className="border-t border-zinc-800/50 bg-[#0a0a0a] py-20 px-4"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-serif mb-14 text-center text-3xl font-light tracking-wide text-white md:text-4xl">
          About Me
        </h2>
        <div className="flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-16">
          <div className="order-2 relative h-72 w-72 shrink-0 overflow-hidden rounded-full border-2 border-white/80 md:order-1 md:h-80 md:w-80">
            <Image
              src="/profile.jpg"
              alt="Alhabib Hsseine — Photographer"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 288px, 320px"
              priority
            />
          </div>
          <div className="order-1 flex-1 space-y-6 md:order-2">
            <p className="font-serif text-xl leading-relaxed text-white md:text-2xl">
              {HEADLINE}
            </p>
            <p className="text-zinc-400 leading-relaxed">
              {BIO}
            </p>
            <div>
              <h3 className="mb-3 font-serif text-sm font-medium tracking-widest text-zinc-300">
                My Expertise
              </h3>
              <ul className="space-y-2 text-zinc-400">
                {EXPERTISE.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="h-px w-4 shrink-0 bg-zinc-600" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
