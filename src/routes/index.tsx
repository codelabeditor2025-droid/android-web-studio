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
    <main className="h-screen w-screen overflow-hidden flex items-center justify-center px-4">
      <AndroidPhone />
    </main>
  );
}
