/** Page colours from the logo's open book, with a text colour that reads on each. */
export const tones = {
  blue: "bg-ccrm-blue text-white on-dark",
  red: "bg-ccrm-red text-white on-dark",
  green: "bg-ccrm-green text-white on-dark",
  sky: "bg-ccrm-sky text-white on-dark",
  ink: "bg-ccrm-ink text-white on-dark",
  yellow: "bg-ccrm-yellow text-ccrm-deep",
} as const;

export type Tone = keyof typeof tones;

export const toneFills: Record<Tone, string> = {
  blue: "fill-ccrm-blue",
  red: "fill-ccrm-red",
  green: "fill-ccrm-green",
  sky: "fill-ccrm-sky",
  ink: "fill-ccrm-ink",
  yellow: "fill-ccrm-yellow",
};
