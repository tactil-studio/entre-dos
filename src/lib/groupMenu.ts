import type { LangCode } from "@/lib/menuData";
import { translations } from "@/lib/translations";

export const menuNavigation: Record<LangCode, { title: string; carta: string; groups: string }> = {
	es: { title: "Carta", carta: "Carta", groups: "Menú de grupos" },
	en: { title: "Menu", carta: "Menu", groups: "Group menu" },
	ca: { title: "Carta", carta: "Carta", groups: "Menú de grups" },
	fr: { title: "Carte", carta: "Carte", groups: "Menu de groupe" },
};

export const menuUrl = (page: "carta" | "menu-grupos", lang: LangCode) =>
	`/${page}${lang === "es" ? "" : `/${lang}`}`;

export const groupMenus = {
	es: translations.es.groupMenu,
	en: translations.en.groupMenu,
	ca: {
		eyebrow: "Entre Dos · Barcelona",
		title: "Sopars de",
		titleItalic: "grup",
		menuTitle: "Menú per a grups",
		choiceNote: "Tria un entrant, un plat principal i unes postres.",
		courses: [
			{ title: "Per començar", items: ["Canelons de bolets amb salsa de foie", "Amanida de formatge de cabra, magrana i fruita seca", "Tataki de tonyina amb wasabi"] },
			{ title: "Plat principal", items: ["Filet de vedella amb salsa de xampinyons", "Bacallà a la planxa amb salsa de taronja", "Risotto de bolets"] },
			{ title: "Postres a escollir", items: ["Brownie de xocolata", "Pastís de formatge", "Varietat de gelats"] },
		],
		perPerson: "per persona",
		menuOnly: "Menú",
		menuWithDrink: "Menú amb refresc, vi o cervesa",
		backToMenu: "Veure la carta",
	},
	fr: {
		eyebrow: "Entre Dos · Barcelone",
		title: "Dîners de",
		titleItalic: "groupe",
		menuTitle: "Menu de groupe",
		choiceNote: "Choisissez une entrée, un plat principal et un dessert.",
		courses: [
			{ title: "Pour commencer", items: ["Cannellonis aux champignons et sauce au foie gras", "Salade de chèvre, grenade et fruits secs", "Tataki de thon au wasabi"] },
			{ title: "Plat principal", items: ["Filet de bœuf, sauce aux champignons", "Cabillaud grillé, sauce à l'orange", "Risotto aux champignons"] },
			{ title: "Dessert au choix", items: ["Brownie au chocolat", "Gâteau au fromage", "Assortiment de glaces"] },
		],
		perPerson: "par personne",
		menuOnly: "Menu",
		menuWithDrink: "Menu avec soda, vin ou bière",
		backToMenu: "Voir la carte",
	},
} satisfies Record<LangCode, {
	eyebrow: string;
	title: string;
	titleItalic: string;
	menuTitle: string;
	choiceNote: string;
	courses: readonly { title: string; items: readonly string[] }[];
	perPerson: string;
	menuOnly: string;
	menuWithDrink: string;
	backToMenu: string;
}>;
