import { createFileRoute } from "@tanstack/react-router";
import { AndroidPhone } from "@/components/android-phone";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Droidsim — Android Phone Mockup" },
      { name: "description", content: "Interactive Android phone mockup with status bar, notification shade, home screen, and app drawer." },
      { property: "og:title", content: "Droidsim — Android Phone Mockup" },
      { property: "og:description", content: "Interactive Android phone mockup with status bar, notification shade, home screen, and app drawer." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 py-10 px-4 flex flex-col items-center gap-6">
      <header className="text-center max-w-xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">Droidsim</h1>
        <p className="text-slate-400 mt-2 text-sm sm:text-base">
          An interactive Android phone mockup. Tap apps, swipe the notification shade, open the app drawer.
        </p>
      </header>
      <AndroidPhone />
      <p className="text-slate-500 text-xs">Drag the top bar down for notifications · Tap ▲ for app drawer · ◉ for home · ◀ to go back</p>
    </main>
  );
}
