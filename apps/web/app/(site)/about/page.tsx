import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { AboutPage } from "@/components/pages/AboutPage";

export const metadata: Metadata = {
	title: `About — ${APP_NAME}`,
	description: `${APP_NAME} is an open source screen recorder built on privacy, transparency, and community. Learn why we started ${APP_NAME} and what we stand for.`,
};

export default function App() {
	return <AboutPage />;
}
