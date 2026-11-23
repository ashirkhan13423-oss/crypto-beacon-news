import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bitcoin/what-is-a-bitcoin-seed-phrase")({
  beforeLoad: () => {
    throw redirect({
      to: "/security/what-is-a-seed-phrase",
      statusCode: 301,
    });
  },
});
