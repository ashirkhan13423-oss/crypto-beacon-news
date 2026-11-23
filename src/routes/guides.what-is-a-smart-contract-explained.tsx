import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/guides/what-is-a-smart-contract-explained")({
  beforeLoad: () => {
    throw redirect({
      to: "/ethereum/what-is-a-smart-contract",
      statusCode: 301,
    });
  },
});
