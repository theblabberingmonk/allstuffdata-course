import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "AllStuffData — AI, byte-sized",
    template: "%s · AllStuffData",
  },
  description:
    "Short, visual lessons on how AI actually works: learning, LLMs, agents, image models and fine-tuning.",
  metadataBase: new URL("https://allstuffdata.vercel.app"),
};

// Runs before paint so a dark-theme visitor never sees a white flash.
const themeScript = `(function(){try{var s=localStorage.getItem("asd.theme");var d=s?s==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;if(d)document.documentElement.setAttribute("data-theme","dark");}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
