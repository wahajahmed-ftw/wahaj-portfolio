import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowUpRightIcon, LockSimpleIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";

type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
};

type FrameProps = Shot & {
  /** What the address bar says. */
  label: ReactNode;
  /** Which login the app sits behind. Adds the lock and the dark-band shadow. */
  login?: string;
  madeUpData?: boolean;
};

/**
 * The dark half's screenshots are small and arrive together, so fetch them in
 * the background on page load instead of popping in on scroll.
 */
const background = { loading: "eager", fetchPriority: "low" } as const;

/**
 * A screenshot in a browser window. The chrome sizes itself to its own width
 * through a container query, so the same frame works as a hero and a thumbnail.
 */
function Frame({ label, login, madeUpData, className, alt, ...shot }: FrameProps) {
  return (
    <div className="@container">
      <div
        className={`overflow-hidden rounded-edge border-2 border-ink bg-white shadow-[6px_6px_0] @2xs:shadow-[10px_10px_0] ${
          login ? "shadow-blue" : "shadow-bluesoft"
        }`}
      >
        <div className="flex items-center gap-2 border-b-2 border-ink px-2.5 py-1.5 font-mono text-[10.5px] leading-[1.3] tracking-[-0.02em] text-muted @2xs:gap-2.5 @2xs:px-3 @2xs:py-[9px] @2xs:text-xs @2xs:leading-[1.3]">
          <span aria-hidden className="flex gap-1 *:size-1.5 *:rounded-full @2xs:gap-[5px] @2xs:*:size-2">
            <span className="bg-ink/25" />
            <span className="bg-ink/50" />
            <span className="bg-ink" />
          </span>
          {login && <LockSimpleIcon aria-hidden size={13} weight="bold" className="-mr-1 shrink-0" />}
          {/* One line tall: the login note wraps out of sight when it does not fit. */}
          <span className="flex h-[1.3em] min-w-0 flex-1 flex-wrap gap-x-[1ch] overflow-hidden whitespace-nowrap">
            <span>{label}</span>
            {login && <span>/ {login}</span>}
          </span>
          {madeUpData && <span className="shrink-0">made-up data</span>}
        </div>
        <Image
          {...shot}
          {...(login && background)}
          alt={alt}
          className={`w-full object-cover ${className ?? ""}`}
        />
      </div>
    </div>
  );
}

/** A detail lifted out of the screenshot behind it. */
function CloseUp({ className, alt, ...shot }: Shot) {
  return (
    <Image
      {...shot}
      {...background}
      alt={alt}
      className={`rounded-edge border-2 border-ink bg-white shadow-[6px_6px_0] shadow-red ${className ?? ""}`}
    />
  );
}

type CaptionProps = {
  name: string;
  body: string[];
  big?: boolean;
  dark?: boolean;
  stack?: string;
  link?: { href: string; text: string };
  className?: string;
};

