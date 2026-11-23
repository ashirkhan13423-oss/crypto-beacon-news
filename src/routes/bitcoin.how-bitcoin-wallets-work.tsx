import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bitcoin/how-bitcoin-wallets-work")({
  beforeLoad: () => {
    throw redirect({
      to: "/bitcoin/bitcoin-wallets-complete-guide",
      statusCode: 301,
    });
  },
});
