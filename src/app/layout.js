import SmoothScroller from "@/components/SmoothScroller";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Portfolio",
  description: "My Portfolio Project",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased overflow-x-hidden">
        <SmoothScroller>
          <Navbar/>
          {children}
        </SmoothScroller>
      </body>
    </html>
  );
}