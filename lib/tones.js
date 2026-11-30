// Rotating colour themes for cards (How It Works, itinerary days, trust points).
// Pick with CARD_TONES[i % CARD_TONES.length].

export const CARD_TONES = [
  {
    card: "bg-[#eaf3f9] border-[#cfe3ef]",
    bar: "bg-blue",
    icon: "bg-blue text-white",
    label: "text-blue-deep",
    chip: "bg-white text-blue-deep ring-1 ring-[#cfe3ef]",
  },
  {
    card: "bg-[#fdf6e7] border-[#f1e1bd]",
    bar: "bg-gold",
    icon: "bg-gold text-navy-deep",
    label: "text-gold-deep",
    chip: "bg-white text-gold-deep ring-1 ring-[#f1e1bd]",
  },
  {
    card: "bg-[#fdeeee] border-[#f6d3d4]",
    bar: "bg-accent",
    icon: "bg-accent text-white",
    label: "text-accent-deep",
    chip: "bg-white text-accent-deep ring-1 ring-[#f6d3d4]",
  },
  {
    card: "bg-[#ebf6ef] border-[#cde8d7]",
    bar: "bg-[#2f7d57]",
    icon: "bg-[#2f7d57] text-white",
    label: "text-[#2a6f4d]",
    chip: "bg-white text-[#2a6f4d] ring-1 ring-[#cde8d7]",
  },
];

export const tone = (i) => CARD_TONES[i % CARD_TONES.length];
