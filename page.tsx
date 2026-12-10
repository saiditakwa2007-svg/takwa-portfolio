import fs from "node:fs";
import path from "node:path";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import Nav from "@/components/Nav";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import CopyLink from "@/components/CopyLink";
import { profile, timeline, skills, projects, activities, languages } from "@/data/profile";

// Checked at build time: add the file to /public and rebuild.
const has = (file: string) => fs.existsSync(path.join(process.cwd(), "public", file));
const socials = [
  { label: "LinkedIn", href: profile.linkedin, Icon: Linkedin },
  { label: "GitHub", href: profile.github, Icon: Github },
  { label: profile.email, href: `mailto:${profile.email}`, Icon: Mail },
];

function Socials() {
  return (
    <ul className="flex flex-wrap gap-6">
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a href={href} {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className="inline-flex items-center gap-2 break-all hover:text-gold">
            <Icon size={18} />{label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <div id="home" className="bg-navy text-ivory">
          <div className="mx-auto grid min-h-[85svh] max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-[1.5fr_1fr]">
            <div className="rise">
              <h1 className="text-6xl leading-none md:text-8xl">{profile.name}</h1>
              <p className="mt-6 text-xl text-gold">{profile.title} at {profile.school}</p>
              <p className="mt-4 max-w-xl text-lg text-ivory/80">I connect business questions with technology, through data, information systems and digital innovation.</p>
              <div className="mt-10 flex flex-wrap gap-4">
                <a href="#projects" className="btn btn-gold">Explore My Work <ArrowDown size={18} /></a>
                {has("cv.pdf")
                  ? <a href="/cv.pdf" download className="btn">Download My CV <Download size={18} /></a>
                  : <span aria-disabled="true" className="btn opacity-60">CV coming soon</span>}
              </div>
            </div>
            <div className="rise mx-auto w-64 md:w-full md:max-w-xs" style={{ animationDelay: ".2s" }}>
              <div className="aspect-[4/5] rounded-t-full border border-gold p-3">
                {has("profile.jpg")
                  ? <img src="/profile.jpg" alt={`Portrait of ${profile.name}`} className="h-full w-full rounded-t-full object-cover" />
                  : <div role="img" aria-label="Profile photo placeholder" className="grid h-full place-items-center rounded-t-full bg-ivory/10 font-display text-6xl text-gold">TS</div>}
              </div>
            </div>
          </div>
        </div>

        <Section id="about" title="About me">
          <p className="font-display text-2xl leading-snug md:text-3xl">I am a second-year Business Computing student at ESSECT, drawn to the space where technology, business and digital innovation meet.</p>
          <p className="mt-6 max-w-2xl">My studies combine programming and databases with an understanding of how organisations work. I aim to build my career in business analysis, data analysis, information systems, digital transformation or finance.</p>
          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-navy/20 pt-6 sm:grid-cols-4">
            {languages.map(([l, level]) => <div key={l}><dt className="font-display text-xl">{l}</dt><dd className="text-bronze">{level}</dd></div>)}
          </dl>
        </Section>

        <Section id="academics" title="Academic background">
          <ol className="border-l border-gold">
            {timeline.map((t) => (
              <li key={t.what} className="relative pb-10 pl-8 last:pb-0">
                <span className="absolute -left-1.5 top-2 size-3 rotate-45 bg-gold" />
                <p className="text-sm text-bronze">{t.when}</p>
                <h3 className="text-2xl">{t.what}</h3>
                <p className="mt-2 max-w-xl">{t.text}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="skills" title="Competencies" dark>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="border-t border-ivory/20 py-7 first:border-0 first:pt-0">
              <h3 className="text-2xl text-gold">{group}</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {items.map((s) => <li key={s} className="flex items-center gap-3"><span className="size-1.5 rotate-45 bg-gold" />{s}</li>)}
              </ul>
            </div>
          ))}
        </Section>

        <Section id="projects" title="Selected projects">
          <div className="space-y-6">
            {projects.map((p) => (
              <article key={p.name} className="border border-navy/15 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-gold">
                <h3 className="text-3xl">{p.name}</h3>
                <p className="mt-3 max-w-xl">{p.text}</p>
                <p className="mt-5 text-sm text-bronze">{p.tech.join(", ")}</p>
                {p.link
                  ? <a href={p.link} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 font-semibold underline decoration-gold underline-offset-4">View on GitHub <ArrowUpRight size={18} /></a>
                  : <p className="mt-5 text-sm opacity-70">Link coming soon</p>}
              </article>
            ))}
          </div>
        </Section>

        <Section id="activities" title="Beyond the classroom">
          <h3 className="text-3xl">Eco Finance Technology</h3>
          <p className="mt-3 max-w-xl">I am involved in this university club focused on finance and technology, taking part in:</p>
          <ul className="mt-6">
            {activities.map((a) => <li key={a} className="border-t border-navy/20 py-4 font-display text-xl">{a}</li>)}
          </ul>
        </Section>

        <Section id="contact" title="Let’s talk" dark>
          <p className="mb-8 max-w-xl">Recruiters, internship supervisors and collaborators, I would be glad to hear from you.</p>
          <div className="mb-10"><Socials /></div>
          <ContactForm />
        </Section>
      </main>
      <footer className="border-t border-gold/30 bg-navy text-ivory">
        <div className="mx-auto max-w-6xl space-y-6 px-6 py-10">
          <Socials />
          <div className="flex flex-wrap justify-between gap-4 text-sm">
            <p>© {new Date().getFullYear()} {profile.name}</p>
            <CopyLink />
            <a href="#home" className="hover:text-gold">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
