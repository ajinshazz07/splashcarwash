import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { CtaBand, PageIntro } from "@/components/blocks";
import { about, site } from "@/content/site";

export const metadata: Metadata = pageMeta({
  title: `About Our Doorstep Car Wash in ${site.city}`,
  description: `The story behind ${site.name}: a doorstep car wash and detailing team in ${site.city}, the products we use and how we work.`,
  path: "/about/",
});

export default function About() {
  return (
    <>
      <PageIntro title="The car wash that comes to you" crumb={{ name: "About", path: "/about/" }}>
        {about.story.map((p) => (
          <p key={p} className="mt-4 first:mt-0">
            {p}
          </p>
        ))}
      </PageIntro>

      <section
        aria-labelledby="doorstep"
        className="mx-auto max-w-6xl px-5 py-12"
      >
        <h2 id="doorstep" className="heading text-3xl">
          Why at your doorstep
        </h2>
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {about.doorstep.map((d) => (
            <div key={d.title} className="card-lift panel rounded-[1.5rem] p-6">
              <h3 className="heading text-xl">{d.title}</h3>
              <p className="mt-2 text-ink-soft">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="kit"
        className="bg-panel"
      >
        <div className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_340px]">
            <div>
              <h2 id="kit" className="heading text-3xl">
                What we bring
              </h2>
              <p className="mt-3 max-w-2xl text-ink-soft">
                The products and equipment that go into every wash, and why we
                chose them.
              </p>
              <dl className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
                {about.equipment.map((e) => (
                  <div key={e.name}>
                    <dt className="heading text-lg">{e.name}</dt>
                    <dd className="mt-1 text-ink-soft">{e.why}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="wipe-in relative aspect-[2/3] overflow-hidden rounded-[1.75rem] bg-panel-2">
              <Image
                src="/assets/images/image3.jpeg"
                alt="Shampoo, wash mitts, brushes and microfibre towels laid out by the car"
                fill
                sizes="(min-width: 1024px) 340px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {about.team.length > 0 && (
        <section
          aria-labelledby="team"
          className="mx-auto max-w-6xl px-5 py-14"
        >
          <h2 id="team" className="heading text-3xl">
            The team
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {about.team.map((m) => (
              <li key={m.name} className="panel rounded-[1.5rem] p-6">
                <span aria-hidden="true" className="display grid h-14 w-14 place-items-center rounded-full bg-volt text-2xl text-rinse">{m.name.charAt(0)}</span>
                <p className="heading mt-4 text-lg break-words">{m.name}</p>
                <p className="text-ink-soft">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <CtaBand
        title="See it for yourself"
        text="Book one wash and judge the finish."
      />
    </>
  );
}
