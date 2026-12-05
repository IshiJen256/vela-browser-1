import { createFileRoute } from "@tanstack/react-router";
import BrowserApp from "@/components/browser/BrowserApp";

export const Route = createFileRoute("/")({
  component: BrowserApp,
  head: () => ({
    meta: [
      { title: "MindStudy — Search for Lessons" },
      {
        name: "description",
        content:
          "Search for lessons, courses and study resources, and open them all in one calm study space.",
      },
    ],
  }),
});