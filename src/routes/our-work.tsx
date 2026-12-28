import { createFileRoute } from "@tanstack/react-router";
import { GenericPage } from "../components/pathik-page";
export const Route = createFileRoute("/our-work")({
  component: () => <GenericPage type="our-work" />,
});
