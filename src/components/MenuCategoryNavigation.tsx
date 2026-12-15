import { Link } from "react-router-dom";
import { menuNavigation, menuUrl } from "@/lib/groupMenu";
import type { LangCode } from "@/lib/menuData";

const MenuCategoryNavigation = ({ lang, active }: { lang: LangCode; active: "carta" | "menu-grupos" }) => (
	<nav aria-label={menuNavigation[lang].title} className="flex flex-wrap justify-center gap-2 mt-8">
		{(["carta", "menu-grupos"] as const).map((page) => (
			<Link
				key={page}
				to={menuUrl(page, lang)}
				aria-current={active === page ? "page" : undefined}
				className={`px-4 py-2 text-xs font-mono-label rounded-lg transition-colors ${active === page ? "bg-foreground text-background" : "bg-white/35 text-foreground/70 hover:bg-white/60 hover:text-foreground"}`}
			>
				{page === "carta" ? menuNavigation[lang].carta : menuNavigation[lang].groups}
			</Link>
		))}
	</nav>
);

export default MenuCategoryNavigation;