function Caption({ name, body, big, dark, stack, link, className }: CaptionProps) {
  const tone = dark ? "text-bandmuted" : "text-muted";
  return (
    <div className={className}>
      <h3 className={`text-sub ${big ? "text-[1.625rem]" : "text-[1.25rem]"}`}>{name}</h3>
      <div className={`mt-[7px] grid max-w-[58ch] gap-2.5 text-[0.9375rem] leading-[1.55] ${tone}`}>
        {body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {stack && <p className={`mt-2.5 font-mono text-[12.5px] leading-normal ${tone}`}>{stack}</p>}
      {link && (
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${link.text}: ${name}`}
          className="mt-1 inline-flex min-h-11 items-center gap-[7px] text-small font-semibold underline decoration-blue decoration-2 underline-offset-4"
        >
          {link.text}
          <ArrowUpRightIcon aria-hidden size={16} weight="bold" />
        </a>
      )}
    </div>
  );
}

type HeadProps = { kicker: string; title: string; intro: ReactNode; dark?: boolean };

function Head({ kicker, title, intro, dark }: HeadProps) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
      <div>
        <p className={`font-mono text-small ${dark ? "text-bluesoft" : "text-blue"}`}>{kicker}</p>
        <h2 className="mt-2 text-title">{title}</h2>
      </div>
      <p className={`max-w-[46ch] text-body ${dark ? "text-bandmuted" : "text-muted"}`}>{intro}</p>
    </Reveal>
  );
}

/**
 * The evidence you can look at, before the case files you have to read. Light
 * half: live sites with links. Dark half: the apps behind a login, shown as
 * screenshots. Source order is the phone order; the desktop columns come from
 * row spans, with the slack pushed into the flexible row.
 */
export function Work() {
  return (
    <>
      <section className="py-section-tinted">
        <div id="work" className="shell scroll-mt-24">
          <Head
            kicker="selected work"
            title="Things I've worked on"
            intro="These four are live, so go and have a look around."
          />

          <div className="mt-9 grid gap-x-8 gap-y-11 md:mt-12 md:grid-cols-2 lg:grid-cols-[632fr_420fr] lg:grid-rows-[auto_1fr_auto] lg:gap-x-12 lg:gap-y-8">
            <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
              <article>
                <div className="relative">
                  <Frame
                    label="hawthorne-foundation.org"
                    src="/work/hawthorne-desktop.webp"
                    width={1920}
                    height={1200}
                    alt="Hawthorne Foundation home page, mountains in autumn"
                    sizes="(min-width: 1024px) 695px, 100vw"
                    className="aspect-[16/10.5] object-top md:aspect-[16/11]"
                  />
                  <span className="stamp absolute -bottom-5 left-3 md:left-[22px]">designed + built</span>
                  <Image
                    src="/work/hawthorne-phone.webp"
                    width={780}
                    height={1688}
                    alt="Hawthorne Foundation on a phone"
                    sizes="(min-width: 640px) 138px, 24vw"
                    className="absolute -right-1.5 -bottom-[30px] w-[24%] max-w-[138px] rounded-[14px] border-2 border-ink bg-white shadow-[6px_6px_0] shadow-redsoft md:-right-3 md:-bottom-[34px] lg:-right-[22px]"
                  />
                </div>
                <Caption
                  big
                  className="mt-[46px]"
                  name="Hawthorne Foundation"
                  body={[
                    "A youth mental health foundation in Steamboat Springs, Colorado. I designed and built the whole site, including the dial that walks you through nine personality patterns.",
                  ]}
                  link={{ href: "https://www.hawthorne-foundation.org/", text: "Visit site" }}
                />
              </article>
            </Reveal>

            <Reveal>
              <article>
                <Frame
                  label="channel-dynamics.com"
                  src="/work/channel-dynamics.webp"
                  width={1920}
                  height={983}
                  alt="Channel Dynamics home page"
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 48vw, 100vw"
                />
                <Caption
                  className="mt-6"
                  name="Channel Dynamics"
                  body={[
                    "A research firm that works with institutional investors. I designed their site, built it, and did the SEO and performance work.",
                  ]}
                  link={{ href: "https://www.channel-dynamics.com/", text: "Visit site" }}
                />
              </article>
            </Reveal>

            <Reveal className="lg:row-span-2">
              <article className="grid grid-cols-[128px_1fr] gap-x-[22px] md:block">
                <Frame
                  label={
                    <>
                      <span className="@3xs:hidden">tne</span>
                      <span className="hidden @3xs:inline">portal.thenetworkeffect.io</span>
                    </>
                  }
                  src="/work/tne-application.webp"
                  width={1920}
                  height={1200}
                  alt="The Network Effect expert application form"
                  sizes="(min-width: 1024px) 420px, (min-width: 768px) 48vw, 165px"
                  className="aspect-[16/13] object-right md:aspect-[1920/983] md:object-[center_60%]"
                />
                <Caption
                  className="-mt-[3px] md:mt-6"
                  name="TNE expert application"
                  body={[
                    "How industry experts join The Network Effect. We turned eight old sign-up links into one application. You can save it and finish later, and the training and agreement are built in.",
                  ]}
                  link={{ href: "https://portal.thenetworkeffect.io/sign-up", text: "See the form" }}
                />
              </article>
            </Reveal>

            <Reveal className="md:col-span-2 lg:col-span-1">
              <article className="grid grid-cols-[128px_1fr] gap-x-[22px] md:grid-cols-[268fr_332fr] md:items-center md:gap-x-8">
                <Frame
                  label={
                    <>
                      volmatica<span className="hidden @[13rem]:inline">.com</span>
                    </>
                  }
                  src="/work/volmatica.webp"
                  width={1920}
                  height={1200}
                  alt="Volmatica home page"
                  sizes="(min-width: 1024px) 268px, (min-width: 768px) 42vw, 165px"
                  className="aspect-[16/13] object-top md:aspect-video"
                />
                <Caption
                  className="-mt-[3px] md:mt-0"
                  name="Volmatica"
                  body={[
                    "The software studio I worked at before Channel Dynamics. A team of us built this site, and I helped develop it.",
                  ]}
                  link={{ href: "https://volmatica.com/", text: "Visit site" }}
                />
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-band py-section-tinted text-paper">
        <div className="shell">
          <Head
            dark
            kicker="behind a login"
            title="The work I can't link to"
            intro={
              <>
                Most of my work sits behind a login, so here are some
                screenshots. The ones marked{" "}
                <span className="whitespace-nowrap">made-up</span> data are real
                apps with invented people and numbers.
              </>
            }
          />

          <div className="mt-9 grid gap-x-8 gap-y-13 md:mt-13 md:grid-cols-2 lg:grid-cols-[700fr_348fr] lg:grid-rows-[auto_1fr] lg:gap-x-13 lg:gap-y-8">
            <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
              <article>
                <div className="relative">
                  <Frame
                    label={
                      <>
                        compliance<span className="hidden @md:inline"> tool</span>
                      </>
                    }
                    login="work login"
                    madeUpData
                    src="/work/compliance-review.webp"
                    width={1920}
                    height={1200}
                    alt="Compliance tool: an interview transcript with two risky lines marked"
                    sizes="(min-width: 1024px) 700px, 100vw"
                    className="aspect-[16/11] object-top sm:aspect-[16/10]"
                  />
                  <CloseUp
                    src="/work/compliance-suggestion.webp"
                    width={1032}
                    height={560}
                    alt="One suggestion up close: a high risk line and what it becomes once redacted"
                    sizes="(min-width: 768px) 380px, 60vw"
                    className="absolute -right-1.5 bottom-0 w-[60%] max-w-[300px] translate-y-[30%] md:-right-3 md:w-[50%] md:max-w-[380px] md:translate-y-[51%] lg:-right-6"
                  />
                </div>
                <div className="grid md:grid-cols-[300fr_352fr] md:gap-x-12">
                  <CloseUp
                    src="/work/compliance-anecdote.webp"
                    width={1420}
                    height={612}
                    alt="Anecdote ready to download as a Word file"
                    sizes="(min-width: 768px) 380px, 77vw"
                    className="relative -right-1.5 mt-15 sm:mt-20 w-[77%] max-w-[380px] justify-self-end md:right-0 md:mt-32 md:w-full"
                  />
                  <Caption
                    big
                    dark
                    className="mt-[34px] md:order-first"
                    name="Compliance tool"
                    body={[
                      "Reads interview transcripts before clients see them and flags anything that could be inside information, or give away who the expert is. A person makes the final call on each line.",
                      "It writes anecdotes too. Give it a call and you get back a short write-up, sorted by KPI, as a Word file. I built most of the tool.",
                    ]}
                    stack="Next.js, PostgreSQL, AI agents"
                  />
                </div>
              </article>
            </Reveal>

            <Reveal>
              <article>
                <Frame
                  label="mcp usage"
                  login="work login"
                  madeUpData
                  src="/work/mcp-usage.webp"
                  width={1400}
                  height={794}
                  alt="MCP usage page with reads per month"
                  sizes="(min-width: 1024px) 348px, (min-width: 768px) 48vw, 100vw"
                />
                <Caption
                  dark
                  className="mt-7 lg:mt-6"
                  name="Research inside Claude"
                  body={[
                    "I shipped the MCP server that lets clients search and read their reports from inside Claude. It has OAuth sign-in, per-client access, rate limits, and this page for seeing how it gets used.",
                  ]}
                />
              </article>
            </Reveal>

            <Reveal>
              <article>
                <Frame
                  label="analytics"
                  login="work login"
                  madeUpData
                  src="/work/portal-analytics.webp"
                  width={1400}
                  height={636}
                  alt="Portal analytics with reads by client each month"
                  sizes="(min-width: 1024px) 348px, (min-width: 768px) 48vw, 100vw"
                />
                <Caption
                  dark
                  className="mt-7 lg:mt-6"
                  name="Portal analytics"
                  body={[
                    "Which clients read which reports, month by month. I built a lot of this: the MCP usage page, the filters, much faster tabs, and the rules for what counts as a read. It also sends leadership a weekly email, with the summaries written by AI.",
                  ]}
                />
              </article>
            </Reveal>
          </div>

          <div className="mt-13 grid gap-y-13 lg:mt-15 lg:grid-cols-[388fr_660fr] lg:gap-x-13">
            <Reveal>
              <article className="md:grid md:grid-cols-2 md:items-center md:gap-x-8 lg:block">
                <Frame
                  label="access manager"
                  login="work login"
                  madeUpData
                  src="/work/access-manager.webp"
                  width={1400}
                  height={793}
                  alt="Access Manager user list with access groups"
                  sizes="(min-width: 1024px) 388px, (min-width: 768px) 48vw, 100vw"
                />
                <Caption
                  dark
                  className="mt-7 md:mt-0 lg:mt-6"
                  name="Access Manager (CAS)"
                  body={[
                    "One sign-in for the company's internal apps, and one place to decide who can do what. I helped design the architecture. Apps sit behind a Cloudflare gateway and connect through tunnels, so their servers have no public ports open. Every request carries a signed pass that expires after five minutes.",
                  ]}
                />
              </article>
            </Reveal>

            <Reveal>
              <article>
                <div className="relative">
                  <Frame
                    label="khans admin"
                    login="separate login"
                    src="/work/khans-editor.webp"
                    width={1568}
                    height={636}
                    alt="Khans slide editor with a live preview, text positioning and overlay controls"
                    sizes="(min-width: 1024px) 660px, (min-width: 768px) 100vw, 140vw"
                    className="aspect-[16/9.4] object-right sm:aspect-[1568/636]"
                  />
                  <CloseUp
                    src="/work/khans-sections.webp"
                    width={958}
                    height={800}
                    alt="Khans page builder: choosing which type of section to add"
                    sizes="(min-width: 768px) 260px, 54vw"
                    className="absolute bottom-0 left-3 w-[54%] max-w-[200px] translate-y-[64%] md:left-6 md:w-[37%] md:max-w-[260px]"
                  />
                </div>
                <Caption
                  big
                  dark
                  className="mt-[126px] md:mt-6 md:pl-[45.5%]"
                  name="Khans CMS"
                  body={[
                    "I built the CMS behind this restaurant and catering site. You can put together a whole page from eight kinds of section, with its own SEO settings, and see it live as you work. Homepage slides have their own editor for text, buttons, position, overlay and timing. Drag them to reorder, and publish when you're ready.",
                  ]}
                />
              </article>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
