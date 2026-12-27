"use client";
import { useEffect, useRef, useState } from "react";
import { Acc } from "./Acc";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { gallery, gym, offer, services } from "@/content/gym";
import { Icon, type IconName } from "./icons";
import { E, Label, LogoMark, MarqueeBand, Panel, Rise, SplitWords, Tile, WhatsAppForm, pad, useMedia, useReduced } from "./parts";
import { useGallery } from "./Gallery";
import { NAV } from "./Chrome";

const ICONS: IconName[] = ["dumbbell", "bolt", "target", "user", "leaf", "heart"];
const wa = (text: string) => `${gym.whatsappHref}?text=${encodeURIComponent(text)}`;
const gi = (src: string) => Math.max(0, gallery.findIndex((g) => g.src === src));

/* Photo with a slow zoom on hover and a parallax drift while scrolling. */
function Photo({ src, alt = "", className = "", pos = "center" }: { src: string; alt?: string; className?: string; pos?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);
  return (
    <div ref={ref} className={`group relative overflow-hidden ${className}`}>
      <motion.img src={src} alt={alt} style={{ y, objectPosition: pos }} className="absolute inset-[-8%_0] h-[116%] w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]" />
    </div>
  );
}

/* ---------- 1. two image cards ---------- */
export function Cards() {
  const cards = [
    { title: "Natural gains", body: "Muscle Flex focuses on members' health by promoting natural gains, and trainers keep an eye on every member's progress.", cta: "See the programs", href: "#programs", img: "/gym/pulldown.jpg", pos: "50% 45%" },
    { title: "Up to 100% off admission", body: `Customized workout plan, diet plan and a free trainer. Offer valid till ${offer.endsLabel}.`, cta: "See the offer", href: "#offer", img: "/gym/mural.jpg", pos: "30% 50%" },
  ];
  return (
    <Panel tone="dark" className="px-4 pt-6 pb-20 md:px-6 md:pb-24" label="Highlights">
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((c, i) => (
          <Rise key={c.title} delay={i * 0.08} className="flex flex-col gap-5">
            <Photo src={c.img} pos={c.pos} className="aspect-[16/9] rounded-[28px] bg-[var(--card)]" />
            <h2 className="display text-[clamp(24px,2.4vw,38px)]">{c.title}</h2>
            <p className="max-w-[36em] text-[16px] text-[var(--muted)]">{c.body}</p>
            <a href={c.href} className="pill pill-accent w-full">{c.cta}</a>
          </Rise>
        ))}
      </div>
    </Panel>
  );
}

export const Marquee1 = () => <MarqueeBand words={["No pain no gain", "Improve yourself", "Natural gains", "Since 2019"]} />;
export const Marquee2 = () => <MarqueeBand reverse words={["Shahjadpur", "Eidgah Mosque Road", "CrossFit", "Free trainer"]} />;

