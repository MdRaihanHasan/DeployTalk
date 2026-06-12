import type { Metadata } from "next";
import {
	HipaaCompliantScreenRecordingPage,
	hipaaCompliantScreenRecordingContent,
} from "@/components/pages/seo/HipaaCompliantScreenRecordingPage";
import { createFAQSchema } from "@/utils/web-schema";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title:
		`HIPAA-Compliant Screen Recording — Secure Healthcare Recordings | ${APP_NAME}`,
	description:
		`${APP_NAME} enables HIPAA-compliant screen recording for healthcare teams. Self-host recordings on your own AWS S3 bucket, keep PHI off third-party servers, and audit every line of open-source code.`,
	alternates: {
		canonical: "https://cap.so/hipaa-compliant-screen-recording",
	},
	openGraph: {
		title:
			`HIPAA-Compliant Screen Recording — Secure Healthcare Recordings | ${APP_NAME}`,
		description:
			`${APP_NAME} enables HIPAA-compliant screen recording for healthcare teams. Self-host recordings on your own AWS S3 bucket, keep PHI off third-party servers, and audit every line of open-source code.`,
		url: "https://cap.so/hipaa-compliant-screen-recording",
		siteName: APP_NAME,
		images: [
			{
				url: "https://cap.so/og.png",
				width: 1200,
				height: 630,
				alt: `${APP_NAME}: HIPAA-Compliant Screen Recording for Healthcare`,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title:
			`HIPAA-Compliant Screen Recording — Secure Healthcare Recordings | ${APP_NAME}`,
		description:
			`${APP_NAME} enables HIPAA-compliant screen recording for healthcare teams. Self-host recordings on your own AWS S3 bucket, keep PHI off third-party servers.`,
		images: ["https://cap.so/og.png"],
	},
};

export default function Page() {
	return (
		<>
			<script type="application/ld+json">
				{JSON.stringify(
					createFAQSchema(hipaaCompliantScreenRecordingContent.faqs),
				)}
			</script>
			<HipaaCompliantScreenRecordingPage />
		</>
	);
}
