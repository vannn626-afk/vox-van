import { loadFont as loadSpaceGrotesk } from "@remotion/google-fonts/SpaceGrotesk";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadNewsreader } from "@remotion/google-fonts/Newsreader";

const spaceGrotesk = loadSpaceGrotesk();
const inter = loadInter();
const jetBrainsMono = loadJetBrainsMono();
const newsreader = loadNewsreader();

export const FONTS = {
  display: spaceGrotesk.fontFamily,
  serif: newsreader.fontFamily,
  sans: inter.fontFamily,
  mono: jetBrainsMono.fontFamily,
};

export const COLORS = {
  paper: "#F4EFE4",
  paperDeep: "#EAE3D2",
  card: "#FCFBF7",
  ink: "#151517",
  inkSoft: "#2C2B29",
  muted: "#625F57",
  line: "rgba(21, 21, 23, 0.14)",
  lineStrong: "#151517",
  yellow: "#FFE500",
  yellowSoft: "#FFF494",
  red: "#D94336",
  terracotta: "#C85A32",
  green: "#169B49",
  greenBg: "#E4F6EA",
  darkSurface: "#1B1B1F",
};

export const SAFE = {
  padX: 64,
  topHeaderH: 108,
  captionBottom: 185,
};
