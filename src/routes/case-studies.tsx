import { createFileRoute } from "@tanstack/react-router";
import { GenericPage } from "../components/pathik-page";
export const Route = createFileRoute("/case-studies")({
  component: () => <GenericPage type="case-studies" />,
});
