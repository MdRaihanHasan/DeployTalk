import type { Metadata } from "next";
import {
	RecordScreenPage,
	recordScreenContent,
} from "@/components/pages/seo/RecordScreenPage";
import { createFAQSchema } from "@/utils/web-schema";
import { APP_NAME } from "@/lib/brand";

export const metadata: Metadata = {
	title: `Record Screen — Free HD Screen Recorder with Instant Sharing | ${APP_NAME}`,
	description:
		`Record your screen in HD on Mac or Windows with ${APP_NAME}. Capture audio, webcam overlay, and share with a link instantly. Free, open-source, no watermarks, no time limits in Studio Mode.`,
	alternates: {
		canonical: "https://cap.so/record-screen",
	},
	openGraph: {
		title: `Record Screen — Free HD Screen Recorder with Instant Sharing | ${APP_NAME}`,
		description:
			"Record your screen in HD on Mac or Windows. Capture audio and webcam, then share with a link instantly. Free, open-source, no watermarks.",
		url: "https://cap.so/record-screen",
		siteName: APP_NAME,
		images: [
			{
				url: "https://cap.so/og.png",
				width: 1200,
				height: 630,
				alt: `${APP_NAME}: Record Your Screen for Free`,
			},
		],
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: `Record Screen — Free HD Screen Recorder with Instant Sharing | ${APP_NAME}`,
		description:
			"Record your screen in HD on Mac or Windows. Capture audio and webcam, then share with a link instantly. Free, open-source, no watermarks.",
		images: ["https://cap.so/og.png"],
	},
};

export default function Page() {
	return (
		<>
			<script type="application/ld+json">
				{JSON.stringify(createFAQSchema(recordScreenContent.faqs))}
			</script>
			<RecordScreenPage />
		</>
	);
}
