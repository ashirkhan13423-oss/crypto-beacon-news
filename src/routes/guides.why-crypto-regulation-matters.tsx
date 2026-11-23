import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/guides/why-crypto-regulation-matters")({
  beforeLoad: () => {
    throw redirect({
      to: "/guides/why-governments-regulate-cryptocurrency",
      statusCode: 301,
    });
  },
});
