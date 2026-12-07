import { atom } from "jotai";

const app_theme = atom<"light" | "dark">("dark");

// Torch AI sidebar state - open by default
const torch_ai_sidebar_open = atom<boolean>(false);

export { app_theme, torch_ai_sidebar_open };

/**
 * True while an overlay photo essay is showing: the nav bar stays hidden
 * until the reader scrolls so the photograph lands first.
 */
export const immersive_header = atom<boolean>(false);