/* ---------- 2. about ---------- */
export function About() {
  return (
    <Panel tone="dark" id="about" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="About">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="sparkle">About</Label>
        <p className="text-[clamp(22px,2.5vw,40px)] leading-[1.15] font-extrabold tracking-[-0.01em] text-white/90 uppercase">
          <SplitWords text={`Since ${gym.since}, Muscle Flex Gym has been helping Shahjadpur improve itself the natural way: a red-walled strength floor, a CrossFit zone on green turf, and trainers who build your workout and diet plan with you.`} />
        </p>
      </div>
      <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <Label icon="whatsapp">Talk to the front desk</Label>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="grid grid-cols-3 gap-3">
            {[[gym.followers, "Facebook followers"], [gym.since, "Since"], ["Free", "Trainer"]].map(([n, l], i) => (
              <Rise key={l} delay={i * 0.06} className="rounded-[22px] bg-[var(--card)] p-4">
                <p className="display text-[clamp(26px,2.4vw,40px)] text-[var(--accent)]">{n}</p>
                <p className="mt-2 text-[12px] font-semibold text-[var(--muted)] uppercase">{l}</p>
              </Rise>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-[16px] leading-[1.7] text-[var(--muted)]">
              Ask about the admission offer, monthly fees or a first visit. Type your name and we will open WhatsApp with the message ready to send.
            </p>
            <WhatsAppForm placeholder="Your name" cta="Ask on WhatsApp" message={(n) => `Hi Muscle Flex Gym! ${n ? `I'm ${n}. ` : ""}I'd like to know about membership.`} />
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* ---------- 3. programs: stacked accordion cards ---------- */
export function Programs() {
  return (
    <Panel tone="paper" id="programs" className="px-3 pt-14 pb-20 md:px-6 md:pt-16 md:pb-24" label="Programs">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-6 px-2">
        <h2 className="display text-[clamp(40px,6vw,96px)]"><SplitWords text="Programs" /></h2>
        <p className="max-w-[28em] text-[16px] text-[var(--muted-paper)]">Strength, CrossFit and boxing, each with a customized workout plan, a diet plan and a free trainer.</p>
      </div>
      <Acc className="flex flex-col gap-3">
        {services.map((f, i) => (
          <details key={f.title} open={i === 0} className={`group rounded-[28px] ${i === 0 ? "is-open" : ""} bg-white text-[var(--on-paper)] transition-colors hover:bg-[#fbfbfb]`}>
            <summary className="flex items-center gap-4 p-4 md:gap-6 md:p-5">
              <Tile icon={ICONS[i]} className="size-12 transition-transform duration-500 group-[.is-open]:rotate-[-8deg] md:size-16" size={24} />
              <h3 className="display flex-1 text-[clamp(20px,3.6vw,56px)]">{f.title}</h3>
              <span className="display text-[clamp(24px,3.6vw,56px)] text-black/10">{pad(i + 1)}</span>
            </summary>
            <div className="grid gap-6 px-4 pb-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-10 md:px-5 md:pb-5">
              <div className="flex flex-col gap-5">
                <p className="flex items-center gap-2.5 border-b border-black/10 pb-4 text-[13px] font-semibold tracking-[0.04em] text-[var(--muted-paper)] uppercase">
                  <Icon name="bolt" size={14} className="text-black" /> {f.tag}
                </p>
                <p className="text-[16px] leading-[1.7]">{f.body}</p>
                <ul className="flex flex-col gap-2.5">
                  {f.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-[15px] font-medium">
                      <span className="grid size-6 place-items-center rounded-[7px] bg-[var(--accent)]"><Icon name="check" size={13} strokeWidth={3} /></span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <a href={wa(`Hi Muscle Flex Gym! I'd like to know about ${f.title.toLowerCase()}.`)} target="_blank" rel="noopener" className="pill pill-dark mt-auto justify-between">
                  Ask about {f.title.toLowerCase()}
                  <span className="grid size-7 place-items-center rounded-full bg-[var(--accent)] text-black"><Icon name="arrowUR" size={14} /></span>
                </a>
              </div>
              <div className="relative min-h-[260px] overflow-hidden rounded-[24px] bg-black md:min-h-[360px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.image} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <svg aria-hidden="true" className="absolute inset-0 size-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <line x1="50" y1="0" x2="50" y2="100" stroke="#ff2b2b" strokeOpacity=".5" strokeWidth="1" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" />
                </svg>
                <span className="display absolute bottom-4 left-4 rounded-full bg-[var(--accent)] px-4 py-2 text-[12px] text-black">{f.tag}</span>
              </div>
            </div>
          </details>
        ))}
      </Acc>
    </Panel>
  );
}

/* ---------- 4. the offer, with a live countdown to its end date ---------- */
function useCountdown(endIso: string) {
  const end = new Date(endIso).getTime();
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [end]);
  return left;
}

function Digit({ v, label }: { v: number; label: string }) {
  const text = String(v).padStart(2, "0");
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative grid h-[clamp(64px,9vw,120px)] w-full place-items-center overflow-hidden rounded-[20px] bg-black text-white ring-1 ring-white/10">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={text} initial={{ y: "-70%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "70%", opacity: 0 }} transition={{ duration: 0.45, ease: E }}
            className="display text-[clamp(36px,5.4vw,76px)] leading-none tabular-nums">{text}</motion.span>
        </AnimatePresence>
        <i aria-hidden="true" className="absolute inset-x-0 top-1/2 h-px bg-white/10" />
      </div>
      <span className="text-[11px] font-bold tracking-[0.16em] text-black/60 uppercase">{label}</span>
    </div>
  );
}

