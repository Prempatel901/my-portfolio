import SmoothScroller from "@/components/SmoothScroller";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import CustomCursor from "@/components/CustomCursor";

export const metadata = {
  title: "Prem Patel — Full Stack Developer",
  description: "Full Stack Developer crafting responsive, creative, and scalable web experiences.",
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    var systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    var theme = (saved === 'dark' || saved === 'light') ? saved : (systemDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased overflow-x-hidden bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <ThemeProvider>
          <CustomCursor />
          <SmoothScroller>
            <Navbar />
            {children}
          </SmoothScroller>
        </ThemeProvider>
      </body>
    </html>
  );
}
