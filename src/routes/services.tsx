import { createFileRoute } from "@tanstack/react-router";
import { ServicesPage } from "../components/pathik-page";
export const Route = createFileRoute("/services")({ component: ServicesPage });
