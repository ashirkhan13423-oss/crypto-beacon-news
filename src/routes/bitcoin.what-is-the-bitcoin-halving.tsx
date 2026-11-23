import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bitcoin/what-is-the-bitcoin-halving")({
  beforeLoad: () => {
    throw redirect({
      to: "/bitcoin/how-does-bitcoin-halving-work",
      statusCode: 301,
    });
  },
});
