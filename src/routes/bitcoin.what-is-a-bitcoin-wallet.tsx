import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bitcoin/what-is-a-bitcoin-wallet")({
  beforeLoad: () => {
    throw redirect({
      to: "/bitcoin/bitcoin-wallets-complete-guide",
      statusCode: 301,
    });
  },
});
