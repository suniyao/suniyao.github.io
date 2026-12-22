import type { Metadata } from "next";
import "@fontsource/noto-serif-sc/400.css";
import "@fontsource/noto-serif-tc/400.css";
import "@/ui/styles/globals.css";
import NavBar from "@/components/NavBar";
import { Analytics } from "@vercel/analytics/next"

export const metadata: Metadata = {
  title: "Stephanie Yao",
  description: "personal website of Stephanie Yao, a math / design / building enjoyer.",
  metadataBase: new URL("https://suniyao.github.io"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <head>
        {/* Apply the preferred theme before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            let theme;
            try { theme = localStorage.getItem("theme"); } catch {}
            const systemDark = matchMedia("(prefers-color-scheme: dark)").matches;
            document.documentElement.dataset.theme =
              theme === "dark" || theme === "light" ? theme : systemDark ? "dark" : "light";
          })();
        ` }} />
      </head>
      <body className="h-full flex flex-col">
        <header className="absolute inset-x-0 z-50 h-20 sm:h-30 flex items-center">
          <div className="max-w-7xl mx-auto flex justify-end w-full px-12 sm:px-10 lg:px-20">
            <div className="py-2">
              <NavBar />
            </div>
          </div>
        </header>

        {/* Main Content - With proper spacing from edges */}
        <main className="flex-1 px-12 sm:px-10 lg:px-20 pt-20 sm:pt-24 pb-6 sm:pb-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

        {/* Footer - Consistent spacing */}
        <footer className="px-12 sm:px-10 lg:px-20 py-6 sm:py-8">
          <div className="max-w-7xl mx-auto text-center">
            <p className="text-[13px] sm:text-[15px] text-muted dark:text-gray-600">
              © Copyright {new Date().getFullYear()} Stephanie Yao.
            </p>
          </div>
        </footer>
        <Analytics/>
          <script type="text/javascript">
          var sc_project=13192749; 
          var sc_invisible=1; 
          var sc_security="acf14ee8"; 
          </script>
          <script type="text/javascript"
          src="https://www.statcounter.com/counter/counter.js" async></script>
      </body>
    </html>
  );
}
