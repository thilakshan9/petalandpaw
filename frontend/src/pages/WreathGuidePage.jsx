import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, VolumeX, ArrowRight, Check, RotateCcw } from "lucide-react";
import SEOHead from "@/components/SEOHead";

const VIDEO_BASE = "/videos/wreath-guide";

// All videos have had their audio track removed, so they are always silent.
const STEPS = [
  {
    id: "step-1",
    title: "Attach your wire",
    description: "Wrap the wire around the metal ring several times and twist securely. Keep it attached to the roll.",
    videos: [{ src: "step1-wire.mp4" }],
  },
  {
    id: "step-2",
    title: "Add the moss",
    description: "Press handfuls of moss onto the ring. Wrap the wire around the moss and ring as you go, making an even, firm base. Keep the centre open.",
    videos: [{ src: "step2-moss.mp4" }],
  },
  {
    id: "step-3",
    title: "Add the foliage",
    description: "Lay a small bunch of foliage on the moss and wrap the wire around its stems and the ring 3–4 times. Slightly overlap each new bunch to hide the previous stems and wire.",
    videos: [{ src: "step3-foliage-v2.mp4" }],
  },
  {
    id: "step-4",
    title: "Finish the circle",
    description: "Work in the same direction all the way around. Tuck the last stems under your first bunch. Secure the wire at the back, cut it and tuck the sharp end into the moss.",
    videos: [
      { src: "step4-finish.mp4", label: "Finish the circle" },
      { src: "step4-pin.mp4", label: "Pin it" },
    ],
  },
  {
    id: "step-5",
    title: "Prepare your decorations",
    description: "Cut a length of wire for each decoration. Wrap beneath pine cone scales, or thread through bauble and bell loops, bow centres and orange slices near the rind. Bring the ends together and twist close to the decoration, leaving two long tails to attach it to your wreath.",
    decorations: [
      { id: "bells", title: "Bells", videos: [{ src: "step5-bells.mp4" }] },
      { id: "baubles", title: "Baubles", note: "2 ways", videos: [{ src: "step5-baubles-a.mp4", label: "Option 1" }, { src: "step5-baubles-b.mp4", label: "Option 2" }] },
      { id: "orange-slices", title: "Orange Slices", note: "2 ways", videos: [{ src: "step5-orange-a.mp4", label: "Option 1" }, { src: "step5-orange-b.mp4", label: "Option 2" }] },
      { id: "mini-bows", title: "Mini Bows", videos: [{ src: "step5-bows.mp4" }] },
      { id: "pine-cones", title: "Pine Cones", videos: [{ src: "step5-pinecones.mp4" }] },
    ],
  },
  {
    id: "step-6",
    title: "Make it yours",
    description: "Arrange your decorations, then push both wire ends through the moss to the back. Twist the ends together snugly to secure, then tuck the sharp ends into the moss.",
    videos: [{ src: "step6-a.mp4" }, { src: "step6-b.mp4" }, { src: "step6-c.mp4" }],
  },
];

function SilentVideo({ src, label, testId }) {
  return (
    <figure className="min-w-0">
      {label && (
        <figcaption className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#8DA399] mb-2">{label}</figcaption>
      )}
      <div className="relative rounded-xl overflow-hidden bg-[#2C2C2C]/5 border border-[#E5E0D6]/70">
        <video
          src={`${VIDEO_BASE}/${src}`}
          muted
          playsInline
          loop
          controls
          preload="metadata"
          controlsList="nodownload noplaybackrate noremoteplayback"
          disablePictureInPicture
          onVolumeChange={(e) => { if (!e.currentTarget.muted) e.currentTarget.muted = true; }}
          className="w-full aspect-[9/16] object-cover bg-black"
          data-testid={testId}
        />
      </div>
    </figure>
  );
}

function VideoGrid({ videos, testPrefix }) {
  const layout =
    videos.length >= 3
      ? "grid-cols-2 sm:grid-cols-3 max-w-[820px]"
      : videos.length === 2
      ? "grid-cols-2 max-w-[560px]"
      : "grid-cols-1 max-w-[270px]";
  return (
    <div className={`grid gap-3 sm:gap-5 ${layout}`}>
      {videos.map((v, i) => (
        <SilentVideo key={`${v.src}-${i}`} src={v.src} label={v.label} testId={`${testPrefix}-video-${i + 1}`} />
      ))}
    </div>
  );
}

function Chevron() {
  return <ChevronDown size={18} strokeWidth={1.5} className="shrink-0 text-[#8DA399] transition-transform duration-300 group-data-[state=open]:rotate-180" />;
}

