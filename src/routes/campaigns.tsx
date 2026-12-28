import { createFileRoute } from "@tanstack/react-router";
import { GenericPage } from "../components/pathik-page";
export const Route = createFileRoute("/campaigns")({
  component: () => <GenericPage type="campaigns" />,
});
