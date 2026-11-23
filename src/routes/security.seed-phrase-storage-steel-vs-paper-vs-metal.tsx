import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/security/seed-phrase-storage-steel-vs-paper-vs-metal")({
  beforeLoad: () => {
    throw redirect({
      to: "/security/how-to-store-crypto-seed-phrase-safely",
      statusCode: 301,
    });
  },
});
