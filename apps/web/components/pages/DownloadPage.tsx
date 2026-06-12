"use client";

import { Button } from "@cap/ui";
import { useDetectPlatform } from "hooks/useDetectPlatform";
import Link from "next/link";
import { useState } from "react";
import { trackEvent } from "@/app/utils/analytics";
import { APP_NAME } from "@/lib/brand";
import {
	getDownloadButtonText,
	getDownloadUrl,
	getPlatformIcon,
	getVersionText,
	PlatformIcons,
} from "@/utils/platform";

export const DownloadPage = () => {
	const { platform, isIntel } = useDetectPlatform();
	const [copiedCliCommand, setCopiedCliCommand] = useState(false);
	const loading = platform === null;
	const primaryDownloadUrl = getDownloadUrl(platform, isIntel);
	const cliInstallCommand =
		platform === "windows"
			? "irm https://cap.so/install-cli.ps1 | iex"
			: "curl -fsSL https://cap.so/install-cli.sh | sh";

	const trackDownloadClick = (ctaLocation: string, targetUrl: string) => {
		trackEvent("download_cta_clicked", {
			source_page: "download_page",
			cta_location: ctaLocation,
			target_url: targetUrl,
			detected_platform: platform ?? "unknown",
			is_intel: Boolean(isIntel),
		});
	};

	const copyCliInstallCommand = async () => {
		await navigator.clipboard.writeText(cliInstallCommand);
		setCopiedCliCommand(true);
		trackEvent("cli_install_command_copied", {
			source_page: "download_page",
			detected_platform: platform ?? "unknown",
		});
		window.setTimeout(() => setCopiedCliCommand(false), 2000);
	};

	return (
		<div className="pt-[140px] pb-20 md:pb-28 wrapper wrapper-sm">
			<div className="text-center">
				<span className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-9 fade-in-down animate-delay-1">
					Download
				</span>
				<h1 className="mt-5 text-4xl font-semibold tracking-[-0.02em] text-gray-12 fade-in-down animate-delay-1 md:text-6xl">
					Download {APP_NAME}
				</h1>
				<p className="px-4 mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-10 fade-in-down animate-delay-2 md:px-0">
					The quickest way to share your screen. Pin to your dock or taskbar and
					record in seconds.
				</p>

				<div className="flex flex-col items-center mt-10 space-y-4 fade-in-up animate-delay-2">
					<Button
						variant="blue"
						size="lg"
						href={primaryDownloadUrl}
						onClick={() => trackDownloadClick("primary", primaryDownloadUrl)}
						className="flex justify-center items-center py-6 font-medium text-white rounded-full"
					>
						{!loading && getPlatformIcon(platform)}
						{getDownloadButtonText(platform, loading, isIntel)}
					</Button>

					<div className="text-sm text-gray-10">{getVersionText(platform)}</div>

					{/* Windows SmartScreen video and instructions */}
					{platform === "windows" && (
						<div className="mt-4 max-w-md">
							<video
								src="/windows-smartscreen.mp4"
								autoPlay
								loop
								muted
								playsInline
								className="mx-auto w-full rounded-2xl border shadow-sm border-gray-4"
								style={{ maxWidth: "300px" }}
							/>
							<p className="mt-3 text-sm leading-6 text-gray-9">
								Whilst {APP_NAME} for Windows is in early beta, after downloading
								and running the app, follow the steps above to whitelist{" "}
								{APP_NAME} on your PC.
							</p>
						</div>
					)}
				</div>

				<div className="flex justify-center items-center mt-8 fade-in-up animate-delay-2">
					<PlatformIcons source="download_page" />
				</div>

				<div className="mx-auto mt-10 max-w-xl fade-in-up animate-delay-2">
					<div className="p-6 text-left rounded-2xl border shadow-sm border-gray-4 bg-gray-1">
						<div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
							<div>
								<h3 className="text-sm font-semibold text-gray-12">
									Install the {APP_NAME} CLI
								</h3>
								<p className="mt-1 text-xs leading-5 text-gray-10">
									Already have {APP_NAME} Desktop? Link the bundled CLI for
									agents, scripts, and terminals.
								</p>
							</div>
							<Button
								type="button"
								size="sm"
								variant="gray"
								onClick={copyCliInstallCommand}
								className="rounded-full shrink-0"
							>
								{copiedCliCommand ? "Copied" : "Copy command"}
							</Button>
						</div>
						<code className="block overflow-x-auto px-3 py-2 mt-4 font-mono text-xs rounded-lg border border-gray-4 bg-gray-2 text-gray-12">
							{cliInstallCommand}
						</code>
					</div>
				</div>

				<div className="pb-4 mt-12 fade-in-up animate-delay-2">
					<h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.15em] text-gray-9">
						Other download options
					</h3>
					<div className="flex flex-col gap-3 justify-center items-center md:flex-row">
						{platform !== "windows" && (
							<a
								href="/download/windows"
								onClick={() =>
									trackDownloadClick(
										"other_option_windows",
										"/download/windows",
									)
								}
								className="text-sm transition-all text-gray-10 hover:underline"
							>
								Windows (Beta)
							</a>
						)}
						{platform !== "linux" && (
							<a
								href="/download/linux"
								onClick={() =>
									trackDownloadClick("other_option_linux", "/download/linux")
								}
								className="text-sm transition-all text-gray-10 hover:underline"
							>
								Linux AppImage
							</a>
						)}
						{platform === "linux" && (
							<>
								<a
									href="/download/linux-deb"
									onClick={() =>
										trackDownloadClick(
											"other_option_linux_deb",
											"/download/linux-deb",
										)
									}
									className="text-sm transition-all text-gray-10 hover:underline"
								>
									Debian/Ubuntu
								</a>
								<a
									href="/download/linux-rpm"
									onClick={() =>
										trackDownloadClick(
											"other_option_linux_rpm",
											"/download/linux-rpm",
										)
									}
									className="text-sm transition-all text-gray-10 hover:underline"
								>
									Fedora/RHEL
								</a>
							</>
						)}
						{platform === "macos" && isIntel && (
							<a
								href="/download/apple-silicon"
								onClick={() =>
									trackDownloadClick(
										"other_option_apple_silicon",
										"/download/apple-silicon",
									)
								}
								className="text-sm transition-all text-gray-10 hover:underline"
							>
								Apple Silicon
							</a>
						)}
						{platform === "macos" && !isIntel && (
							<a
								href="/download/apple-intel"
								onClick={() =>
									trackDownloadClick(
										"other_option_apple_intel",
										"/download/apple-intel",
									)
								}
								className="text-sm transition-all text-gray-10 hover:underline"
							>
								Apple Intel
							</a>
						)}
						{platform !== "macos" && (
							<>
								<a
									href="/download/apple-silicon"
									onClick={() =>
										trackDownloadClick(
											"other_option_apple_silicon",
											"/download/apple-silicon",
										)
									}
									className="text-sm transition-all text-gray-8 hover:underline"
								>
									Apple Silicon
								</a>
								<a
									href="/download/apple-intel"
									onClick={() =>
										trackDownloadClick(
											"other_option_apple_intel",
											"/download/apple-intel",
										)
									}
									className="text-sm transition-all text-gray-8 hover:underline"
								>
									Apple Intel
								</a>
							</>
						)}
						<Link
							href="/download/versions"
							onClick={() =>
								trackDownloadClick("all_versions", "/download/versions")
							}
							className="text-sm transition-all text-gray-10 hover:underline"
						>
							All versions
						</Link>
					</div>
				</div>

				{/* Discreet SEO Links */}
				<div className="pt-8 mt-24 text-xs border-t border-gray-4 text-gray-12">
					<div className="flex flex-wrap gap-y-2 gap-x-4 justify-center items-center mx-auto max-w-lg">
						<Link
							href="/screen-recorder"
							className="text-xs hover:text-gray-8 hover:underline"
						>
							Screen Recorder
						</Link>
						<span className="hidden md:inline">•</span>
						<Link
							href="/free-screen-recorder"
							className="text-xs hover:text-gray-8 hover:underline"
						>
							Free Screen Recorder
						</Link>
						<span className="hidden md:inline">•</span>
						<Link
							href="/screen-recorder-mac"
							className="text-xs hover:text-gray-8 hover:underline"
						>
							Mac Screen Recorder
						</Link>
						<span className="hidden md:inline">•</span>
						<Link
							href="/screen-recorder-windows"
							className="text-xs hover:text-gray-8 hover:underline"
						>
							Windows Screen Recorder
						</Link>
						<span className="hidden md:inline">•</span>
						<Link
							href="/screen-recording-software"
							className="text-xs hover:text-gray-8 hover:underline"
						>
							Recording Software
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
};
