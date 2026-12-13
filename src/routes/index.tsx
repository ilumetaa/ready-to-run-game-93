import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import gameCss from "../game/index.css?url";

const App = lazy(() => import("../game/App"));

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gearspire" },
      { name: "description", content: "Build a train of gears, spin a colossal foundry tower and upgrade your forge in this isometric pixel game." },
      { name: "theme-color", content: "#10101c" },
    ],
    links: [{ rel: "stylesheet", href: gameCss }, { rel: "preload", as: "image", href: "/foundry.png" }],
  }),
  component: Index,
});

function Index() {
  const bg = <div style={{ minHeight: "100vh", background: "#10101c" }} />;
  return (
    <ClientOnly fallback={bg}>
      <Suspense fallback={bg}>
        <App />
      </Suspense>
    </ClientOnly>
  );
}
