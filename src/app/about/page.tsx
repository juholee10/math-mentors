import type { Metadata } from "next";
import { H2, PageHead, wrap } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "What Math Mentors is and who runs it.",
};

export default function AboutPage() {
  const team = site.team.filter((m) => m.name);

  return (
    <div className={wrap}>
      <PageHead title="About Math Mentors">
        <p>
          Math Mentors is a student-run volunteer group. We write math guides, notes and worked problems for other
          students. Our mission is to give every student clear math resources for free. You do not need an account, and
          an editor checks each post before it goes up.
        </p>
      </PageHead>

      <div className="max-w-[44rem]">
        <section aria-labelledby="team">
          <H2 id="team">Team</H2>
          {team.length > 0 ? (
            <dl className="mt-5 divide-y divide-ruling border-y border-ruling">
              {team.map((m) => (
                <div key={`${m.role}-${m.name}`} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
                  <dt className="font-display text-muted">{m.role}</dt>
                  <dd className="font-display font-semibold">{m.name}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-4 text-[1.02rem] leading-[1.7] text-muted">
              The editors and the faculty advisor will be listed here.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