export function Offer() {
  const left = useCountdown(offer.ends);
  const over = left === 0;
  const s = Math.floor((left ?? 0) / 1000);
  const parts: [number, string][] = [[Math.floor(s / 86400), "Days"], [Math.floor(s / 3600) % 24, "Hours"], [Math.floor(s / 60) % 60, "Mins"], [s % 60, "Secs"]];
  return (
    <Panel tone="accent" id="offer" className="px-4 pt-14 pb-20 md:px-8 md:pt-16 md:pb-24" label="Admission offer">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-7">
          <p className="flex items-center gap-2.5 text-[13px] font-bold tracking-[0.06em] uppercase">
            <span className="grid size-6 place-items-center rounded-[7px] bg-black text-[var(--accent)]"><Icon name="flame" size={13} strokeWidth={2.4} /></span>
            Biggest offer of the year
          </p>
          <h2 className="display text-[clamp(52px,9vw,150px)] leading-[0.9]">
            <span className="block"><SplitWords text="Up to" /></span>
            <span className="block text-white [text-shadow:0_6px_0_rgba(0,0,0,.25)]"><SplitWords text="100% off" delay={0.1} /></span>
            <span className="block text-[0.42em]"><SplitWords text="on admission" delay={0.2} /></span>
          </h2>
          <ul className="grid gap-2 sm:grid-cols-2">
            {offer.perks.map((p, i) => (
              <motion.li key={p} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: E }}
                className="flex items-center gap-3 rounded-full bg-black/10 px-4 py-3 text-[15px] font-bold">
                <span className="grid size-6 place-items-center rounded-full bg-black text-[var(--accent)]"><Icon name="check" size={12} strokeWidth={3.4} /></span>{p}
              </motion.li>
            ))}
          </ul>
        </div>
        <Rise className="flex flex-col gap-5 rounded-[32px] bg-white/90 p-5 text-[var(--on-paper)] shadow-[0_30px_80px_-30px_rgba(0,0,0,.5)] md:p-8">
          <p className="text-[13px] font-bold tracking-[0.08em] text-black/60 uppercase">{over ? "This offer has ended" : `Offer ends ${offer.endsLabel}`}</p>
          {over ? (
            <p className="display text-[clamp(28px,3vw,44px)]">Ask about the current offer</p>
          ) : (
            <div className="grid grid-cols-4 gap-2 md:gap-3" aria-live="off">
              {parts.map(([v, l]) => <Digit key={l} v={left === null ? 0 : v} label={l} />)}
            </div>
          )}
          <a href={wa(`Hi Muscle Flex Gym! I'd like to register with the admission offer.`)} target="_blank" rel="noopener" className="pill pill-dark w-full !min-h-14 text-[15px]">
            <Icon name="whatsapp" size={18} /> Register now
          </a>
          <a href={gym.phoneHref} className="pill w-full bg-black/5 hover:bg-black/10"><Icon name="phone" size={16} /> Call {gym.phone}</a>
          <p className="text-[12px] text-black/55">From the gym&apos;s offer post. Monthly fees are not listed online, so ask the front desk.</p>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 5. the floor: two information blocks ---------- */
