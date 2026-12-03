export const COLORS = {
  white: "#FFFFFF",

  background: "#FAFAFB",

  gray: {
    900: "#101828",
    800: "#1D2939",
    700: "#344054",
    600: "#475467",
    500: "#667085",
    400: "#98A2B3",
    300: "#D0D5DD",
    200: "#EAECF0",
    100: "#F2F4F7",
    50: "#F9FAFB",
  },

  primary: {
    950: "#3B1838",
    900: "#6C3167",
    800: "#834781",
    700: "#975F9D",
    600: "#B080B7",
    500: "#D3B2E5",
    400: "#E5D4F3",
    300: "#F4EBFF",
    200: "#F9F4FF",
  },

  secondary: {
    900: "#3E7E99",
    700: "#72AEC7",
    500: "#A5C8DB",
    300: "#E0EBF7",
  },

  status: {
    error: { light: "#FCD5D3", main: "#F04438", dark: "#A91E1E" },
    warning: { light: "#FEF0D9", main: "#F79009", dark: "#A9501E" },
    success: { light: "#CFF3E1", main: "#12B76A", dark: "#0F7462" },
  },

  imc: {
    Magreza: { light: "#D1E9FF", main: "#2E90FA", dark: "#175CD3" },
    Normal: { light: "#CFF3E1", main: "#12B76A", dark: "#0F7462" },
    Sobrepeso: { light: "#FEF0D9", main: "#F79009", dark: "#A9501E" },
    Obesidade: { light: "#FCD5D3", main: "#F04438", dark: "#A91E1E" },
  },

  code: {
    background: "#1A1023",
    border: "#2E2238",
    text: "#E9DDF2",
    muted: "#9C8AAE",
    key: "#E5A9F0",
    string: "#9FE2BF",
    number: "#F8C77E",
  },
} as const;
