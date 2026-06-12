import type { Metadata } from "next";
import { FaqPage } from "@/components/pages/FaqPage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `FAQ — ${APP_NAME}`,
};

export default function App() {
	return <FaqPage />;
}
