import { useEffect, useLayoutEffect } from "react";
import { Link, useParams } from "react-router-dom";
import floral from "@/assets/floral-day.webp";
import FooterSection from "@/components/FooterSection";
import Navbar from "@/components/Navbar";
import MenuCategoryNavigation from "@/components/MenuCategoryNavigation";
import { useLang } from "@/contexts/LangContext";
import { useMode } from "@/contexts/ModeContext";
import { groupMenus, menuUrl } from "@/lib/groupMenu";
import { langOrder, languages, resolveLang } from "@/lib/menuData";

const MenuGrupos = () => {
	const { lang: langParam } = useParams();
	const lang = resolveLang(langParam);
	const { lang: siteLang, setLang } = useLang();
	const { mode } = useMode();
	const menu = groupMenus[lang];

	useEffect(() => {
		if ((lang === "es" || lang === "en") && siteLang !== lang) setLang(lang);
	}, [lang, siteLang, setLang]);

	useLayoutEffect(() => {
		document.documentElement.classList.remove("dark");
		return () => {
			document.documentElement.classList.toggle("dark", mode === "night");
		};
	}, [mode]);

	return (
		<div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: "var(--surface-sage)" }}>
			<img src={floral} alt="" aria-hidden="true" className="pointer-events-none select-none absolute -left-20 top-0 w-72 md:w-96 opacity-20 -scale-x-100 rotate-6" />
			<img src={floral} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none select-none absolute -right-20 top-[35rem] w-72 md:w-96 opacity-20" />
			<Navbar />

			<main className="relative z-10 px-6 pt-32 pb-24">
				<header className="max-w-3xl mx-auto text-center mb-12">
					<p className="text-xs font-mono-label tracking-[0.2em] uppercase text-muted-foreground mb-4">{menu.eyebrow}</p>
					<h1 className="font-heading text-5xl md:text-6xl lg:text-7xl text-foreground">
						{menu.title} <span className="italic">{menu.titleItalic}</span>
					</h1>
					<MenuCategoryNavigation lang={lang} active="menu-grupos" />
					<div className="inline-flex flex-wrap justify-center gap-1 mt-6 p-1.5 rounded-xl bg-white/35">
						{langOrder.map((code) => (
							<Link key={code} to={menuUrl("menu-grupos", code)} aria-current={code === lang ? "page" : undefined} className={`px-4 py-1.5 text-[10px] font-mono-label rounded-lg transition-colors ${code === lang ? "bg-foreground text-background" : "text-foreground/60 hover:text-foreground hover:bg-white/40"}`}>
								{languages[code].nativeName}
							</Link>
						))}
					</div>
				</header>

				<article className="max-w-3xl mx-auto rounded-2xl shadow-2xl px-6 py-10 md:px-16 md:py-14 text-center text-[#2D5016]" style={{ backgroundColor: "#F5EDE0" }}>
					<p className="font-mono-label text-xs tracking-[0.2em] uppercase text-[#5A7A3A] mb-4">Entre Dos · Tapas Bar</p>
					<h2 className="font-heading text-3xl md:text-4xl">{menu.menuTitle}</h2>
					<p className="font-body text-sm text-[#3d5d30] mt-4">{menu.choiceNote}</p>
					<div className="w-16 h-px bg-[#2D5016]/30 mx-auto mt-7" />

					<div className="space-y-10 mt-10">
						{menu.courses.map((course) => (
							<section key={course.title}>
								<h3 className="font-heading text-lg md:text-xl mb-4">{course.title}</h3>
								<ul className="space-y-2.5 font-body text-[#3d5d30]">
									{course.items.map((item) => <li key={item}>{item}</li>)}
								</ul>
							</section>
						))}
					</div>

					<div className="w-16 h-px bg-[#2D5016]/30 mx-auto mt-10 mb-6" />
					<div className="grid gap-8 sm:grid-cols-2">
						<div>
							<p className="font-body text-sm mb-3">{menu.menuOnly}</p>
							<p className="font-heading text-5xl">25€</p>
							<p className="font-mono-label text-xs uppercase tracking-[0.18em] mt-2">{menu.perPerson}</p>
						</div>
						<div>
							<p className="font-body text-sm mb-3">{menu.menuWithDrink}</p>
							<p className="font-heading text-5xl">35€</p>
							<p className="font-mono-label text-xs uppercase tracking-[0.18em] mt-2">{menu.perPerson}</p>
						</div>
					</div>
				</article>

				<div className="flex flex-wrap justify-center gap-4 mt-10">
					<Link to={menuUrl("carta", lang)} className="inline-flex items-center gap-3 border border-foreground/40 text-foreground px-8 py-4 text-xs tracking-[0.15em] uppercase font-body hover:bg-foreground hover:text-background transition-colors">
						{menu.backToMenu}
					</Link>
				</div>
			</main>
			<FooterSection />
		</div>
	);
};

export default MenuGrupos;