export function Floor() {
  const equip: [string, IconName][] = [
    ["Squat racks and Smith machine", "dumbbell"],
    ["Cable crossover and pulldown stations", "dumbbell"],
    ["Body Flex rubber dumbbell racks", "grid"],
    ["CrossFit zone on green turf", "bolt"],
    ["Heavy punching bags", "target"],
    ["Lockers", "shield"],
  ];
  return (
    <Panel tone="paper" id="floor" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="The floor">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="No pain no gain" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/train-harder.jpg" pos="0% 50%" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">
            Red walls, a black ceiling and a giant No Pain No Gain mural at the end of the floor. Racks and cable stations down one side, dumbbells along the mirror, and a separate CrossFit room on green turf.
          </p>
          <div className="grid grid-cols-2 border-y border-black/10">
            {[[gym.followers, "Facebook followers"], [gym.since, "Training Shahjadpur since"]].map(([n, l], i) => (
              <div key={l} className={`flex flex-col gap-2 py-6 ${i ? "border-l border-black/10 pl-6" : "pr-6"}`}>
                <span className="display text-[clamp(36px,3.4vw,56px)] leading-none">{n}</span>
                <span className="text-[13px] font-medium text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-5 rounded-[24px] bg-[var(--paper-2)] p-6">
            <p className="text-[15px] font-semibold">See every corner before you come in: {gallery.length} photos from the gym.</p>
            <GalleryButton />
          </div>
        </div>
      </div>
      <div className="mt-20 grid gap-10 border-t border-black/10 pt-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)_minmax(0,1.2fr)]">
        <h2 className="display text-[clamp(30px,3.6vw,56px)]"><SplitWords text="What's on the floor" /></h2>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Photo src="/gym/dumbbells-logo.jpg" className="aspect-[4/5] rounded-[28px] bg-black" />
        </div>
        <div className="flex flex-col gap-6">
          <p className="text-[16px] leading-[1.75] text-[var(--muted-paper)]">Everything for strength, size and conditioning, from the dumbbell rack to the turf.</p>
          <ul className="flex flex-col">
            {equip.map(([pt, ic], i) => (
              <motion.li key={pt} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06, duration: 0.6, ease: E }}
                className="grid grid-cols-[36px_minmax(0,1fr)] items-center gap-4 border-b border-black/10 py-4 text-[15px] font-medium">
                <span className="grid size-8 place-items-center rounded-[9px] bg-black text-[var(--accent)]"><Icon name={ic} size={15} /></span>
                {pt}
              </motion.li>
            ))}
          </ul>
          <div className="grid gap-3 sm:grid-cols-2">
            {[["7 AM – 11 PM", "Saturday to Thursday"], ["7 AM – 10 PM", "Friday"]].map(([n, l], i) => (
              <div key={n} className={`flex flex-col gap-2 rounded-[24px] p-6 ${i ? "bg-[var(--paper-2)]" : "bg-[var(--accent)]"}`}>
                <span className="display text-[clamp(22px,1.9vw,30px)] leading-none">{n}</span>
                <span className="text-[13px] font-semibold opacity-70">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function GalleryButton() {
  const open = useGallery();
  return (
    <button type="button" onClick={() => open(0)} className="pill pill-dark justify-between">
      Open the gallery
      <span className="grid size-7 place-items-center rounded-full bg-[var(--accent)] text-black"><Icon name="grid" size={13} /></span>
    </button>
  );
}

/* ---------- 6. red call-to-action band ---------- */
export function Bait() {
  const open = useGallery();
  const run = Array.from({ length: 6 }, () => "Improve yourself");
  return (
    <Panel tone="accent" className="pt-10 pb-20 md:pb-24" label="Improve yourself">
      <div aria-hidden="true" className="overflow-hidden">
        <div className="marquee flex w-max">
          {[0, 1].map((k) => <span key={k} className="display shrink-0 pr-[0.3em] text-[clamp(48px,7.5vw,120px)]">{run.join(" / ")} /</span>)}
        </div>
      </div>
      <div className="mt-10 grid gap-4 px-4 md:px-6 lg:grid-cols-2">
        <Rise className="flex flex-col gap-4">
          <button type="button" onClick={() => open(gi("/gym/mural.jpg"))} aria-label="Open the gym gallery" className="group relative aspect-[16/9] overflow-hidden rounded-[28px] bg-black">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/gym/train-together.jpg" alt="" className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <span className="absolute inset-0 grid place-items-center">
              <span className="grid size-20 place-items-center rounded-full bg-[var(--accent)] text-black shadow-[0_10px_40px_rgba(0,0,0,.4)] transition-transform duration-500 group-hover:scale-110">
                <Icon name="grid" size={26} />
              </span>
            </span>
          </button>
          <WhatsAppForm dark={false} placeholder="Your name" cta="Send on WhatsApp" message={(n) => `Hi! ${n ? `I'm ${n}. ` : ""}Is the 100% off admission offer still on?`} />
        </Rise>
        <Rise delay={0.08} className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-4 px-2 py-3">
            <span className="flex items-center gap-3 text-[clamp(18px,1.8vw,26px)] font-extrabold uppercase"><Icon name="grid" size={20} /> The gallery</span>
            <button type="button" onClick={() => open(0)} className="flex items-center gap-3 text-[14px] font-bold">
              {gallery.length} photos <span className="grid size-10 place-items-center rounded-full bg-black text-[var(--accent)]"><Icon name="arrowUR" size={14} /></span>
            </button>
          </div>
          <div className="flex flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">Call the front desk</p>
              <Tile icon="phone" className="size-12" />
            </div>
            <a href={gym.phoneHref} className="flex items-center justify-between rounded-[18px] bg-white/[.06] px-4 py-4 text-[15px] font-bold transition-colors hover:bg-white/10">
              {gym.phone}<Icon name="phone" size={16} className="text-[var(--accent)]" />
            </a>
          </div>
          <div className="flex flex-1 flex-col gap-3 rounded-[28px] bg-black p-5 text-white md:p-6">
            <div className="flex items-start justify-between gap-4">
              <p className="display text-[clamp(22px,2.2vw,34px)]">On offer</p>
              <Tile icon="dumbbell" className="size-12" />
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span key={s.title} className="rounded-full bg-white/[.08] px-4 py-2 text-[13px] font-semibold">{s.title}</span>
              ))}
            </div>
          </div>
        </Rise>
      </div>
    </Panel>
  );
}

/* ---------- 7. statement + join form ---------- */
const GOALS = ["Build muscle", "Lose weight", "Get stronger", "CrossFit", "Boxing", "Natural gains"];
const TIMES = ["Morning", "Afternoon", "Evening", "Night"];

function JoinForm() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [goal, setGoal] = useState<string[]>([]);
  const [time, setTime] = useState("");
  const toggle = (g: string) => setGoal((o) => (o.includes(g) ? o.filter((x) => x !== g) : [...o, g]));
  const send = () => {
    const msg = `Hi Muscle Flex Gym! ${name ? `I'm ${name}. ` : ""}My goal: ${goal.join(", ") || "getting started"}. I'd like to train in the ${time.toLowerCase() || "evening"}. Is the admission offer still on?`;
    window.open(wa(msg), "_blank", "noopener");
  };
  const steps = ["Goal", "Time", "Name"];
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex gap-3">
        {steps.map((s, i) => (
          <button key={s} type="button" onClick={() => setStep(i)} className="flex flex-1 flex-col gap-2 text-left">
            <span className={`text-[12px] font-bold uppercase ${i <= step ? "text-white" : "text-white/40"}`}>{pad(i + 1)} {s}</span>
            <span className="h-[2px] overflow-hidden rounded-full bg-white/15">
              <motion.i className="block h-full bg-[var(--accent)]" animate={{ width: i <= step ? "100%" : "0%" }} transition={{ duration: 0.5, ease: E }} />
            </span>
          </button>
        ))}
      </div>
      <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, ease: E }} className="flex min-h-[170px] flex-col gap-4">
        {step === 0 && (
          <>
            <p className="display text-[22px]">What is your goal?</p>
            <div className="flex flex-wrap gap-2">
              {GOALS.map((g) => (
                <button key={g} type="button" onClick={() => toggle(g)} aria-pressed={goal.includes(g)}
                  className={`rounded-full px-4 py-2.5 text-[14px] font-semibold transition-colors ${goal.includes(g) ? "bg-[var(--accent)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>{g}</button>
              ))}
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className="display text-[22px]">When would you train?</p>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TIMES.map((t) => (
                <button key={t} type="button" onClick={() => setTime(t)} aria-pressed={time === t}
                  className={`rounded-[18px] px-4 py-4 text-[14px] font-bold transition-colors ${time === t ? "bg-[var(--accent)] text-black" : "bg-white/[.07] hover:bg-white/[.12]"}`}>{t}</button>
              ))}
            </div>
            <p className="text-[13px] text-[var(--muted)]">Open {gym.hours.open} to {gym.hours.close}; Friday {gym.hours.friday}.</p>
          </>
        )}
        {step === 2 && (
          <>
            <p className="display text-[22px]">Your name</p>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your name" aria-label="Your name"
              className="h-14 rounded-full bg-white/[.07] px-6 text-[16px] outline-none focus:shadow-[0_0_0_2px_var(--accent)]" />
            <p className="text-[13px] text-[var(--muted)]">We open WhatsApp with your message ready. Nothing is stored on this site.</p>
          </>
        )}
      </motion.div>
      <div className="flex gap-2">
        {step > 0 && <button type="button" onClick={() => setStep(step - 1)} className="pill bg-white/[.07]">Back</button>}
        {step < 2 ? (
          <button type="button" onClick={() => setStep(step + 1)} className="pill pill-accent flex-1">Next</button>
        ) : (
          <button type="button" onClick={send} className="pill pill-accent flex-1"><Icon name="whatsapp" size={18} /> Send on WhatsApp</button>
        )}
      </div>
    </div>
  );
}

