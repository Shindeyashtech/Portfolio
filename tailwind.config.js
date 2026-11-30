module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: {
    colors: { ink: "#05070d", glass: "#0b1020", fg: "#e6ecf5", mute: "#7d8aa3", cy: "#38e1ff", ok: "#3ddc84" },
    fontFamily: { display: ['"Instrument Serif"', "Georgia", "serif"], sans: ['"Space Grotesk"', "system-ui", "sans-serif"], mono: ['"Space Mono"', "ui-monospace", "monospace"] }
  } },
  plugins: []
};
