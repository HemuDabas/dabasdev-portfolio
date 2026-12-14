import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { getPortfolioData } from "@/lib/seed";
import type { ThemeMode } from "@/lib/types";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  icons:{
    icon:"/uploads/1796969278543-logo.png",
  },
  title: "LIONTECH — Kuldeep Dabas | Full-Stack Developer",
  description:
    "Full-Stack Developer portfolio building resilient web applications, scalable APIs, and precision interfaces.",
};

function buildThemeInitScript(defaultTheme: ThemeMode): string {
  return `
(function() {
  try {
    var serverDefault = ${JSON.stringify(defaultTheme)};
    var lastServerDefault = localStorage.getItem('dabasdev-server-default');
    if (lastServerDefault !== serverDefault) {
      localStorage.setItem('dabasdev-server-default', serverDefault);
      localStorage.setItem('dabasdev-theme', serverDefault);
    }
    var theme = localStorage.getItem('dabasdev-theme') || serverDefault;
    var root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark', 'gold');
    } else if (theme === 'gold') {
      root.classList.add('dark', 'gold');
    } else {
      root.classList.add('dark');
      root.classList.remove('gold');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let defaultTheme: ThemeMode = "dark";
  try {
    const { profile } = await getPortfolioData();
    defaultTheme = profile.defaultTheme || "dark";
  } catch {
    defaultTheme = "dark";
  }

  const initialHtmlClass =
    defaultTheme === "light"
      ? ""
      : defaultTheme === "gold"
      ? "dark gold"
      : "dark";

  return (
    <html lang="en" className={initialHtmlClass} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: buildThemeInitScript(defaultTheme),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} leading-relaxed scroll-smooth antialiased bg-zinc-50 text-zinc-950 dark:bg-[#09090b] dark:text-zinc-100 gold:bg-[#060608] gold:text-amber-50 transition-colors duration-200 selection:bg-zinc-950 selection:text-white dark:selection:bg-white dark:selection:text-zinc-950 gold:selection:bg-[#D4AF37] gold:selection:text-black`}
      >
        {children}
      </body>
    </html>
  );
}