export function Statement() {
  return (
    <Panel tone="dark" id="join" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-32" label="Join">
      <h2 className="display text-[clamp(42px,8.6vw,160px)] text-[var(--accent)]">
        <span className="block"><SplitWords text="Join the" /></span>
        <span className="flex flex-wrap items-center gap-x-[0.25em]">
          <motion.span initial={{ scale: 0.3, opacity: 0, rotate: -40 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.2 }}
            className="inline-grid size-[0.8em] place-items-center rounded-full"><LogoMark className="size-full" /></motion.span>
          <SplitWords text="Muscle Flex" delay={0.1} />
        </span>
        <span className="block"><SplitWords text="Family" delay={0.2} /></span>
      </h2>
      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="flex flex-col gap-6">
          <p className="max-w-[30em] text-[17px] leading-[1.75] text-[var(--muted)]">
            Three quick taps and your message is ready for the front desk. Tell us your goal and when you want to train, and the team will build your plan.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> {gym.phone}</a>
            <a href={gym.facebook} target="_blank" rel="noopener" className="pill bg-[var(--card)] hover:bg-[var(--card-2)]"><Icon name="facebook" size={16} /> Facebook</a>
          </div>
        </div>
        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-[var(--card)]"><JoinForm /></div>
      </div>
    </Panel>
  );
}

/* ---------- 8. columns that slide sideways and over each other ---------- */
const COL_W = [0.3, 0.46, 0.34, 0.4]; // share of the viewport width
const STAGGER = 52;

function Column({ title, n, children, innerRef, z }: { title: string; n: number; children: React.ReactNode; innerRef?: (el: HTMLDivElement | null) => void; z: number }) {
  return (
    <div ref={innerRef} style={{ zIndex: z }}
      className="flex w-full shrink-0 flex-col gap-6 bg-white lg:absolute lg:inset-y-0 lg:left-0 lg:border-l lg:border-black/10 lg:px-10 lg:py-14 lg:shadow-[-30px_0_40px_-30px_rgba(0,0,0,.18)] lg:will-change-transform">
      <p className="flex items-center justify-between gap-4 text-[clamp(22px,1.9vw,30px)] leading-none font-extrabold uppercase">
        <span className="truncate">{title}</span>
        <span className="text-[13px] font-semibold text-[var(--muted-paper)]">{pad(n)}</span>
      </p>
      {children}
    </div>
  );
}

