import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        "primary-gradient":
          "linear-gradient(to right, rgb(79 70 229), rgb(147 51 234))",
      },
    },
  },
};

export default config;
