import type { Metadata } from "next";
import { DownloadPage } from "@/components/pages/DownloadPage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `Download — ${APP_NAME}`,
};

export default function App() {
	return <DownloadPage />;
}
