import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

// The game needs WebGL, audio and browser storage, so it loads in the browser only.
const VoltArena = lazy(() => import("@/game/VoltArena"));

const title = "Arena Strike 3D";
const description = "Fast-paced 3D FPS with free-for-all bot battles and skill-based mechanics.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Loading() {
  return <div style={{ minHeight: "100vh", background: "#080e16" }} />;
}

function Index() {
  return (
    <ClientOnly fallback={<Loading />}>
      <Suspense fallback={<Loading />}>
        <VoltArena />
      </Suspense>
    </ClientOnly>
  );
}
