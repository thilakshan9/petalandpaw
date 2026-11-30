import { Link } from "react-router-dom";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown, VolumeX, ArrowRight } from "lucide-react";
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
    videos: [{ src: "step3-foliage.mp4" }],
  },
  {
    id: "step-4",
    title: "Finish the circle",
    description: "Work in the same direction all the way around. Tuck the last stems under your first bunch. Secure the wire at the back, cut it and tuck the sharp end into the moss.",
    videos: [
      { src: "step3-foliage.mp4", label: "Finish the circle" },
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

function DecorationList({ decorations }) {
  return (
    <AccordionPrimitive.Root type="multiple" className="mt-6 space-y-2.5" data-testid="decorations-accordion">
      {decorations.map((d) => (
        <AccordionPrimitive.Item key={d.id} value={d.id} className="rounded-xl border border-[#E5E0D6]/80 bg-[#FAF9F6] overflow-hidden">
          <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger
              className="group w-full flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 text-left hover:bg-white transition-colors"
              data-testid={`decoration-trigger-${d.id}`}
            >
              <span className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8DA399]" />
                <span className="text-sm sm:text-[15px] font-medium text-[#2C2C2C]">{d.title}</span>
                {d.note && (
                  <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[#8DA399] bg-[#8DA399]/10 rounded-full px-2.5 py-0.5">{d.note}</span>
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
      ))}
    </AccordionPrimitive.Root>
  );
}

export default function WreathGuidePage() {
  return (
    <div className="py-16 sm:py-24 md:py-28" data-testid="wreath-guide-page">
      <SEOHead title="How to Create a Wreath" description="A step-by-step video guide to making your own pet-safe Christmas wreath with the Petal & Paw wreath kit." />
      <div className="container mx-auto px-5 md:px-8 max-w-4xl">
        <header className="text-center mb-10 sm:mb-14 animate-fade-in-up">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-[#8DA399] mb-3 block">Wreath Kit Guide</span>
          <h1 className="font-['Playfair_Display'] text-3xl sm:text-5xl font-medium tracking-tight text-[#2C2C2C] mb-4">
            How to Create a Wreath
          </h1>
          <p className="text-sm sm:text-base font-light leading-[1.8] text-[#6B7280] max-w-xl mx-auto">
            Follow these six simple steps to turn your kit into a beautiful, pet-safe wreath. Open each step for the instructions and a short video to follow along at your own pace.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#6B7280]">
            <VolumeX size={14} strokeWidth={1.5} className="text-[#8DA399]" /> Videos play without sound
          </p>
        </header>

        <AccordionPrimitive.Root type="multiple" defaultValue={["step-1"]} className="space-y-3 sm:space-y-4" data-testid="wreath-steps-accordion">
          {STEPS.map((step, idx) => (
            <AccordionPrimitive.Item
              key={step.id}
              value={step.id}
              className="rounded-2xl bg-white border border-[#E5E0D6]/70 overflow-hidden shadow-[0_1px_2px_rgba(44,44,44,0.04)] data-[state=open]:shadow-[0_18px_40px_-24px_rgba(44,44,44,0.25)] transition-shadow"
              data-testid={`wreath-${step.id}`}
            >
              <AccordionPrimitive.Header>
                <AccordionPrimitive.Trigger
                  className="group w-full flex items-center gap-4 sm:gap-6 px-5 sm:px-8 py-5 sm:py-6 text-left"
                  data-testid={`wreath-${step.id}-trigger`}
                >
                  <span className="w-10 h-10 sm:w-12 sm:h-12 shrink-0 rounded-full border border-[#8DA399]/40 text-[#8DA399] font-['Playfair_Display'] text-base sm:text-lg flex items-center justify-center group-data-[state=open]:bg-[#8DA399] group-data-[state=open]:text-white group-data-[state=open]:border-[#8DA399] transition-colors">
                    {idx + 1}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.25em] font-semibold text-[#6B7280] mb-1">Step {idx + 1}</span>
                    <span className="block font-['Playfair_Display'] text-lg sm:text-2xl font-medium text-[#2C2C2C] leading-tight">{step.title}</span>
                  </span>
                  <Chevron />
                </AccordionPrimitive.Trigger>
              </AccordionPrimitive.Header>
              <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <div className="px-5 sm:px-8 pb-6 sm:pb-8 sm:pl-[6.5rem]">
                  <p className="text-sm sm:text-base font-light leading-[1.8] text-[#4B5563] mb-5 sm:mb-6 max-w-2xl" data-testid={`wreath-${step.id}-description`}>
                    {step.description}
                  </p>
                  {step.videos && <VideoGrid videos={step.videos} testPrefix={`wreath-${step.id}`} />}
                  {step.decorations && <DecorationList decorations={step.decorations} />}
                </div>
              </AccordionPrimitive.Content>
            </AccordionPrimitive.Item>
          ))}
        </AccordionPrimitive.Root>

        <div className="mt-12 sm:mt-16 text-center">
          <p className="font-['Playfair_Display'] text-xl sm:text-2xl text-[#2C2C2C] mb-2">Enjoy your wreath!</p>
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
