import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { TermsPage } from "@/components/pages/TermsPage";

export const metadata: Metadata = {
	title: `Terms of Service — ${APP_NAME}`,
};

export default function App() {
	return <TermsPage />;
}
