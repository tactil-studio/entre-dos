import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo-entre2.svg";
import TikTokIcon from "@/components/icons/TikTokIcon";
import { useLang } from "@/contexts/LangContext";
import { menuNavigation, menuUrl } from "@/lib/groupMenu";
import { resolveLang } from "@/lib/menuData";

const FooterSection = () => {
	const { t, lang } = useLang();
	const { pathname } = useLocation();
	const menuPage = pathname.match(/^\/(?:carta|sugerencias|menu-grupos)(?:\/(es|en|ca|fr))?\/?$/);
	const menuLang = resolveLang(menuPage ? (menuPage[1] ?? "es") : lang);
	const tf = t.footer;
	const bgColor = "hsl(0 0% 6%)";

	return (
		<footer
			id="contact"
			className="py-16 text-background relative overflow-hidden"
			style={{ backgroundColor: bgColor }}
		>
			{/* Decorative elements */}
			<div className="absolute top-0 left-1/4 w-64 h-64 bg-olive/5 rounded-full blur-3xl"></div>
			<div className="absolute bottom-0 right-1/4 w-48 h-48 bg-olive/5 rounded-full blur-3xl"></div>

			<div className="max-w-7xl mx-auto px-6 relative z-10">
				{/* Top accent line */}
				<div className="w-20 h-0.5 bg-gradient-to-r from-olive to-olive/0 mx-auto mb-12"></div>

				<div className="grid md:grid-cols-4 gap-12 mb-12">
					{/* Logo & Tagline */}
					<div className="md:col-span-1 flex flex-col items-center md:items-start">
						<img
							src={logo}
							alt="Entre 2"
							className="h-12 brightness-0 invert mb-4"
						/>
						<p className="text-background/70 font-body text-sm text-center md:text-left italic">
							{tf.tagline}
						</p>
					</div>

					{/* Quick Links */}
					<div className="md:col-span-1 text-center md:text-left">
						<h3 className="text-background text-xs tracking-[0.3em] uppercase font-body mb-4 font-semibold">
							{tf.navTitle}
						</h3>
						<ul className="space-y-2">
							<li>
								<Link
									to="/"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{tf.navHome}
								</Link>
							</li>
							<li>
								<Link
									to={menuUrl("carta", menuLang)}
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{tf.navMenu}
								</Link>
							</li>
							<li>
								<Link
									to={menuUrl("menu-grupos", menuLang)}
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{menuNavigation[menuLang].groups}
								</Link>
							</li>
							<li>
								<a
									href="/#about"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{tf.navAbout}
								</a>
							</li>
							<li>
								<a
									href="/#gallery"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{tf.navGallery}
								</a>
							</li>
							<li>
								<Link
									to="/contacto"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									{t.nav.contact}
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact Info */}
					<div className="md:col-span-1 text-center md:text-left">
						<h3 className="text-background text-xs tracking-[0.3em] uppercase font-body mb-4 font-semibold">
							{tf.contactTitle}
						</h3>
						<ul className="space-y-3">
							<li className="flex items-start gap-2 justify-center md:justify-start">
								<MapPin
									size={16}
									className="text-background/80 mt-0.5 shrink-0"
								/>
								<span className="text-background/80 text-sm font-body">
									Carrer del Carme, 40
									<br />
									08001 Barcelona
								</span>
							</li>
							<li className="flex items-center gap-2 justify-center md:justify-start">
								<Mail size={16} className="text-background/80 shrink-0" />
								<a
									href="mailto:info@restaurante-entredos.com"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									info@restaurante-entredos.com
								</a>
							</li>
							<li className="flex items-center gap-2 justify-center md:justify-start">
								<Phone size={16} className="text-background/80 shrink-0" />
								<a
									href="tel:+34937308487"
									className="text-background/80 hover:text-background transition-colors text-sm font-body"
								>
									937308487
								</a>
							</li>
						</ul>
					</div>

					{/* Hours & Social */}
					<div className="md:col-span-1 text-center md:text-left">
						<h3 className="text-background text-xs tracking-[0.3em] uppercase font-body mb-4 font-semibold">
							{tf.hoursTitle}
						</h3>
						<p className="text-background/80 text-sm font-body mb-1">
							{tf.monThu}
						</p>
						<p className="text-background/80 text-sm font-body mb-1">
							{tf.fri}
						</p>
						<p className="text-background/80 text-sm font-body mb-1">
							{tf.sat}
						</p>
						<p className="text-background/80 text-sm font-body mb-4">
							{tf.sun}
						</p>

						<a
							href="https://www.instagram.com/entredos.restaurante/"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors font-body text-sm mt-4"
						>
							<Instagram size={20} />
							<span>@entredos.restaurante</span>
						</a>
						<a
							href="https://www.tiktok.com/@entredos.restaurante"
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 text-background/70 hover:text-background transition-colors font-body text-sm mt-2"
						>
							<TikTokIcon size={20} />
							<span>@entredos.restaurante</span>
						</a>
					</div>
				</div>

				{/* Bottom bar */}
				<div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
					<p className="text-background/50 text-xs font-body tracking-widest uppercase">
						© {new Date().getFullYear()} Entre Dos · {tf.rights}
					</p>
					<p className="text-background/40 text-xs font-body">
						{tf.design} <span className="text-background/60">♥</span>{" "}
						{tf.designSuffix}
					</p>
				</div>
			</div>
		</footer>
	);
};

export default FooterSection;
