import type { Metadata } from "next";
import { APP_NAME } from "@/lib/brand";
import { StudentDiscountPage } from "@/components/pages/StudentDiscountPage";

export const metadata: Metadata = {
	title: `Student Discount — ${APP_NAME}`,
	description: `Students get 30% off ${APP_NAME}'s premium plans with code STUDENT50. Perfect for school projects, presentations, and building your portfolio.`,
};

export default function App() {
	return <StudentDiscountPage />;
}
