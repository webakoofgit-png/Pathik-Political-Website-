import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "../components/pathik-page";
export const Route = createFileRoute("/contact")({ component: ContactPage });
