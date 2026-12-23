import { Inter_Tight, Instrument_Serif } from "next/font/google";

/* Typefaces for the V2 design language, shared by /v2 and /v3. */
export const v2Sans = Inter_Tight({ subsets: ["latin"], variable: "--font-v2-sans", display: "swap", preload: false });
export const v2Serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-v2-serif", display: "swap", preload: false });
