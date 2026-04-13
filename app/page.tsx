export const unstable_instant = { prefetch: 'static' }
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const Kbd = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <kbd className={`hidden sm:inline-block px-1.5 py-0.5 text-[10px] font-sans font-semibold text-zinc-500 bg-zinc-100 border border-zinc-300 rounded-md dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-400 group-hover:border-zinc-400 transition-colors ${className}`}>
    {children}
  </kbd>
);

const ACTION_URLS = {
  docs: "https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
  vercel: "https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
  templates: "https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
  learn: "https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app",
};

export default function Home() {
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      if (modifier && e.key === "k") {
        e.preventDefault();
        setShowPalette((prev) => !prev);
        return;
      }

      if (e.key === "Escape") {
        setShowPalette(false);
        return;
      }

      // If palette is open, handle single-key shortcuts
      if (showPalette) {
        if (e.key.toLowerCase() === "d") {
          window.open(ACTION_URLS.docs, "_blank");
          setShowPalette(false);
        } else if (e.key.toLowerCase() === "v") {
          window.open(ACTION_URLS.vercel, "_blank");
          setShowPalette(false);
        } else if (e.key.toLowerCase() === "t") {
          window.open(ACTION_URLS.templates, "_blank");
          setShowPalette(false);
        } else if (e.key.toLowerCase() === "l") {
          window.open(ACTION_URLS.learn, "_blank");
          setShowPalette(false);
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showPalette]);

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black relative">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start relative">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            To get started, edit the page.tsx file.
          </h1>
          <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Looking for a starting point or more instructions? Head over to{" "}
            <a
              href={ACTION_URLS.templates}
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:underline inline-flex items-center gap-1 group"
            >
              Templates
              <Kbd>T</Kbd>
            </a>{" "}
            or the{" "}
            <a
              href={ACTION_URLS.learn}
              className="font-medium text-zinc-950 dark:text-zinc-50 hover:underline inline-flex items-center gap-1 group"
            >
              Learning
              <Kbd>L</Kbd>
            </a>{" "}
            center.
          </p>
        </div>
        <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-all hover:bg-[#383838] dark:hover:bg-[#ccc] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black dark:focus-visible:ring-white md:w-auto min-w-[158px] group"
            href={ACTION_URLS.vercel}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className="dark:invert"
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Deploy Now
            <Kbd className="text-zinc-400 bg-white/10 group-hover:bg-white/20 border-transparent">V</Kbd>
          </a>
          <a
            className="flex h-12 w-full items-center justify-center gap-2 rounded-full border border-solid border-black/[.08] px-5 transition-all hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black dark:focus-visible:ring-white md:w-auto min-w-[158px] group"
            href={ACTION_URLS.docs}
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
            <Kbd>D</Kbd>
          </a>
        </div>

        {/* Shortcut hint */}
        <div className="absolute bottom-8 left-16 text-xs text-zinc-400 hidden sm:block">
          Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> for actions
        </div>
      </main>

      {/* Quick Actions Palette */}
      {showPalette && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4 bg-black/20 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
              <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Quick Actions</h2>
            </div>
            <div className="p-2">
              <button
                onClick={() => { window.open(ACTION_URLS.docs, "_blank"); setShowPalette(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
              >
                <span>Documentation</span>
                <Kbd className="bg-zinc-50 border-zinc-200 group-hover:border-zinc-300">D</Kbd>
              </button>
              <button
                onClick={() => { window.open(ACTION_URLS.vercel, "_blank"); setShowPalette(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
              >
                <span>Deploy to Vercel</span>
                <Kbd className="bg-zinc-50 border-zinc-200 group-hover:border-zinc-300">V</Kbd>
              </button>
              <button
                onClick={() => { window.open(ACTION_URLS.templates, "_blank"); setShowPalette(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
              >
                <span>Explore Templates</span>
                <Kbd className="bg-zinc-50 border-zinc-200 group-hover:border-zinc-300">T</Kbd>
              </button>
              <button
                onClick={() => { window.open(ACTION_URLS.learn, "_blank"); setShowPalette(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
              >
                <span>Learning Center</span>
                <Kbd className="bg-zinc-50 border-zinc-200 group-hover:border-zinc-300">L</Kbd>
              </button>
            </div>
            <div className="p-3 bg-zinc-50 dark:bg-zinc-900/50 border-t border-zinc-100 dark:border-zinc-800 text-[10px] text-zinc-400 text-center">
              Press <kbd className="px-1 py-0.5 rounded border border-zinc-200 dark:border-zinc-700">ESC</kbd> to close
            </div>
          </div>
          <div className="fixed inset-0 -z-10" onClick={() => setShowPalette(false)} />
        </div>
      )}
    </div>
  );
}
