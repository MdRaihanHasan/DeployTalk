import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { UpdatesPage } from "@/components/pages/UpdatesPage";

export const metadata: Metadata = {
	title: `Blog — ${APP_NAME}`,
};

export default function App() {
	return <UpdatesPage />;
}
