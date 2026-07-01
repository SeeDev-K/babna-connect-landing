import { createFileRoute } from "@tanstack/react-router";
import { ProfessionalContactsPage } from "../professional-contacts-page";

export const Route = createFileRoute("/contacts-professionnels")({ component: ProfessionalContactsPage });
