import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "../components/pathik-page";
export const Route = createFileRoute("/about-us")({ component: AboutPage });