const PROGRESS_KEY = "pp_wreath_guide_progress";

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
    return { steps: saved.steps || [], decorations: saved.decorations || [] };
  } catch {
    return { steps: [], decorations: [] };
  }
}

function TickButton({ done, onToggle, label, size = "md", testId }) {
  const dims = size === "sm" ? "w-6 h-6" : "w-8 h-8 sm:w-9 sm:h-9";
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={done}
      aria-label={done ? `Mark ${label} as not done` : `Mark ${label} as done`}
      title={done ? "Done! Tap to undo" : "Tick when done"}
      onClick={onToggle}
      className={`${dims} shrink-0 rounded-full border flex items-center justify-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8DA399]/50 ${
        done
          ? "bg-[#2E5D3F] border-[#2E5D3F] text-white scale-100"
          : "bg-white border-[#2C2C2C]/20 text-transparent hover:border-[#2E5D3F] hover:text-[#2E5D3F]/40"
      }`}
      data-testid={testId}
    >
      <Check size={size === "sm" ? 13 : 16} strokeWidth={2.5} />
    </button>
  );
}

function DecorationList({ decorations, doneIds, onToggle }) {
  const doneCount = decorations.filter((d) => doneIds.includes(d.id)).length;
  return (
    <div className="mt-6">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#6B7280]">Decorations</span>
        <span className="text-[11px] text-[#6B7280]" data-testid="decorations-progress">
          {doneCount} of {decorations.length} ready
        </span>
      </div>
      <AccordionPrimitive.Root type="multiple" className="space-y-2.5" data-testid="decorations-accordion">
        {decorations.map((d) => {
          const done = doneIds.includes(d.id);
          return (
            <AccordionPrimitive.Item
              key={d.id}
              value={d.id}
              className={`rounded-xl border overflow-hidden transition-colors ${done ? "border-[#2E5D3F]/25 bg-[#2E5D3F]/[0.04]" : "border-[#E5E0D6]/80 bg-[#FAF9F6]"}`}
            >
              <AccordionPrimitive.Header className="flex items-center pl-3 sm:pl-4">
                <TickButton size="sm" done={done} onToggle={() => onToggle(d.id)} label={d.title} testId={`decoration-tick-${d.id}`} />
                <AccordionPrimitive.Trigger
                  className="group flex-1 flex items-center justify-between gap-3 pl-3 pr-4 sm:pr-5 py-3.5 text-left"
                  data-testid={`decoration-trigger-${d.id}`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span className={`text-sm sm:text-[15px] font-medium ${done ? "text-[#2E5D3F]" : "text-[#2C2C2C]"}`}>{d.title}</span>
                    {d.note && (
                      <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#8DA399] bg-[#8DA399]/10 rounded-full px-2.5 py-0.5 whitespace-nowrap">{d.note}</span>
                    )}
                  </span>
                  <Chevron />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="px-4 sm:px-5 pb-5 pt-1">
                  <VideoGrid videos={d.videos} testPrefix={`decoration-${d.id}`} />
                </div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          );
        })}
      </AccordionPrimitive.Root>
    </div>
  );
}

export default function WreathGuidePage() {
  const [progress, setProgress] = useState(readProgress);
  const [open, setOpen] = useState(["step-1"]);

  useEffect(() => {
    try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress)); } catch { /* storage unavailable */ }
  }, [progress]);

  const toggleIn = (key, id) =>
    setProgress((p) => ({ ...p, [key]: p[key].includes(id) ? p[key].filter((x) => x !== id) : [...p[key], id] }));

  const completeAndNext = (idx) => {
    const step = STEPS[idx];
    const next = STEPS[idx + 1];
    setProgress((p) => (p.steps.includes(step.id) ? p : { ...p, steps: [...p.steps, step.id] }));
    setOpen((o) => {
      const rest = o.filter((x) => x !== step.id);
      return next && !rest.includes(next.id) ? [...rest, next.id] : rest;
    });
    const target = next ? next.id : "wreath-complete";
    setTimeout(() => {
      const el = document.querySelector(`[data-testid="wreath-${target}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 260);
  };

  const doneCount = STEPS.filter((s) => progress.steps.includes(s.id)).length;
  const allDone = doneCount === STEPS.length;
  const pct = Math.round((doneCount / STEPS.length) * 100);

  return (
    <div className="py-16 sm:py-24 md:py-28" data-testid="wreath-guide-page">
      <SEOHead title="How to Create a Wreath" description="A step-by-step video guide to making your own pet-safe Christmas wreath with the Petal & Paw wreath kit." />
      <div className="container mx-auto px-5 md:px-8 max-w-4xl">
        <header className="text-center mb-8 sm:mb-10 animate-fade-in-up">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#8DA399] mb-3 block">Wreath Kit Guide</span>
          <h1 className="font-['Playfair_Display'] text-3xl sm:text-5xl font-medium tracking-tight text-[#2C2C2C] mb-4">
            How to Create a Wreath
          </h1>
          <p className="text-sm sm:text-base font-light leading-[1.8] text-[#6B7280] max-w-xl mx-auto">
            Follow these six simple steps to turn your kit into a beautiful, pet-safe wreath. Open each step for the instructions and a short video, then tick it off as you go.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#6B7280]">
            <VolumeX size={14} strokeWidth={1.5} className="text-[#8DA399]" /> Videos play without sound
          </p>
        </header>

        {/* Progress tracker */}
        <div className="sticky top-[68px] z-20 mb-6 sm:mb-8" data-testid="wreath-progress">
          <div className="rounded-2xl bg-white/90 backdrop-blur-md border border-[#E5E0D6]/70 shadow-[0_8px_24px_-18px_rgba(44,44,44,0.35)] px-5 sm:px-6 py-3.5 sm:py-4">
            <div className="flex items-center justify-between gap-4 mb-2.5">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-semibold text-[#2C2C2C]">
                {allDone ? "Wreath complete!" : "Your progress"}
              </span>
              <span className="flex items-center gap-3">
                <span className="text-xs text-[#6B7280]" data-testid="wreath-progress-count">
                  <span className="font-semibold text-[#2E5D3F]">{doneCount}</span> of {STEPS.length} steps
                </span>
                {(doneCount > 0 || progress.decorations.length > 0) && (
                  <button
                    type="button"
                    onClick={() => setProgress({ steps: [], decorations: [] })}
                    className="inline-flex items-center gap-1 text-[11px] text-[#6B7280] hover:text-[#2C2C2C] transition-colors"
                    data-testid="wreath-progress-reset"
                  >
                    <RotateCcw size={11} /> Reset
                  </button>
                )}
              </span>
            </div>
            <div className="flex gap-1.5" aria-hidden="true">
              {STEPS.map((s) => (
                <span
                  key={s.id}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${progress.steps.includes(s.id) ? "bg-[#2E5D3F]" : "bg-[#E5E0D6]"}`}
                />
              ))}
            </div>
            <span className="sr-only">{pct}% complete</span>
          </div>
        </div>

        <AccordionPrimitive.Root type="multiple" value={open} onValueChange={setOpen} className="space-y-3 sm:space-y-4" data-testid="wreath-steps-accordion">
          {STEPS.map((step, idx) => {
            const done = progress.steps.includes(step.id);
            return (
              <AccordionPrimitive.Item
                key={step.id}
                value={step.id}
                className={`scroll-mt-44 rounded-2xl bg-white border overflow-hidden shadow-[0_1px_2px_rgba(44,44,44,0.04)] data-[state=open]:shadow-[0_18px_40px_-24px_rgba(44,44,44,0.25)] transition-all ${done ? "border-[#2E5D3F]/25" : "border-[#E5E0D6]/70"}`}
                data-testid={`wreath-${step.id}`}
              >
                <AccordionPrimitive.Header className="flex items-center pr-5 sm:pr-8">
                  <AccordionPrimitive.Trigger
                    className="group flex-1 min-w-0 flex items-center gap-4 sm:gap-6 pl-5 sm:pl-8 pr-3 py-5 sm:py-6 text-left"
                    data-testid={`wreath-${step.id}-trigger`}
                  >
                    <span
                      className={`w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border font-['Playfair_Display'] text-base sm:text-lg flex items-center justify-center transition-colors ${
                        done
                          ? "bg-[#2E5D3F]/10 border-[#2E5D3F]/30 text-[#2E5D3F]"
                          : "border-[#8DA399]/40 text-[#8DA399] group-data-[state=open]:bg-[#8DA399] group-data-[state=open]:text-white group-data-[state=open]:border-[#8DA399]"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#6B7280] mb-1">
                        Step {idx + 1}
                        {done && <span className="ml-2 text-[#2E5D3F]">· Done</span>}
                      </span>
                      <span className={`block font-['Playfair_Display'] text-lg sm:text-2xl font-medium leading-tight ${done ? "text-[#2E5D3F]" : "text-[#2C2C2C]"}`}>{step.title}</span>
                    </span>
                    <Chevron />
                  </AccordionPrimitive.Trigger>
                  <TickButton done={done} onToggle={() => toggleIn("steps", step.id)} label={`step ${idx + 1}`} testId={`wreath-${step.id}-tick`} />
                </AccordionPrimitive.Header>
                <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="px-5 sm:px-8 pb-6 sm:pb-8 sm:pl-[6.5rem]">
                    <p className="text-sm sm:text-base font-light leading-[1.8] text-[#4B5563] mb-5 sm:mb-6 max-w-2xl" data-testid={`wreath-${step.id}-description`}>
                      {step.description}
                    </p>
                    {step.videos && <VideoGrid videos={step.videos} testPrefix={`wreath-${step.id}`} />}
                    {step.decorations && (
                      <DecorationList decorations={step.decorations} doneIds={progress.decorations} onToggle={(id) => toggleIn("decorations", id)} />
                    )}
                    <div className="mt-6 sm:mt-8 pt-5 border-t border-[#E5E0D6]/60 flex flex-wrap items-center gap-3">
                      {done ? (
                        <>
                          <span className="inline-flex items-center gap-2 text-sm text-[#2E5D3F] font-medium">
                            <Check size={16} strokeWidth={2.5} /> Step {idx + 1} done
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleIn("steps", step.id)}
                            className="text-xs text-[#6B7280] underline underline-offset-4 hover:text-[#2C2C2C]"
                            data-testid={`wreath-${step.id}-undo`}
                          >
                            Undo
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => completeAndNext(idx)}
                          className="inline-flex items-center rounded-full bg-[#2E5D3F] text-white hover:bg-[#244A32] px-6 py-3 text-[11px] uppercase tracking-[0.18em] transition-all hover:scale-105"
                          data-testid={`wreath-${step.id}-complete`}
                        >
                          <Check size={14} strokeWidth={2.5} className="mr-2" />
                          {idx < STEPS.length - 1 ? "Done, next step" : "Finish my wreath"}
                        </button>
                      )}
                    </div>
                  </div>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            );
          })}
        </AccordionPrimitive.Root>

        <div className="mt-12 sm:mt-16 text-center scroll-mt-44" data-testid="wreath-wreath-complete">
          {allDone ? (
            <div className="rounded-2xl bg-[#2E5D3F]/[0.06] border border-[#2E5D3F]/20 px-6 py-8 sm:py-10 mb-8 animate-fade-in-up" data-testid="wreath-complete-banner">
              <span className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#2E5D3F] text-white flex items-center justify-center">
                <Check size={22} strokeWidth={2.5} />
              </span>
              <p className="font-['Playfair_Display'] text-2xl sm:text-3xl text-[#2C2C2C] mb-2">Your wreath is complete!</p>
              <p className="text-sm font-light text-[#6B7280]">Beautiful work. Hang it up and enjoy it with the whole family, pets included.</p>

              <div className="mt-7 pt-7 border-t border-[#2E5D3F]/15 max-w-md mx-auto" data-testid="wreath-review-prompt">
                <div className="flex justify-center gap-[3px] mb-3" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <span key={i} className="w-6 h-6 bg-[#00B67A] flex items-center justify-center">
                      <svg viewBox="0 0 24 24" className="w-[72%] h-[72%] text-white"><path fill="currentColor" d="M12 1.5l2.76 7.6h8.04l-6.5 4.73 2.48 7.67L12 16.77l-6.78 4.73 2.48-7.67-6.5-4.73h8.04z" /></svg>
                    </span>
                  ))}
                </div>
                <p className="font-['Playfair_Display'] text-lg sm:text-xl text-[#2C2C2C] mb-1.5">How did your wreath turn out?</p>
                <p className="text-sm font-light text-[#6B7280] mb-5">
                  We&apos;re a small business and every review helps other pet owners find us. It only takes a minute.
                </p>
                <a
                  href="https://uk.trustpilot.com/evaluate/petalandpaw.co.uk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-full bg-[#191919] text-white hover:bg-[#191919]/90 px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] transition-all hover:scale-105"
                  data-testid="wreath-review-btn"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 mr-2 text-[#00B67A]" aria-hidden="true"><path fill="currentColor" d="M12 1.5l2.76 7.6h8.04l-6.5 4.73 2.48 7.67L12 16.77l-6.78 4.73 2.48-7.67-6.5-4.73h8.04z" /></svg>
                  Review us on Trustpilot
                </a>
              </div>
            </div>
          ) : (
            <p className="font-['Playfair_Display'] text-xl sm:text-2xl text-[#2C2C2C] mb-2">Enjoy your wreath!</p>
          )}
          <p className="text-sm font-light text-[#6B7280] mb-6">Don&apos;t have a kit yet? Everything you need comes in one box.</p>
          <Link
            to="/wreath-kit"
            className="inline-flex items-center rounded-full bg-[#2E5D3F] text-white hover:bg-[#244A32] px-7 py-4 text-xs uppercase tracking-[0.2em] transition-all hover:scale-105"
            data-testid="wreath-guide-kit-btn"
          >
            Get the Wreath Kit <ArrowRight size={14} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
