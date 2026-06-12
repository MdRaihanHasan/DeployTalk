import { Button } from "@cap/ui";
import Image from "next/image";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import MobileMenu from "@/components/ui/MobileMenu";
import { DesktopNavLinks } from "./DesktopNavLinks";

interface NavbarProps {
	stars?: string;
}

export const Navbar = ({ stars }: NavbarProps) => {
	return (
		<header className="fixed inset-x-0 top-4 z-[51] flex justify-center px-4 duration-500 animate-in fade-in slide-in-from-top-4 lg:top-6">
			<nav className="flex h-14 w-full max-w-[1180px] items-center gap-6 rounded-full border border-black/5 bg-white/70 px-3 pl-5 shadow-[0_8px_30px_rgba(0,0,0,0.06)] backdrop-blur-xl backdrop-saturate-150">
				<Link href="/home" className="shrink-0" aria-label="Home">
					<BrandLogo
						height={26}
						className="transition-opacity duration-200 hover:opacity-80"
					/>
				</Link>

				<div className="hidden flex-1 justify-center lg:flex">
					<DesktopNavLinks />
				</div>

				<div className="ml-auto hidden items-center gap-1.5 lg:flex">
					<Link
						href="https://github.com/CapSoftware/Cap"
						target="_blank"
						aria-label="GitHub"
						className="flex h-9 items-center gap-2 rounded-full px-3 text-sm font-medium text-gray-11 transition-colors hover:bg-gray-3 hover:text-gray-12"
					>
						<Image src="/github.svg" alt="GitHub" width={16} height={16} />
						{stars && <span className="tabular-nums">{stars}</span>}
					</Link>
					<Link
						href="/login"
						className="flex h-9 items-center rounded-full px-3.5 text-sm font-medium text-gray-11 transition-colors hover:text-gray-12"
					>
						Sign in
					</Link>
					<Button
						variant="dark"
						href="/signup"
						size="sm"
						className="rounded-full font-medium"
					>
						Get started
					</Button>
				</div>

				<details className="group ml-auto lg:hidden">
					<summary
						className="flex cursor-pointer list-none items-center pr-1 marker:hidden [&::-webkit-details-marker]:hidden"
						aria-label="Open menu"
					>
						<span className="flex flex-col gap-[5px]" aria-hidden="true">
							<span className="block h-0.5 w-6 bg-black transition-transform duration-200 group-open:translate-y-[7px] group-open:rotate-45" />
							<span className="block h-0.5 w-6 bg-black transition duration-200 group-open:-translate-x-1 group-open:opacity-0" />
							<span className="block h-0.5 w-6 bg-black transition-transform duration-200 group-open:-translate-y-[7px] group-open:-rotate-45" />
						</span>
					</summary>
					<MobileMenu stars={stars} />
				</details>
			</nav>
		</header>
	);
};
