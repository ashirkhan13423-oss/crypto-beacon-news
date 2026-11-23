import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ethereum/how-does-ethereum-staking-work")({
  beforeLoad: () => {
    throw redirect({
      to: "/ethereum/what-is-ethereum-staking",
      statusCode: 301,
    });
  },
});
