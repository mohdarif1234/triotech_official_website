import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageMeta } from "@/lib/page-meta";
export const Route = createFileRoute("/work_/$slug")({
  loader: () => {
    throw notFound();
  },
  head: () =>
    pageMeta(
      "Project unavailable",
      "Approved TRIOTECH project case studies will appear in our work gallery.",
    ),
});
