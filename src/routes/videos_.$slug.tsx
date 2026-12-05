import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/videos_/$slug")({
  loader: () => {
    throw notFound();
  },
  head: () =>
    pageMeta("Video unavailable", "Browse approved TRIOTECH company, project and learning videos."),
});
