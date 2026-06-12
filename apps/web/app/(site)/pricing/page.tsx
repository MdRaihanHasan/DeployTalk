import type { Metadata } from "next";
import { PricingPage } from "@/components/pages/PricingPage";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `Pricing — ${APP_NAME}`,
};

export default function App() {
	return <PricingPage />;
}
