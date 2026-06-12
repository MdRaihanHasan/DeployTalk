import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { LicenseDeactivationPage } from "@/components/pages/LicenseDeactivationPage";

export const metadata: Metadata = {
	title: `Deactivate License — ${APP_NAME}`,
	description: `Deactivate your ${APP_NAME} commercial license from its current device to use it elsewhere.`,
};

export default function App() {
	return <LicenseDeactivationPage />;
}
