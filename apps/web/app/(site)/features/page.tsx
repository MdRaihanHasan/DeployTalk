import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { FeaturesPage } from "./FeaturesPage";

export const metadata: Metadata = {
	title: `Features - ${APP_NAME}`,
	description: `Discover all the powerful features ${APP_NAME} offers for screen recording, sharing, and collaboration. From AI-powered tools to advanced editing capabilities.`,
};

export default function Page() {
	return <FeaturesPage />;
}