export function Columns() {
  const ref = useRef<HTMLElement>(null);
  const cols = useRef<(HTMLDivElement | null)[]>([]);
  const wide = useMedia("(min-width: 1024px)");
  const reduce = useReduced();
  const pin = wide && !reduce;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const layout = (t: number) => {
    if (!pin) return;
    const vw = window.innerWidth;
    const widths = COL_W.map((f) => f * vw);
    const lefts = widths.map((_, i) => 40 + widths.slice(0, i).reduce((a, b) => a + b, 0));
    const last = widths.length - 1;
    const smax = Math.max(0, lefts[last] + widths[last] - vw);
    const s = smax * Math.min(1, Math.max(0, (t - 0.06) / 0.88));
    cols.current.forEach((el, i) => {
      if (!el) return;
      el.style.width = `${widths[i] + 1}px`;
      el.style.transform = `translate3d(${Math.max(i * STAGGER, lefts[i] - s)}px,0,0)`;
    });
  };
  useMotionValueEvent(p, "change", layout);
  useEffect(() => {
    if (!pin) {
      cols.current.forEach((el) => el && ((el.style.transform = ""), (el.style.width = "")));
      return;
    }
    layout(p.get());
    const on = () => layout(p.get());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin]);

  const set = (i: number) => (el: HTMLDivElement | null) => { cols.current[i] = el; };
  const list = services.slice(0, 4);
  const stats: [string, string][] = [
    [gym.since, "the year the doors first opened"],
    ["100%", `off admission till ${offer.endsLabel}`],
    ["Free", "trainer for every member"],
    ["16 h", "open a day, 7 AM to 11 PM"],
    ["Dag-1074", `Shahajadpur Eidgah Mosque Road, ${gym.area}`],
  ];

  return (
    <section ref={ref} id="visit" aria-label="Visit Muscle Flex Gym" className={`panel relative -mt-11 bg-white text-[var(--on-paper)] max-md:-mt-6 ${pin ? "h-[400svh]" : ""}`}>
      <div className={pin ? "sticky top-0 h-svh overflow-hidden border-y border-black/10" : "flex flex-col gap-16 px-5 py-20"}>
        <Column title="Programs" n={1} innerRef={set(0)} z={1}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">The four most asked-about ways to train at Muscle Flex.</p>
          <div className="flex flex-col gap-3">
            {list.map((s, i) => (
              <a key={s.title} href="#programs" className="group flex items-center gap-4 rounded-[22px] bg-[#f1f1f1] p-3 pr-5 transition-colors hover:bg-[#e9e9e9]">
                <span className={`relative size-[92px] shrink-0 overflow-hidden rounded-[14px] ${i % 2 ? "bg-black" : "bg-[var(--accent)]"}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt="" className={`size-full object-cover transition-transform duration-700 group-hover:scale-110 ${i % 2 ? "opacity-80" : "mix-blend-multiply"}`} />
                </span>
                <span className="flex min-w-0 flex-col gap-2">
                  <span className="text-[clamp(18px,1.5vw,24px)] font-bold">{s.title}</span>
                  <span className="border-t border-black/10 pt-2 text-[13px] text-[var(--muted-paper)]">{s.points[0]}</span>
                </span>
              </a>
            ))}
          </div>
        </Column>

        <Column title="By the numbers" n={2} innerRef={set(1)} z={2}>
          <p className="max-w-[40em] text-[15px] leading-[1.6]">Seven years in Shahjadpur, a community that keeps growing, and an offer that makes starting easy.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col justify-between gap-6 rounded-[22px] bg-black p-6 text-white">
              <span className="text-[clamp(30px,2.6vw,42px)] leading-none font-bold text-[var(--accent)]">{gym.followers}</span>
              <span className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-[14px] text-white/60">
                Facebook followers
                <a href={gym.facebook} target="_blank" rel="noopener" className="rounded-full bg-[var(--accent)] px-4 py-2 text-[14px] font-bold text-black">Follow</a>
              </span>
            </div>
            {stats.map(([n, l]) => (
              <div key={l} className="flex flex-col justify-between gap-6 rounded-[22px] bg-[#f1f1f1] p-6">
                <span className="text-[clamp(26px,2.4vw,40px)] leading-none font-bold">{n}</span>
                <span className="border-t border-black/10 pt-4 text-[14px] text-[var(--muted-paper)]">{l}</span>
              </div>
            ))}
          </div>
          <p className="text-[14px] leading-[1.6]">
            Followers from the gym&apos;s <a href={gym.facebook} target="_blank" rel="noopener" className="underline underline-offset-2">Facebook page</a>, offer from its latest post.<br />* Call ahead to confirm hours and the current offer.
          </p>
        </Column>

        <Column title="Book a visit" n={3} innerRef={set(2)} z={3}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">Want to see the floor first? Message the front desk and drop in at a time that suits you.</p>
          <div className="flex flex-1 flex-col gap-6 overflow-hidden rounded-[28px] bg-black p-7 text-white">
            <p className="display text-[clamp(26px,2.2vw,36px)]">Visit</p>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2].map((i) => <span key={i} className={`h-[2px] rounded-full ${i ? "bg-white/20" : "bg-white"}`} />)}
            </div>
            <p className="text-[15px] font-semibold">Send a message to continue</p>
            <a href={gym.whatsappHref} target="_blank" rel="noopener" className="pill pill-accent w-full"><Icon name="whatsapp" size={18} /> Message on WhatsApp</a>
            <Photo src="/gym/crossfit.jpg" className="mt-auto min-h-[180px] flex-1 rounded-[22px] bg-[#222]" />
          </div>
        </Column>

        <Column title="Find us" n={4} innerRef={set(3)} z={4}>
          <p className="text-[15px] leading-[1.6] text-[var(--muted-paper)]">{gym.address}, {gym.area}.</p>
          <div className="relative min-h-[260px] flex-1 overflow-hidden rounded-[28px] bg-[#e9e9e9]">
            <iframe title="Muscle Flex Gym on Google Maps" src={gym.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[.85] contrast-[1.05]" />
          </div>
          <Photo src="/gym/mural.jpg" className="aspect-[21/9] rounded-[22px] bg-black" />
          <div className="grid grid-cols-2 gap-2">
            <a href={gym.maps} target="_blank" rel="noopener" className="pill pill-dark"><Icon name="map" size={16} /> Directions</a>
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> Call</a>
          </div>
        </Column>
      </div>
    </section>
  );
}

/* ---------- 9. zones ---------- */
export function Zones() {
  const rows = [
    { k: "Floor", t: "The strength floor", b: "Squat racks, a Smith machine, cable stations and benches down a long red-walled hall, with mirrors all the way along.", img: "/gym/floor.jpg" },
    { k: "Iron", t: "Dumbbells and the mural", b: "A full rack of Body Flex rubber dumbbells in front of the gym's famous No Pain No Gain mural.", img: "/gym/mural.jpg" },
    { k: "CrossFit", t: "The turf zone", b: "Green turf, parallel bars, a standing punching bag and space for circuits. Improve yourself, one round at a time.", img: "/gym/crossfit.jpg" },
    { k: "Boxing", t: "Heavy bag corner", b: "Heavy bags for boxing and kickboxing work, for strikers and for anyone who wants a different kind of cardio.", img: "/gym/boxing.jpg" },
    { k: "Family", t: "Everyone welcome", b: "Men and women train at Muscle Flex, and the gym celebrates its milestones with its members.", img: "/gym/ladies.jpg" },
  ];
  return (
    <Panel tone="paper" id="zones" className="px-5 pt-16 pb-24 md:px-10 md:pt-20" label="Zones">
      <Label tone="paper" icon="grid">Inside Muscle Flex</Label>
      <Acc className="mt-6">
        {rows.map((c, i) => (
          <details key={c.k} open={i === 0} className={`border-b border-black/10 ${i === 0 ? "is-open" : ""}`}>
            <summary className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,0.6fr)_minmax(0,1.3fr)_auto] md:py-7">
              <span className="display text-[clamp(32px,4.6vw,72px)]">{c.k}</span>
              <span className="display hidden text-[clamp(32px,4.6vw,72px)] text-black/10 md:block">{pad(i + 1)}</span>
              <span className="hidden text-[clamp(16px,1.4vw,22px)] font-extrabold uppercase md:block">{c.t}</span>
              <span className="plus grid size-10 place-items-center rounded-full border border-black/15 transition-transform duration-300"><Icon name="plus" size={16} /></span>
            </summary>
            <div className="grid gap-6 pb-8 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1.3fr)_auto] md:pb-10">
              <span className="hidden md:block" />
              <div className="flex flex-col gap-5">
                <p className="text-[15px] font-extrabold uppercase md:hidden">{c.t}</p>
                <p className="text-[16px] leading-[1.7] text-[var(--muted-paper)]">{c.b}</p>
                <a href="#join" className="pill pill-dark self-start"><Icon name="arrow" size={14} /> Train here</a>
              </div>
              <div className="relative h-[200px] overflow-hidden rounded-[20px] bg-[var(--accent)] p-2 md:h-[130px] md:w-[210px]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.img} alt="" className="size-full rounded-[14px] object-cover" />
              </div>
            </div>
          </details>
        ))}
      </Acc>
    </Panel>
  );
}

/* ---------- 10. FAQ ---------- */
export function Faq() {
  const items = [
    { q: "Is the admission offer still on?", a: `Up to 100% off admission, with a customized workout plan, diet plan and free trainer, valid till ${offer.endsLabel}. Call ${gym.phone} to register.` },
    { q: "How much is a membership?", a: "Monthly fees are not listed online. Message the front desk on WhatsApp or call, and they will tell you the current rates." },
    { q: "What are your opening hours?", a: `${gym.hours.open} to ${gym.hours.close}, and ${gym.hours.friday} on Friday, as listed online. Call ${gym.phone} if you are unsure.` },
    { q: "Where exactly is the gym?", a: `${gym.address}, ${gym.area}. Tap Directions in the Find us section to open Google Maps.` },
    { q: "What does natural gains mean?", a: "Muscle Flex focuses on members' health and promotes natural gains: real training and real food, with trainers keeping an eye on your progress." },
    { q: "Do you have CrossFit?", a: "Yes. There is a separate CrossFit zone on green turf, with parallel bars and a standing punching bag." },
    { q: "Can women train here?", a: "Yes. Men and women both train at Muscle Flex. Message the front desk to ask about timings that suit you." },
    { q: "I have never trained before. Is that okay?", a: "Yes. Every member gets a free trainer and a customized workout plan that starts where you are." },
  ];
  return (
    <Panel tone="dark" id="faq" className="px-5 pt-20 pb-24 md:px-10 md:pt-24 md:pb-28" label="Questions">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
        <div className="flex flex-col gap-8">
          <h2 className="display text-[clamp(90px,15vw,230px)] text-white"><SplitWords text="FAQ" /></h2>
          <div className="flex flex-col gap-5 rounded-[28px] bg-[var(--card)] p-6 lg:max-w-[420px]">
            <p className="text-[15px] font-bold">Still have a question?</p>
            <a href={gym.phoneHref} className="pill pill-accent"><Icon name="phone" size={16} /> Call the front desk</a>
          </div>
        </div>
        <Acc>
          {items.map((it) => (
            <details key={it.q} className="border-b border-white/10">
              <summary className="flex items-center justify-between gap-6 py-5 text-[clamp(16px,1.5vw,21px)] font-extrabold uppercase transition-colors hover:text-[var(--accent)]">
                {it.q}
                <span className="plus grid size-8 shrink-0 place-items-center transition-transform duration-300"><Icon name="plus" size={18} /></span>
              </summary>
              <p className="max-w-[44em] pb-6 text-[16px] leading-[1.7] text-[var(--muted)]">{it.a}</p>
            </details>
          ))}
        </Acc>
      </div>
    </Panel>
  );
}

/* ---------- 11. footer ---------- */
export function Footer() {
  return (
    <footer className="panel relative -mt-11 bg-[var(--ink)] px-5 pt-12 pb-8 max-md:-mt-6 md:px-10">
      <motion.svg viewBox="0 0 1000 118" className="block h-auto w-full" aria-label="Muscle Flex Gym" role="img"
        initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease: E }}>
        <defs>
          <linearGradient id="wm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff6b6b" />
            <stop offset="1" stopColor="#d10000" />
          </linearGradient>
        </defs>
        <text x="0" y="104" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="url(#wm)" style={{ fontFamily: "var(--font-head)", fontSize: 132 }}>MUSCLE FLEX</text>
      </motion.svg>
      <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 lg:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap content-start items-start gap-2">
            {[...NAV, { href: "#join", label: "Join" }].map((l) => (
              <a key={l.href} href={l.href} className="rounded-full bg-[var(--card)] px-5 py-3 text-[14px] font-bold transition-colors hover:bg-[var(--accent)] hover:text-black">{l.label}</a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <LogoMark className="h-14" />
            <div>
              <p className="display text-[16px]">{gym.name}</p>
              <p className="text-[14px] text-[var(--muted)]">{gym.nameBn} · {gym.address}, {gym.area}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 rounded-[28px] bg-[#141414] p-6">
          <p className="text-[15px] font-bold">Follow us and say hello</p>
          <div className="flex flex-wrap gap-2">
            {[
              { l: "Facebook", h: gym.facebook, i: "facebook" as IconName },
              { l: "Instagram", h: gym.instagram, i: "instagram" as IconName },
              { l: "Google Maps", h: gym.maps, i: "map" as IconName },
              { l: "WhatsApp", h: gym.whatsappHref, i: "whatsapp" as IconName },
              { l: gym.phone, h: gym.phoneHref, i: "phone" as IconName },
              { l: gym.email, h: `mailto:${gym.email}`, i: "mail" as IconName },
            ].map((s) => (
              <a key={s.l} href={s.h} target={s.h.startsWith("http") ? "_blank" : undefined} rel="noopener" className="flex items-center gap-2 rounded-full bg-[var(--card)] px-5 py-2.5 text-[14px] font-semibold transition-colors hover:bg-[var(--card-2)]">
                <Icon name={s.i} size={16} className="text-[var(--accent)]" />{s.l}
              </a>
            ))}
          </div>
          <p className="text-[13px] text-[var(--muted)]">Open {gym.hours.open} – {gym.hours.close} · Friday {gym.hours.friday}</p>
        </div>
      </div>
      <div className="mt-8 flex flex-col justify-between gap-2 text-[12px] text-[var(--faint)] md:flex-row">
        <span>© {new Date().getFullYear()} {gym.name}. All rights reserved.</span>
        <span>Shahjadpur, Dhaka 1212</span>
      </div>
    </footer>
  );
}
