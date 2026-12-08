import { Anton, Cormorant_Garamond, Fraunces, Newsreader, Playfair_Display } from "next/font/google";

/*
 * The clients' own display faces, used only inside Work chapters and Transformation Records (DEC-054).
 * Jacob's display face is Impact, a system font; Anton stands in where Impact is not installed.
 */
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], display: "swap", variable: "--font-client-cormorant" });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--font-client-newsreader" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["800", "900"], display: "swap", variable: "--font-client-playfair" });
const anton = Anton({ subsets: ["latin"], weight: ["400"], display: "swap", variable: "--font-client-anton" });
const fraunces = Fraunces({ subsets: ["latin"], weight: ["400"], display: "swap", variable: "--font-client-fraunces" });

export const clientFontVariables = [anton.variable, cormorant.variable, newsreader.variable, playfair.variable, fraunces.variable].join(" ");
