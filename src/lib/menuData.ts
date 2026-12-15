import beefTomatoBread from "@/assets/beef-tomato-bread.webp";
import miniVeggieBurgers from "@/assets/mini-veggie-burgers.webp";
import strawberryCheesecake from "@/assets/strawberry-cheesecake.webp";

export type LangCode = "es" | "en" | "ca" | "fr";

export interface MenuItem {
	name: string;
	subtitle?: string; // e.g. grape variety line on wine items
	desc?: string;
	price: string;
	image?: string;
}

export interface MenuSection {
	title: string;
	items: MenuItem[];
	pairWith?: MenuSection; // render this section side-by-side with another
	layout?: "default" | "extras-grid"; // extras-grid = two-column compact grid
	subtitle?: string; // small line below section title
	note?: string; // small footnote below items (e.g. "*alcohol-free options")
}

export interface MenuDiaData {
	title: string; // e.g. "MENÚ"
	courses: string[]; // e.g. ["Primer plato", "Plato principal", …]
	price: string; // e.g. "14,90€"
	days: string; // e.g. "Lunes a viernes"
	hours: string; // e.g. "De 12 a 16h"
}

export interface MenuTab {
	id: string;
	label: string;
	image?: string;
	sections?: MenuSection[]; // if present, render as text menu
	menuDia?: MenuDiaData; // if present, render as menu-del-día card
}

export interface LangConfig {
	code: LangCode;
	name: string;
	nativeName: string;
	eyebrow: string;
	title: string;
	titleItalic: string;
	tapHint: string;
	terraceNote: string;
	tabs: MenuTab[];
}

// ── Structured menu data ─────────────────────────────────────────────────────

// ── ES ───────────────────────────────────────────────────────────────────────
const esTablas: MenuSection = {
	title: "Tablas",
	items: [
		{ name: "Jamón ibérico", price: "€14,00" },
		{ name: "Tabla de quesos", price: "€14,00" },
		{ name: "Tabla de embutidos", price: "€14,00" },
		{
			name: "Tabla mezze con baba ganoush, hummus, tzatziki, pepino fresco, apio, zanahorias y pan de pita",
			price: "€15,00",
		},
		{ name: "Tabla mixta", price: "€17,50" },
	],
};

export const cartaEsSections: MenuSection[] = [
	{
		title: "Pan",
		items: [
			{ name: "Pan con tomate", price: "€2,75" },
			{
				name: "Montadito de jamón del país, rúcula, parmesano y aceite balsámico caramelizado",
				price: "€2,80",
			},
			{
				name: "Montadito de queso brie, mermelada de tomate y almendras laminadas",
				price: "€2,80",
			},
			{
				name: "Montadito de salmón ahumado con queso crema y tomate cherry",
				price: "€2,80",
			},
			{ name: "Hummus con tostaditas y finas hierbas", price: "€6,20" },
		],
	},
	{
		title: "Patatas",
		pairWith: esTablas,
		items: [
			{ name: "Patatas bravas de la casa", price: "€6,20" },
			{
				name: "Patatas wedges con mayonesa de curry y cebolla",
				price: "€6,50",
			},
			{
				name: "Boniatos fritos con mayonesa picante de pimiento chipotle",
				price: "€6,50",
			},
		],
	},
	{
		title: "Vegetales",
		items: [
			{ name: "Olivas", price: "€3,75" },
			{
				name: "Empanada de cebolla caramelizada, nueces, queso de cabra y mozzarella",
				price: "€3,90",
			},
			{
				name: "Empanada de espinacas, queso crema, mozzarella y piñones",
				price: "€3,90",
			},
			{ name: "Pimientos de Padrón", price: "€6,20" },
			{
				name: "Ensalada de queso de cabra (mezclum, tomate cherry, almendras, vinagreta de miel y lima)",
				price: "€7,90",
			},
			{
				name: "Ensalada del chef (mezclum, aguacate, tomate seco, nueces)",
				price: "€7,90",
			},
			{ name: "Wok de verduras", price: "€7,90" },
			{
				name: "Alcachofa confitada con salsa gremolata sobre puré de boniato",
				price: "€9,20",
			},
			{
				name: "Mini hamburguesas veganas con mayonesa de jalapeño y mermelada de tomate x2",
				price: "€11,50",
			},
		],
	},
	{
		title: "Carne",
		items: [
			{ name: "Albóndigas danesas con salsa de almendras", price: "€8,25" },
			{ name: "Brocheta de pollo con salsa de miel y curry", price: "€11,20" },
			{
				name: "Pollo marinado estilo marroquí con salsa tzatziki, menta, almendras tostadas y cilantro",
				price: "€11,20",
			},
			{ name: "Cazuela de ternera al ajillo", price: "€11,90" },
			{
				name: "Bikini de confit de pato, queso brie y cebolla caramelizada",
				price: "€11,90",
			},
		],
	},
	{
		title: "Mar",
		items: [
			{ name: "Chipirones", price: "€10,25" },
			{ name: "Salmón a la plancha con Bok Choi", price: "€11,25" },
			{
				name: "Gambas salteadas con ajo, perejil y vino blanco",
				price: "€11,25",
			},
			{ name: "Tataki de atún", price: "€11,90" },
			{ name: "Tartar de salmón con aguacate", price: "€11,90" },
		],
	},
	{
		title: "Dulces",
		items: [
			{ name: "Helados", price: "€5,50" },
			{ name: "Tarta de queso", price: "€6,50" },
			{ name: "Crumble de manzana y albaricoque", price: "€6,50" },
			{ name: "Brownie con nueces y helado", price: "€6,50" },
		],
	},
];

// ── CA ───────────────────────────────────────────────────────────────────────
const caTaules: MenuSection = {
	title: "Taules",
	items: [
		{ name: "Pernil ibèric", price: "€14,00" },
		{ name: "Taula de formatges", price: "€14,00" },
		{ name: "Taula d'embotits", price: "€14,00" },
		{
			name: "Taula mezze amb baba ganoush, tzatziki, hummus, comcombre, api, pastanagues i pa de pita",
			price: "€15,00",
		},
		{ name: "Taula mixta", price: "€17,50" },
	],
};

export const cartaCaSections: MenuSection[] = [
	{
		title: "Pà",
		items: [
			{ name: "Pà amb tomàquet", price: "€2,75" },
			{
				name: "Montadito de pernil del país, rúcula, parmesà i oli balsàmic caramel·litzat",
				price: "€2,80",
			},
			{
				name: "Montadito de formatge brie, mermelada de tomàquet i ametlles llaminades",
				price: "€2,80",
			},
			{
				name: "Montadito de salmó fumat amb formatge crema i tomàquet cherri",
				price: "€2,80",
			},
			{ name: "Hummus amb torradetes i fines herbes", price: "€6,20" },
		],
	},
	{
		title: "Patates",
		pairWith: caTaules,
		items: [
			{ name: "Patates braves de la casa", price: "€6,20" },
			{ name: "Patates wedges amb maionesa de curry i ceba", price: "€6,50" },
			{
				name: "Moniatos fregits amb maionesa de pebre chipotle picant",
				price: "€6,50",
			},
		],
	},
	{
		title: "Vegetals",
		items: [
			{ name: "Olives", price: "€3,75" },
			{
				name: "Empanada de ceba caramel·litzada, nous, formatge de cabra i mozzarella",
				price: "€3,90",
			},
			{
				name: "Empanada de espinacs, formatge crema, mozzarella i pinyons",
				price: "€3,90",
			},
			{ name: "Pebrots de padró", price: "€6,20" },
			{
				name: "Amanida de formatge de cabra (mesclum, tomàquet cherri, ametlles, mel i vinagreta de llima)",
				price: "€7,90",
			},
			{
				name: "Amanida del xef (mesclum, alvocat, tomàquet sec, nous)",
				price: "€7,90",
			},
			{ name: "Wok de verdures", price: "€7,90" },
			{
				name: "Carxofa confitada amb salsa gremolata i pure de moniatos",
				price: "€9,20",
			},
			{
				name: "Mini hamburgueses veganes amb maionesa de jalapeny i mermelada de tomàquet x2u",
				price: "€11,50",
			},
		],
	},
	{
		title: "Carn",
		items: [
			{ name: "Mandonguilles daneses amb salsa d'ametlles", price: "€8,25" },
			{
				name: "Broqueta de pollastre amb salsa de mel i curry",
				price: "€11,20",
			},
			{
				name: "Pollastre marinat estil asiàtic amb salsa tzatziki, menta, ametlles i coriandre",
				price: "€11,20",
			},
			{ name: "Cassola de vedella amb all", price: "€11,90" },
			{
				name: "Bikini de confit d'ànec, formatge brie i ceba caramel·litzada",
				price: "€11,90",
			},
		],
	},
	{
		title: "Mar",
		items: [
			{ name: "Xipirons", price: "€10,25" },
			{ name: "Salmó a la planxa amb Bok Choi", price: "€11,25" },
			{ name: "Gambes saltejades, all, julivert i vi blanc", price: "€11,25" },
			{ name: "Tataki de tonyina", price: "€11,90" },
			{ name: "Tartar de salmó i alvocat", price: "€11,90" },
		],
	},
	{
		title: "Dolços",
		items: [
			{ name: "Gelats variats", price: "€5,50" },
			{ name: "Pastís de formatge", price: "€6,50" },
			{ name: "Crumble de poma i albercoc", price: "€6,50" },
			{ name: "Brownie amb nous i gelat", price: "€6,50" },
		],
	},
];

// ── FR ───────────────────────────────────────────────────────────────────────
const frPlanches: MenuSection = {
	title: "Planches",
	items: [
		{ name: "Jambon Ibérique", price: "€14,00" },
		{ name: "Planche de fromages", price: "€14,00" },
		{ name: "Planche de charcuterie", price: "€14,00" },
		{
			name: "Mezze board avec baba ganoush, tzatziki, concombre cru, céleri, carottes et pain pita",
			price: "€15,00",
		},
		{ name: "Planche Mixte", price: "€17,50" },
	],
};

export const cartaFrSections: MenuSection[] = [
	{
		title: "Pain",
		items: [
			{ name: "Pain a la tomate", price: "€2,75" },
			{
				name: "Montadito de jambon de pays, roquette, parmesan et sirop balsamique",
				price: "€2,80",
			},
			{
				name: "Montadito de fromage brie, confiture de tomate et amandes",
				price: "€2,80",
			},
			{
				name: "Montadito de saumon fumé, fromage Filadelfia et tomate cerise",
				price: "€2,80",
			},
			{ name: "Houmous avec toasts et herbes", price: "€6,20" },
		],
	},
	{
		title: "Patates",
		pairWith: frPlanches,
		items: [
			{ name: "Patate bravas de la maison", price: "€6,20" },
			{ name: "Patate wedges et mayonnaise de curry", price: "€6,50" },
			{
				name: "Frites de patates douces avec une mayonnaisse épicé au piment chipotle",
				price: "€6,50",
			},
		],
	},
	{
		title: "Végétal",
		items: [
			{ name: "Olives", price: "€3,75" },
			{
				name: "Chausson fourré au fromage de chèvre, noix, mozzarella et oignon caramelisé",
				price: "€3,90",
			},
			{
				name: "Chausson aux epinards, fromage frais, mozzarella et pignons",
				price: "€3,90",
			},
			{ name: "Poivrons de Padrón", price: "€6,20" },
			{
				name: "Salade de chèvre (mezclum, tomate cerise, chèvre, amandes, miel et vinaigrette au citron vert)",
				price: "€7,90",
			},
			{
				name: "Salade du chef (mezclum, avocat, tomates séchées et noix)",
				price: "€7,90",
			},
			{ name: "Wok de légumes", price: "€7,90" },
			{
				name: "Artichaut à la sauce gremolata sur purée de patate douce",
				price: "€9,20",
			},
			{
				name: "Mini burgers végétaliens avec une mayonnaise au jalapeño et confiture de tomate x2u",
				price: "€11,50",
			},
		],
	},
	{
		title: "Viande",
		items: [
			{ name: "Boulettes Danoises et sa sauce d'amandes", price: "€8,25" },
			{ name: "Brochette de poulet, sauce curry et miel", price: "€11,20" },
			{
				name: "Poulet mariné à la morocaine avec une sauce tzatziki, menthe, amandes et coriandre",
				price: "€11,20",
			},
			{ name: "Cassolette de veau à l'ail", price: "€11,90" },
			{
				name: "Bikini traditionnel espagnol au confit de canard, au fromage brie et oignon caramelisé",
				price: "€11,90",
			},
		],
	},
	{
		title: "Mer",
		items: [
			{ name: "Chipirons grillés", price: "€10,25" },
			{ name: "Saumon grillé à la plancha et chou chinois", price: "€11,25" },
			{ name: "Gambas à la persillade", price: "€11,25" },
			{ name: "Tataki de thon", price: "€11,90" },
			{ name: "Tartare de saumon et avocat", price: "€11,90" },
		],
	},
	{
		title: "Dessert",
		items: [
			{ name: "Glaces variées", price: "€5,50" },
			{ name: "Tarte au fromage", price: "€6,50" },
			{ name: "Crumble de pomme et abricot", price: "€6,50" },
			{ name: "Brownie et glace vanille", price: "€6,50" },
		],
	},
];

// ── EN ───────────────────────────────────────────────────────────────────────
const enPlatters: MenuSection = {
	title: "Platters",
	items: [
		{ name: "Jamón ibérico", price: "€14,00" },
		{ name: "Cheese platter", price: "€14,00" },
		{ name: "Charcuterie platter", price: "€14,00" },
		{
			name: "Mezze board with baba ganoush, tzatziki, hummus, celery, carrots and pita bread",
			price: "€15,00",
		},
		{ name: "Mixed platter", price: "€17,50" },
	],
};

export const cartaEnSections: MenuSection[] = [
	{
		title: "Bread",
		items: [
			{ name: "Catalan style bread with tomato", price: "€2,75" },
			{
				name: "Montaditos with cured ham, rocket salad, parmesan and caramelized balsamic oil",
				price: "€2,80",
			},
			{
				name: "Montaditos with brie cheese, tomato marmalade and roasted almonds",
				price: "€2,80",
			},
			{
				name: "Montaditos with smoked salmon, cream cheese and cherry tomatoes",
				price: "€2,80",
			},
			{ name: "Hummus with herb encrusted toasted bread", price: "€6,20" },
		],
	},
	{
		title: "Potato",
		pairWith: enPlatters,
		items: [
			{ name: "Homemade patatas bravas", price: "€6,20" },
			{ name: "Potato wedges with curry and onion mayonnaise", price: "€6,50" },
			{
				name: "Sweet potato fries with a spicy, smoky chipotle mayonnaise",
				price: "€6,50",
			},
		],
	},
	{
		title: "Vegetable",
		items: [
			{ name: "Olives", price: "€3,75" },
			{
				name: "Empanada filled with caramelized onion, walnuts, goat cheese and mozzarella",
				price: "€3,90",
			},
			{
				name: "Empanada filled with spinach, cream cheese, mozzarella and pine nuts",
				price: "€3,90",
			},
			{ name: "Padrón peppers", price: "€6,20" },
			{
				name: "Goat cheese salad (mezclum, cherry tomatoes, goat cheese, almonds, honey and lime vinaigrette)",
				price: "€7,90",
			},
			{
				name: "Chef's salad (mezclum, avocado, sun dried tomatoes and nuts)",
				price: "€7,90",
			},
			{ name: "Asian stir-fried vegetables", price: "€7,90" },
			{
				name: "Slow cooked artichokes on a sweet potato purée and gremolata dressing",
				price: "€9,20",
			},
			{
				name: "Mini vegan hamburgers filled with jalapeño mayonnaise and tomato marmalade x2u",
				price: "€11,50",
			},
		],
	},
	{
		title: "Meat",
		items: [
			{ name: "Danish style meatballs with almond sauce", price: "€8,25" },
			{ name: "Honey and curry chicken skewers", price: "€11,20" },
			{
				name: "Moroccan style marinated chicken with tzatziki, mint, coriander and almonds",
				price: "€11,20",
			},
			{ name: "Beef casserole with garlic butter", price: "€11,90" },
			{
				name: "Traditional Spanish 'Bikini' with pulled duck, brie cheese and caramelized onion",
				price: "€11,90",
			},
		],
	},
	{
		title: "From the sea",
		items: [
			{ name: "Fried baby squid", price: "€10,25" },
			{ name: "Grilled salmon with Bok Choi", price: "€11,25" },
			{
				name: "Garlic prawns with parsley and white wine sauce",
				price: "€11,25",
			},
			{ name: "Tuna tataki", price: "€11,90" },
			{ name: "Salmon tartar with avocado", price: "€11,90" },
		],
	},
	{
		title: "Sweets",
		items: [
			{ name: "Selection of homemade ice cream", price: "€5,50" },
			{ name: "Cheesecake", price: "€6,50" },
			{ name: "Apple and apricot crumble", price: "€6,50" },
			{ name: "Brownie with walnuts and ice cream", price: "€6,50" },
		],
	},
];

const cartaDishImages = [
	[
		"/menus/dishes/pan-tomate.webp",
		"/menus/dishes/montaditos.webp",
		"/menus/dishes/montaditos.webp",
		"/menus/dishes/montaditos-2.webp",
		"/menus/dishes/hummus.webp",
	],
	["/menus/dishes/bravas.webp", undefined, "/menus/dishes/boniato-frito.webp"],
	[
		undefined,
		"/menus/dishes/empanadas.webp",
		"/menus/dishes/empanadas.webp",
		"/menus/dishes/pimientos-padron.webp",
		"/menus/dishes/ensalada-cabra.webp",
		"/menus/dishes/ensalada-chef.webp",
		"/menus/dishes/wok-verduras.webp",
		"/menus/dishes/alcachofa.webp",
		miniVeggieBurgers,
	],
	[
		"/menus/dishes/albondigas.webp",
		"/menus/dishes/brochetas.webp",
		"/menus/dishes/pollo-marinado.webp",
		beefTomatoBread,
		"/menus/dishes/bikini.webp",
	],
	[
		"/menus/dishes/chipirones.webp",
		"/menus/dishes/salmon-plancha.webp",
		"/menus/dishes/gambas.webp",
		undefined,
		undefined,
	],
	[undefined, strawberryCheesecake],
];

const cartaPairDishImages = [
	undefined,
	[
		"/menus/dishes/tabla-jamon-2.webp",
		undefined,
		undefined,
		"/menus/dishes/tabla-mezze.webp",
		"/menus/dishes/tabla-mixta.webp",
	],
];

const withCartaDishImages = (sections: MenuSection[]): MenuSection[] =>
	sections.map((section, sectionIndex) => ({
		...section,
		items: section.items.map((item, itemIndex) => ({
			...item,
			image: cartaDishImages[sectionIndex]?.[itemIndex],
		})),
		pairWith: section.pairWith && {
			...section.pairWith,
			items: section.pairWith.items.map((item, itemIndex) => ({
				...item,
				image: cartaPairDishImages[sectionIndex]?.[itemIndex],
			})),
		},
	}));

// ── BRUNCH ────────────────────────────────────────────────────────────────────

const brunchExtrasEs: MenuSection = {
	title: "Extras",
	layout: "extras-grid",
	items: [
		{ name: "Huevo ecológico pochado", price: "2,50€" },
		{ name: "Pan de pita", price: "2,50€" },
		{ name: "Salmón ahumado", price: "2,50€" },
		{ name: "Bacon", price: "2,50€" },
		{ name: "Jamón del país", price: "2,50€" },
		{ name: "Baba Ganoush", price: "2,50€" },
		{ name: "Hummus", price: "2,50€" },
		{ name: "Salsa tzatziki", price: "2,50€" },
	],
};

export const brunchEsSections: MenuSection[] = [
	{
		title: "Brunch",
		subtitle: "Sábados y domingos 11–16h",
		items: [
			{
				name: "Eggs Benedict",
				desc: "Huevos benedictinos sobre muffin inglés con bacon y salsa holandesa",
				price: "11,90€",
			},
			{
				name: "Eggs Florentine",
				desc: "Huevos benedictinos sobre muffin inglés con espinacas y salsa holandesa. Añadir salmón ahumado: 2,80€",
				price: "11,90€",
			},
			{
				name: "Huevos revueltos",
				desc: "Tres huevos ecológicos revueltos con jamón serrano, espárragos y tostada blanca con semillas",
				price: "11,50€",
			},
			{
				name: "Shakshuka",
				desc: "Shakshuka al horno con huevos ecológicos, tomates, garbanzos, pimientos, cebolla, queso feta y cilantro",
				price: "11,50€",
			},
			{
				name: "Baba Ganoush en tostada",
				desc: "Baba Ganoush tradicional con berenjena asada, granada, yogur, menta y tahini sobre tostada blanca con semillas",
				price: "10,90€",
			},
			{
				name: "Aguacate en tostada",
				desc: "Tostada blanca con semillas, aguacate laminado, tomates cherry y aceite de oliva virgen extra. Añadir jamón serrano: 1,50€",
				price: "10,90€",
			},
			{
				name: "Breakfast tacos",
				desc: "Huevos revueltos con aguacate, cebolla encurtida, tomate, lima y crema agria de jalapeño",
				price: "11,50€",
			},
			{
				name: "Tortitas",
				desc: "Con frutas frescas y sirope de arce",
				price: "10,50€",
			},
		],
	},
	brunchExtrasEs,
];

const brunchExtrasEn: MenuSection = {
	title: "Extras",
	layout: "extras-grid",
	items: [
		{ name: "Organic poached egg", price: "2,50€" },
		{ name: "Pita bread", price: "2,50€" },
		{ name: "Smoked salmon", price: "2,50€" },
		{ name: "Bacon", price: "2,50€" },
		{ name: "Spanish ham", price: "2,50€" },
		{ name: "Baba Ganoush", price: "2,50€" },
		{ name: "Hummus", price: "2,50€" },
		{ name: "Tzatziki sauce", price: "2,50€" },
	],
};

export const brunchEnSections: MenuSection[] = [
	{
		title: "Brunch",
		subtitle: "Saturday and Sunday 11–16h",
		items: [
			{
				name: "Eggs Benedict",
				desc: "Eggs benedict on English muffins with bacon and hollandaise sauce",
				price: "11,90€",
			},
			{
				name: "Eggs Florentine",
				desc: "Eggs benedict on English muffins with spinach and hollandaise sauce. Add smoked salmon: 2,80€",
				price: "11,90€",
			},
			{
				name: "Scrambled Eggs",
				desc: "Three organic scrambled eggs with Spanish ham, asparagus and seeded white toast",
				price: "11,50€",
			},
			{
				name: "Shakshuka",
				desc: "Ovenbaked Shakshuka packed with organic eggs, tomatoes, chickpeas, peppers, onion, feta cheese and coriander",
				price: "11,50€",
			},
			{
				name: "Baba Ganoush on toast",
				desc: "Traditional Baba Ganoush with roasted eggplant, pomegranate, yoghurt, mint, tahini on seeded white toast",
				price: "10,90€",
			},
			{
				name: "Avocado on toast",
				desc: "Seeded white toast with sliced avocado, cherry tomatoes and organic olive oil. Add Spanish ham: 1,50€",
				price: "10,90€",
			},
			{
				name: "Breakfast tacos",
				desc: "Scrambled eggs with avocado, pickled onion, tomato, lime and jalapeño sour cream",
				price: "11,50€",
			},
			{
				name: "Pancakes",
				desc: "With fresh fruits and maple syrup",
				price: "10,50€",
			},
		],
	},
	brunchExtrasEn,
];

const brunchExtrasCa: MenuSection = {
	title: "Extres",
	layout: "extras-grid",
	items: [
		{ name: "Ou ecològic escalfat", price: "2,50€" },
		{ name: "Pa de pita", price: "2,50€" },
		{ name: "Salmó fumat", price: "2,50€" },
		{ name: "Bacon", price: "2,50€" },
		{ name: "Pernil del país", price: "2,50€" },
		{ name: "Baba Ganoush", price: "2,50€" },
		{ name: "Hummus", price: "2,50€" },
		{ name: "Salsa tzatziki", price: "2,50€" },
	],
};

export const brunchCaSections: MenuSection[] = [
	{
		title: "Brunch",
		subtitle: "Dissabtes i diumenges 11–16h",
		items: [
			{
				name: "Eggs Benedict",
				desc: "Ous benedictins sobre muffin anglès amb bacon i salsa holandesa",
				price: "11,90€",
			},
			{
				name: "Eggs Florentine",
				desc: "Ous benedictins sobre muffin anglès amb espinacs i salsa holandesa. Afegir salmó fumat: 2,80€",
				price: "11,90€",
			},
			{
				name: "Ous remenats",
				desc: "Tres ous ecològics remenats amb pernil serrano, espàrrecs i torrada blanca amb llavors",
				price: "11,50€",
			},
			{
				name: "Shakshuka",
				desc: "Shakshuka al forn amb ous ecològics, tomàquets, cigrons, pebrots, ceba, formatge feta i coriandre",
				price: "11,50€",
			},
			{
				name: "Baba Ganoush en torrada",
				desc: "Baba Ganoush tradicional amb albergínia rostida, magrana, iogurt, menta i tahini sobre torrada blanca amb llavors",
				price: "10,90€",
			},
			{
				name: "Alvocat en torrada",
				desc: "Torrada blanca amb llavors, alvocat laminat, tomàquets cherry i oli d'oliva verge extra. Afegir pernil serrano: 1,50€",
				price: "10,90€",
			},
			{
				name: "Breakfast tacos",
				desc: "Ous remenats amb alvocat, ceba encurtida, tomàquet, llima i crema agra de jalapeño",
				price: "11,50€",
			},
			{
				name: "Creps",
				desc: "Amb fruites fresques i xarop d'auró",
				price: "10,50€",
			},
		],
	},
	brunchExtrasCa,
];

const brunchExtrasFr: MenuSection = {
	title: "Suppléments",
	layout: "extras-grid",
	items: [
		{ name: "Œuf poché biologique", price: "2,50€" },
		{ name: "Pain pita", price: "2,50€" },
		{ name: "Saumon fumé", price: "2,50€" },
		{ name: "Bacon", price: "2,50€" },
		{ name: "Jambon du pays", price: "2,50€" },
		{ name: "Baba Ganoush", price: "2,50€" },
		{ name: "Houmous", price: "2,50€" },
		{ name: "Sauce tzatziki", price: "2,50€" },
	],
};

export const brunchFrSections: MenuSection[] = [
	{
		title: "Brunch",
		subtitle: "Samedi et dimanche 11–16h",
		items: [
			{
				name: "Eggs Benedict",
				desc: "Œufs bénédictine sur muffins anglais avec bacon et sauce hollandaise",
				price: "11,90€",
			},
			{
				name: "Eggs Florentine",
				desc: "Œufs bénédictine sur muffins anglais avec épinards et sauce hollandaise. Ajouter saumon fumé: 2,80€",
				price: "11,90€",
			},
			{
				name: "Œufs brouillés",
				desc: "Trois œufs biologiques brouillés avec jambon serrano, asperges et toast blanc aux graines",
				price: "11,50€",
			},
			{
				name: "Shakshuka",
				desc: "Shakshuka au four avec œufs biologiques, tomates, pois chiches, poivrons, oignon, fromage feta et coriandre",
				price: "11,50€",
			},
			{
				name: "Baba Ganoush sur toast",
				desc: "Baba Ganoush traditionnel avec aubergine rôtie, grenade, yaourt, menthe et tahini sur toast blanc aux graines",
				price: "10,90€",
			},
			{
				name: "Avocat sur toast",
				desc: "Toast blanc aux graines avec avocat tranché, tomates cerises et huile d'olive vierge extra. Ajouter jambon serrano: 1,50€",
				price: "10,90€",
			},
			{
				name: "Breakfast tacos",
				desc: "Œufs brouillés avec avocat, oignon mariné, tomate, citron vert et crème fraîche au jalapeño",
				price: "11,50€",
			},
			{
				name: "Pancakes",
				desc: "Avec fruits frais et sirop d'érable",
				price: "10,50€",
			},
		],
	},
	brunchExtrasFr,
];

// ── MENÚ DEL DÍA ─────────────────────────────────────────────────────────────
export const menuDiaEs: MenuDiaData = {
	title: "MENÚ",
	courses: ["Primer plato", "Plato principal", "Postre ó café", "Bebida y pan"],
	price: "14,90€",
	days: "Lunes a viernes",
	hours: "De 12 a 16h",
};

export const menuDiaEn: MenuDiaData = {
	title: "MENU",
	courses: [
		"First course",
		"Main course",
		"Dessert or coffee",
		"Drink and bread",
	],
	price: "14,90€",
	days: "Monday to Friday",
	hours: "12 to 16h",
};

export const menuDiaCa: MenuDiaData = {
	title: "MENÚ",
	courses: ["Primer plat", "Plat principal", "Postres o cafè", "Beguda i pa"],
	price: "14,90€",
	days: "Dilluns a divendres",
	hours: "De 12 a 16h",
};

export const menuDiaFr: MenuDiaData = {
	title: "MENU",
	courses: [
		"Première entrée",
		"Plat principal",
		"Dessert ou café",
		"Boisson et pain",
	],
	price: "14,90€",
	days: "Lundi au vendredi",
	hours: "De 12 à 16h",
};

// ── VINOS ─────────────────────────────────────────────────────────────────────

const legacyVinosEsSections: MenuSection[] = [
	{
		title: "Vino blanco",
		items: [
			{
				name: "CASTELL DE FADES D.O. Conca de Barberà",
				subtitle: "Viognier · Ecológico",
				desc: "Fruta blanca y sutiles notas de fruta tropical (piña fresca)",
				price: "copa 3,80€ / 21,00€",
			},
			{
				name: "VIÑA SANZO D.O. Rueda",
				subtitle: "Verdejo · Ecológico",
				desc: "Seco, aromático, persistente",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "CLOS DE COSTA D.O. Catalunya",
				subtitle: "Chardonnay",
				desc: "Afrutado con notas de pera, piña y cítricos",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vino tinto",
		items: [
			{
				name: "CLOS DE DÍA D.O. Terra Alta",
				subtitle: "Garnacha roja",
				desc: "Fácil de beber, afrutado, tanino sutil",
				price: "copa 3,80€ / 21,00€",
			},
			{
				name: "VEGA CASCAJO Crianza D.O. Rioja",
				subtitle: "Tempranillo",
				desc: "Agradable Rioja con notas de fruta roja madura y regaliz",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "SANZO T-3 D.O. Terra Alta",
				subtitle: "Tempranillo",
				desc: "Color rojo intenso. Fruta madura con toques de vainilla",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vino rosado",
		items: [
			{
				name: "DOMINIO DEL DUEÑO V. Benavente",
				subtitle: "Tempranillo",
				desc: "Alegres notas de fruta roja",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Cava",
		items: [
			{
				name: "CAVA MO Brut Nature",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Burbuja equilibrada, aromas afrutados",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "CAVA Dignitat Brut Rosé",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Cava muy agradable con notas finas y sedosas de fruta roja fresca",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
];

const legacyVinosEnSections: MenuSection[] = [
	{
		title: "White wine",
		items: [
			{
				name: "CASTELL DE FADES D.O. Conca de Barberà",
				subtitle: "Viognier · Ecologic",
				desc: "White fruit and subtle notes of tropical fruit (fresh pineapple)",
				price: "glass 3,80€ / 21,00€",
			},
			{
				name: "VIÑA SANZO D.O. Rueda",
				subtitle: "Verdejo · Ecologic",
				desc: "Dry, aromatic, persistent",
				price: "glass 4,10€ / 25,00€",
			},
			{
				name: "CLOS DE COSTA D.O. Catalunya",
				subtitle: "Chardonnay",
				desc: "Fruity with notes of pear, pineapple, and citrus",
				price: "glass 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Red wine",
		items: [
			{
				name: "CLOS DE DÍA D.O. Terra Alta",
				subtitle: "Garnacha roja",
				desc: "Easy to drink, fruity, subtle tannin",
				price: "glass 3,80€ / 21,00€",
			},
			{
				name: "VEGA CASCAJO Crianza D.O. Rioja",
				subtitle: "Tempranillo",
				desc: "Pleasant Rioja with notes of ripe red fruit and licorice",
				price: "glass 4,10€ / 25,00€",
			},
			{
				name: "SANZO T-3 D.O. Terra Alta",
				subtitle: "Tempranillo",
				desc: "Intense red color. Ripe fruit with hints of vanilla",
				price: "glass 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Rosé wine",
		items: [
			{
				name: "DOMINIO DEL DUEÑO V. Benavente",
				subtitle: "Tempranillo",
				desc: "Cheerful notes of red fruit",
				price: "glass 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Cava",
		items: [
			{
				name: "CAVA MO Brut Nature",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Balanced bubble, fruity aromas",
				price: "glass 4,10€ / 25,00€",
			},
			{
				name: "CAVA Dignitat Brut Rosé",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Very pleasant cava with fine and silky notes of fresh red fruit",
				price: "glass 4,10€ / 25,00€",
			},
		],
	},
];

const legacyVinosCaSections: MenuSection[] = [
	{
		title: "Vi blanc",
		items: [
			{
				name: "CASTELL DE FADES D.O. Conca de Barberà",
				subtitle: "Viognier · Ecològic",
				desc: "Fruita blanca i subtils notes de fruita tropical (pinya fresca)",
				price: "copa 3,80€ / 21,00€",
			},
			{
				name: "VIÑA SANZO D.O. Rueda",
				subtitle: "Verdejo · Ecològic",
				desc: "Sec, aromàtic, persistent",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "CLOS DE COSTA D.O. Catalunya",
				subtitle: "Chardonnay",
				desc: "Afruitat amb notes de pera, pinya i cítrics",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vi negre",
		items: [
			{
				name: "CLOS DE DÍA D.O. Terra Alta",
				subtitle: "Garnatxa roja",
				desc: "Fàcil de beure, afruitat, taní subtil",
				price: "copa 3,80€ / 21,00€",
			},
			{
				name: "VEGA CASCAJO Crianza D.O. Rioja",
				subtitle: "Tempranillo",
				desc: "Agradable Rioja amb notes de fruita vermella madura i regalèssia",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "SANZO T-3 D.O. Terra Alta",
				subtitle: "Tempranillo",
				desc: "Color vermell intens. Fruita madura amb tocs de vainilla",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vi rosat",
		items: [
			{
				name: "DOMINIO DEL DUEÑO V. Benavente",
				subtitle: "Tempranillo",
				desc: "Alegres notes de fruita vermella",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Cava",
		items: [
			{
				name: "CAVA MO Brut Nature",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Bombolla equilibrada, aromes afruitats",
				price: "copa 4,10€ / 25,00€",
			},
			{
				name: "CAVA Dignitat Brut Rosé",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Cava molt agradable amb notes fines i sedoses de fruita vermella fresca",
				price: "copa 4,10€ / 25,00€",
			},
		],
	},
];

const legacyVinosFrSections: MenuSection[] = [
	{
		title: "Vin blanc",
		items: [
			{
				name: "CASTELL DE FADES D.O. Conca de Barberà",
				subtitle: "Viognier · Biologique",
				desc: "Fruits blancs et subtiles notes de fruits tropicaux (ananas frais)",
				price: "verre 3,80€ / 21,00€",
			},
			{
				name: "VIÑA SANZO D.O. Rueda",
				subtitle: "Verdejo · Biologique",
				desc: "Sec, aromatique, persistant",
				price: "verre 4,10€ / 25,00€",
			},
			{
				name: "CLOS DE COSTA D.O. Catalunya",
				subtitle: "Chardonnay",
				desc: "Fruité avec des notes de poire, d'ananas et d'agrumes",
				price: "verre 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vin rouge",
		items: [
			{
				name: "CLOS DE DÍA D.O. Terra Alta",
				subtitle: "Garnacha roja",
				desc: "Facile à boire, fruité, tanin subtil",
				price: "verre 3,80€ / 21,00€",
			},
			{
				name: "VEGA CASCAJO Crianza D.O. Rioja",
				subtitle: "Tempranillo",
				desc: "Agréable Rioja avec des notes de fruits rouges mûrs et de réglisse",
				price: "verre 4,10€ / 25,00€",
			},
			{
				name: "SANZO T-3 D.O. Terra Alta",
				subtitle: "Tempranillo",
				desc: "Couleur rouge intense. Fruits mûrs avec des touches de vanille",
				price: "verre 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Vin rosé",
		items: [
			{
				name: "DOMINIO DEL DUEÑO V. Benavente",
				subtitle: "Tempranillo",
				desc: "Joyeuses notes de fruits rouges",
				price: "verre 4,10€ / 25,00€",
			},
		],
	},
	{
		title: "Cava",
		items: [
			{
				name: "CAVA MO Brut Nature",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Bulle équilibrée, arômes fruités",
				price: "verre 4,10€ / 25,00€",
			},
			{
				name: "CAVA Dignitat Brut Rosé",
				subtitle: "Xarel·lo, Macabeo, Parellada",
				desc: "Cava très agréable avec des notes fines et soyeuses de fruits rouges frais",
				price: "verre 4,10€ / 25,00€",
			},
		],
	},
];

type WineSectionKey = "white" | "red" | "rose" | "cava" | "natural";
type LocalizedWineItem = Omit<MenuItem, "desc"> & {
	descriptions: Record<LangCode, string>;
};

const wineCatalog: Array<{
	key: WineSectionKey;
	items: LocalizedWineItem[];
}> = [
	{
		key: "white",
		items: [
			{
				name: "CASTELL DE FADES ORGÁNIC",
				subtitle: "Conca de Barberà · Viognier",
				descriptions: {
					es: "Un blanco cítrico y cremoso, con un carácter fresco y una elaboración ecológica.",
					en: "A citrusy, creamy white with a fresh character and organic production.",
					ca: "Un blanc cítric i cremós, amb un caràcter fresc i una elaboració ecològica.",
					fr: "Un blanc citronné et crémeux, au caractère frais et issu d'une élaboration biologique.",
				},
				price: "3,80€ / 21,00€",
			},
			{
				name: "A VEIRA DO MAR",
				subtitle: "Rías Baixas · Albariño",
				descriptions: {
					es: "Aromas de fruta y melocotón, con una textura sedosa y un final fresco.",
					en: "Fruit and peach aromas, with a silky texture and a fresh finish.",
					ca: "Aromes de fruita i préssec, amb una textura sedosa i un final fresc.",
					fr: "Arômes de fruits et de pêche, avec une texture soyeuse et une finale fraîche.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "FINCA FEROES",
				subtitle: "Verdejo",
				descriptions: {
					es: "Notas tropicales y una frescura marcada, con un final largo y agradable.",
					en: "Tropical notes and pronounced freshness, with a long, pleasant finish.",
					ca: "Notes tropicals i una frescor marcada, amb un final llarg i agradable.",
					fr: "Notes tropicales et fraîcheur marquée, avec une finale longue et agréable.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "SEÑORÍO DE RUBIOS",
				subtitle: "Godello",
				descriptions: {
					es: "Aromas de fruta blanca y flores, acompañados de un toque cítrico y refrescante.",
					en: "White fruit and floral aromas, with a refreshing citrus touch.",
					ca: "Aromes de fruita blanca i flors, acompanyats d'un toc cítric i refrescant.",
					fr: "Arômes de fruits blancs et de fleurs, accompagnés d'une touche d'agrumes rafraîchissante.",
				},
				price: "27,00€",
			},
			{
				name: "TUETS TOT BLANC (NATURAL)",
				subtitle: "Chenin · Garnatxa blanca",
				descriptions: {
					es: "Un vino seco y aromático, fresco en boca y con un carácter natural muy marcado.",
					en: "A dry, aromatic wine that is fresh on the palate, with a distinctive natural character.",
					ca: "Un vi sec i aromàtic, fresc en boca i amb un caràcter natural molt marcat.",
					fr: "Un vin sec et aromatique, frais en bouche et au caractère naturel très affirmé.",
				},
				price: "27,00€",
			},
		],
	},
	{
		key: "red",
		items: [
			{
				name: "CASTELL DE FADES ORGÁNIC",
				subtitle: "Conca de Barberà · Cabernet · Syrah",
				descriptions: {
					es: "Afrutado y fresco, con un buen equilibrio entre fruta y estructura.",
					en: "Fruity and fresh, with a good balance between fruit and structure.",
					ca: "Afruitat i fresc, amb un bon equilibri entre fruita i estructura.",
					fr: "Fruité et frais, avec un bon équilibre entre le fruit et la structure.",
				},
				price: "3,80€ / 21,00€",
			},
			{
				name: "FINCA FEROES CRIANZA",
				subtitle: "Rioja · Tempranillo · Garnatxa",
				descriptions: {
					es: "Fruta roja madura y un paso por boca redondo y persistente.",
					en: "Ripe red fruit and a rounded, lingering palate.",
					ca: "Fruita vermella madura i un pas per boca rodó i persistent.",
					fr: "Fruits rouges mûrs et une bouche ronde et persistante.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "CLOS DE NIT JOVE",
				subtitle: "Montsants · Garnatxa · Carinyena",
				descriptions: {
					es: "Fruta roja fresca, con un carácter elegante y una textura sedosa.",
					en: "Fresh red fruit, with an elegant character and a silky texture.",
					ca: "Fruita vermella fresca, amb un caràcter elegant i una textura sedosa.",
					fr: "Fruits rouges frais, avec un caractère élégant et une texture soyeuse.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "OTERO CRIANZA SELECCIÓN",
				subtitle: "Valles de Benavente · Mencía",
				descriptions: {
					es: "Frutos rojos y notas especiadas, con un carácter intenso y equilibrado.",
					en: "Red berries and spicy notes, with an intense, balanced character.",
					ca: "Fruits vermells i notes especiades, amb un caràcter intens i equilibrat.",
					fr: "Fruits rouges et notes épicées, au caractère intense et équilibré.",
				},
				price: "27,00€",
			},
			{
				name: "RUMORE (NATURAL)",
				subtitle: "Garnatxa negra · Sumoll",
				descriptions: {
					es: "Vibrante y fresco, con notas de fruta roja y un final ligeramente meloso.",
					en: "Vibrant and fresh, with red-fruit notes and a gently honeyed finish.",
					ca: "Vibrant i fresc, amb notes de fruita vermella i un final lleugerament melós.",
					fr: "Vibrant et frais, avec des notes de fruits rouges et une finale légèrement miellée.",
				},
				price: "27,00€",
			},
		],
	},
	{
		key: "rose",
		items: [
			{
				name: "CASTELL DE FADES ORGÁNIC",
				subtitle: "Rías Baixas · Albariño",
				descriptions: {
					es: "Afrutado y elegante, con una expresión fresca y equilibrada.",
					en: "Fruity and elegant, with a fresh, balanced expression.",
					ca: "Afruitat i elegant, amb una expressió fresca i equilibrada.",
					fr: "Fruité et élégant, avec une expression fraîche et équilibrée.",
				},
				price: "3,80€ / 21,00€",
			},
			{
				name: "CUCCURUCUCU (NATURAL)",
				subtitle: "Cabernet Sauvignon · Syrah · Macabeu",
				descriptions: {
					es: "Fruta roja madura, notas de barrica y un toque dulce.",
					en: "Ripe red fruit, barrel notes, and a touch of sweetness.",
					ca: "Fruita vermella madura, notes de bóta i un toc dolç.",
					fr: "Fruits rouges mûrs, notes de fût et une touche de douceur.",
				},
				price: "27,00€",
			},
		],
	},
	{
		key: "cava",
		items: [
			{
				name: "DIGNITAT BRUT",
				subtitle: "Xarel·lo · Macabeo · Parellada",
				descriptions: {
					es: "Ligero y fresco, con un carácter sutil y delicado.",
					en: "Light and fresh, with a subtle, delicate character.",
					ca: "Lleuger i fresc, amb un caràcter subtil i delicat.",
					fr: "Léger et frais, au caractère subtil et délicat.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "DIGNITAT ROSÉ",
				subtitle: "Trepat · Garnatxa · Monastrell",
				descriptions: {
					es: "Fruta roja fresca y delicada, con un carácter elegante.",
					en: "Fresh, delicate red fruit with an elegant character.",
					ca: "Fruita vermella fresca i delicada, amb un caràcter elegant.",
					fr: "Fruits rouges frais et délicats, avec un caractère élégant.",
				},
				price: "4,10€ / 25,00€",
			},
			{
				name: "FANATIC BRUT IMPERIAL RESERVA ORGÁNIC",
				subtitle: "Chardonnay · Parellada",
				descriptions: {
					es: "Maduro y elegante, con burbuja fina y una textura delicada.",
					en: "Mature and elegant, with fine bubbles and a delicate texture.",
					ca: "Madur i elegant, amb bombolla fina i una textura delicada.",
					fr: "Mûr et élégant, avec une bulle fine et une texture délicate.",
				},
				price: "27,00€",
			},
		],
	},
	{
		key: "natural",
		items: [
			{
				name: "FLOR DE CORALÍ 2024",
				subtitle: "Pansa blanca 75% · Merlot 25%",
				descriptions: {
					es: "Fresco y frutal, con una expresión vibrante y ligera.",
					en: "Fresh and fruity, with a vibrant, light expression.",
					ca: "Fresc i afruitat, amb una expressió vibrant i lleugera.",
					fr: "Frais et fruité, avec une expression vibrante et légère.",
				},
				price: "27,00€",
			},
			{
				name: "FLOR DE SANT JOAN 2024",
				subtitle: "Pansa blanca 100%",
				descriptions: {
					es: "Cítrico y floral, con una textura cremosa y fresca.",
					en: "Citrusy and floral, with a creamy, fresh texture.",
					ca: "Cítric i floral, amb una textura cremosa i fresca.",
					fr: "Citronné et floral, avec une texture crémeuse et fraîche.",
				},
				price: "27,00€",
			},
			{
				name: "ORANGE FINCA PARERA (NATURAL)",
				subtitle: "Xarel·lo · Malvasía de Sitges",
				descriptions: {
					es: "Brisado y jugoso, con notas de fruta exótica y un carácter fresco.",
					en: "Skin-contact and juicy, with exotic fruit notes and a fresh character.",
					ca: "Brisat i sucós, amb notes de fruita exòtica i un caràcter fresc.",
					fr: "Macéré et juteux, avec des notes de fruits exotiques et un caractère frais.",
				},
				price: "27,00€",
			},
			{
				name: "ORBIS ORANGE (NATURAL)",
				subtitle: "Xarel·lo vermell · Xarel·lo · Macabeu",
				descriptions: {
					es: "Elaborado en ánfora, con notas de piel de naranja y frutos secos.",
					en: "Made in amphora, with notes of orange peel and dried fruit.",
					ca: "Elaborat en àmfora, amb notes de pell de taronja i fruits secs.",
					fr: "Élevé en amphore, avec des notes de peau d'orange et de fruits secs.",
				},
				price: "27,00€",
			},
		],
	},
];

const createWineSections = (
	titles: Record<WineSectionKey, string>,
	glassLabel: string,
	lang: LangCode,
): MenuSection[] =>
	wineCatalog.map(({ key, items }) => ({
		title: titles[key],
		items: items.map((item) => ({
			...item,
			desc: item.descriptions[lang],
			price: item.price.includes("/")
				? `${glassLabel} ${item.price}`
				: item.price,
		})),
	}));

export const vinosEsSections = createWineSections(
	{
		white: "Vinos blancos",
		red: "Vinos tintos",
		rose: "Vinos rosados",
		cava: "Cavas",
		natural: "Vinos ancestrales / Vinos naturales",
	},
	"copa",
	"es",
);

export const vinosEnSections = createWineSections(
	{
		white: "White wines",
		red: "Red wines",
		rose: "Rosé wines",
		cava: "Cava",
		natural: "Ancestral wines / Natural wines",
	},
	"glass",
	"en",
);

export const vinosCaSections = createWineSections(
	{
		white: "Vins blancs",
		red: "Vins negres",
		rose: "Vins rosats",
		cava: "Caves",
		natural: "Vins ancestrals / Vins naturals",
	},
	"copa",
	"ca",
);

export const vinosFrSections = createWineSections(
	{
		white: "Vins blancs",
		red: "Vins rouges",
		rose: "Vins rosés",
		cava: "Cavas",
		natural: "Vins ancestraux / Vins naturels",
	},
	"verre",
	"fr",
);

// ── COCKTAILS ─────────────────────────────────────────────────────────────────

export const cocktailsEsSections: MenuSection[] = [
	{
		title: "Cocktails",
		items: [
			{
				name: "Margarita maracuyá",
				desc: "Tequila, triple sec, lima, leche de coco, maracuyá",
				price: "6,80€",
			},
			{
				name: "Blood Margarita",
				desc: "Tequila, naranja sanguina, lima",
				price: "6,80€",
			},
			{
				name: "Café Martini",
				desc: "Vodka, azúcar, licor de café, café",
				price: "6,80€",
			},
			{
				name: "Paloma",
				desc: "Tequila, pomelo, lima, soda",
				price: "6,80€",
			},
			{
				name: "Mojito",
				desc: "Ron, lima, menta, azúcar moreno, soda",
				price: "6,80€",
			},
			{
				name: "Mojito con fresa",
				desc: "Ron, lima, fresa, azúcar moreno, soda",
				price: "6,80€",
			},
			{
				name: "Piña Colada",
				desc: "Ron blanco, zumo de piña, sirope de coco, nata",
				price: "6,80€",
			},
			{
				name: "Blackberry Moscow Mule",
				desc: "Vodka, lima, arándanos, azúcar moreno, Ginger Ale",
				price: "6,80€",
			},
			{ name: "Caipirinha", desc: "Cachaça, azúcar, lima", price: "6,80€" },
			{
				name: "Aperol Spritz",
				desc: "Aperol, cava, soda, naranja",
				price: "6,80€",
			},
			{
				name: "Michelada",
				desc: "Cerveza, lima, tomate, especias, salsa picante",
				price: "6,80€",
			},
			{
				name: "Sangría casera",
				desc: "De vino tinto, blanco o cava",
				price: "4,80€ / 19,00€",
			},
		],
	},
];

export const cocktailsEnSections: MenuSection[] = [
	{
		title: "Cocktails",
		items: [
			{
				name: "Passion fruit Margarita",
				desc: "Tequila, triple sec, lime, coconut milk, passion fruit",
				price: "6,80€",
			},
			{
				name: "Blood Margarita",
				desc: "Tequila, blood orange, lime",
				price: "6,80€",
			},
			{
				name: "Café Martini",
				desc: "Vodka, sugar, coffee liqueur, coffee",
				price: "6,80€",
			},
			{
				name: "Paloma",
				desc: "Tequila, grapefruit, lime, soda",
				price: "6,80€",
			},
			{
				name: "Mojito",
				desc: "Rum, lime, mint, brown sugar, soda",
				price: "6,80€",
			},
			{
				name: "Strawberry Mojito",
				desc: "Rum, lime, strawberry, brown sugar, soda",
				price: "6,80€",
			},
			{
				name: "Piña Colada",
				desc: "White rum, pineapple juice, coconut syrup, cream",
				price: "6,80€",
			},
			{
				name: "Blackberry Moscow Mule",
				desc: "Vodka, lime, blackberries, brown sugar, Ginger Ale",
				price: "6,80€",
			},
			{ name: "Caipirinha", desc: "Cachaça, sugar, lime", price: "6,80€" },
			{
				name: "Aperol Spritz",
				desc: "Aperol, cava, soda, orange",
				price: "6,80€",
			},
			{
				name: "Michelada",
				desc: "Beer, lime, tomato, spices, hot sauce",
				price: "6,80€",
			},
			{
				name: "Homemade Sangría",
				desc: "Red, white or cava",
				price: "4,80€ / 19,00€",
			},
		],
	},
];

export const cocktailsCaSections: MenuSection[] = [
	{
		title: "Còctels",
		items: [
			{
				name: "Margarita maracuyà",
				desc: "Tequila, triple sec, llima, llet de coco, maracuyà",
				price: "6,80€",
			},
			{
				name: "Blood Margarita",
				desc: "Tequila, taronja sanguina, llima",
				price: "6,80€",
			},
			{
				name: "Café Martini",
				desc: "Vodka, sucre, licor de cafè, cafè",
				price: "6,80€",
			},
			{
				name: "Paloma",
				desc: "Tequila, aranja, llima, soda",
				price: "6,80€",
			},
			{
				name: "Mojito",
				desc: "Ron, llima, menta, sucre morè, soda",
				price: "6,80€",
			},
			{
				name: "Mojito amb maduixa",
				desc: "Ron, llima, maduixa, sucre morè, soda",
				price: "6,80€",
			},
			{
				name: "Piña Colada",
				desc: "Ron blanc, suc de pinya, xarop de coco, nata",
				price: "6,80€",
			},
			{
				name: "Blackberry Moscow Mule",
				desc: "Vodka, llima, nabius, sucre morè, Ginger Ale",
				price: "6,80€",
			},
			{ name: "Caipirinha", desc: "Cachaça, sucre, llima", price: "6,80€" },
			{
				name: "Aperol Spritz",
				desc: "Aperol, cava, soda, taronja",
				price: "6,80€",
			},
			{
				name: "Michelada",
				desc: "Cervesa, llima, tomàquet, espècies, salsa picant",
				price: "6,80€",
			},
			{
				name: "Sangria casolana",
				desc: "De vi negre, blanc o cava",
				price: "4,80€ / 19,00€",
			},
		],
	},
];

export const cocktailsFrSections: MenuSection[] = [
	{
		title: "Cocktails",
		items: [
			{
				name: "Margarita fruit de la passion",
				desc: "Tequila, triple sec, citron vert, lait de coco, fruit de la passion",
				price: "6,80€",
			},
			{
				name: "Blood Margarita",
				desc: "Tequila, orange sanguine, citron vert",
				price: "6,80€",
			},
			{
				name: "Café Martini",
				desc: "Vodka, sucre, liqueur de café, café",
				price: "6,80€",
			},
			{
				name: "Paloma",
				desc: "Tequila, pamplemousse, citron vert, soda",
				price: "6,80€",
			},
			{
				name: "Mojito",
				desc: "Rhum, citron vert, menthe, sucre roux, soda",
				price: "6,80€",
			},
			{
				name: "Mojito à la fraise",
				desc: "Rhum, citron vert, fraise, sucre roux, soda",
				price: "6,80€",
			},
			{
				name: "Piña Colada",
				desc: "Rhum blanc, jus d'ananas, sirop de coco, crème",
				price: "6,80€",
			},
			{
				name: "Blackberry Moscow Mule",
				desc: "Vodka, citron vert, mûres, sucre roux, Ginger Ale",
				price: "6,80€",
			},
			{
				name: "Caipirinha",
				desc: "Cachaça, sucre, citron vert",
				price: "6,80€",
			},
			{
				name: "Aperol Spritz",
				desc: "Aperol, cava, soda, orange",
				price: "6,80€",
			},
			{
				name: "Michelada",
				desc: "Bière, citron vert, tomate, épices, sauce piquante",
				price: "6,80€",
			},
			{
				name: "Sangría maison",
				desc: "Vin rouge, blanc ou cava",
				price: "4,80€ / 19,00€",
			},
		],
	},
];

// ── SIN ALCOHOL ──────────────────────────────────────────────────────────────

type AlcoholFreeSectionKey = "mocktails" | "bottles" | "beers" | "juices";
type LocalizedText = Record<LangCode, string>;
type LocalizedAlcoholFreeItem = {
	name: LocalizedText;
	desc?: LocalizedText;
	price: string;
};

const alcoholFreeCatalog: Array<{
	key: AlcoholFreeSectionKey;
	items: LocalizedAlcoholFreeItem[];
}> = [
	{
		key: "mocktails",
		items: [
			{
				name: {
					es: "Michelada",
					en: "Michelada",
					ca: "Michelada",
					fr: "Michelada",
				},
				desc: {
					es: "Cerveza sin alcohol, lima, tomate, especias, salsa picante",
					en: "Alcohol-free beer, lime, tomato, spices, hot sauce",
					ca: "Cervesa sense alcohol, llima, tomàquet, espècies, salsa picant",
					fr: "Bière sans alcool, citron vert, tomate, épices, sauce piquante",
				},
				price: "6,00€",
			},
			{
				name: { es: "Mojito", en: "Mojito", ca: "Mojito", fr: "Mojito" },
				desc: {
					es: "Lima, menta, azúcar moreno, Ginger Ale",
					en: "Lime, mint, brown sugar, Ginger Ale",
					ca: "Llima, menta, sucre morè, Ginger Ale",
					fr: "Citron vert, menthe, sucre roux, Ginger Ale",
				},
				price: "6,00€",
			},
			{
				name: {
					es: "Mojito con fresa",
					en: "Strawberry Mojito",
					ca: "Mojito amb maduixa",
					fr: "Mojito à la fraise",
				},
				desc: {
					es: "Lima, fresa, azúcar moreno, Fanta limón",
					en: "Lime, strawberry, brown sugar, lemon soda",
					ca: "Llima, maduixa, sucre morè, Fanta llimona",
					fr: "Citron vert, fraise, sucre roux, soda au citron",
				},
				price: "6,00€",
			},
			{
				name: {
					es: "Piña Colada",
					en: "Piña Colada",
					ca: "Piña Colada",
					fr: "Piña Colada",
				},
				desc: {
					es: "Zumo de piña, sirope de coco, nata",
					en: "Pineapple juice, coconut syrup, cream",
					ca: "Suc de pinya, xarop de coco, nata",
					fr: "Jus d'ananas, sirop de coco, crème",
				},
				price: "6,00€",
			},
			{
				name: {
					es: "Blackberry Moscow Mule",
					en: "Blackberry Moscow Mule",
					ca: "Blackberry Moscow Mule",
					fr: "Blackberry Moscow Mule",
				},
				desc: {
					es: "Lima, arándanos, azúcar moreno, Ginger Ale",
					en: "Lime, blackberries, brown sugar, Ginger Ale",
					ca: "Llima, nabius, sucre morè, Ginger Ale",
					fr: "Citron vert, mûres, sucre roux, Ginger Ale",
				},
				price: "6,00€",
			},
			{
				name: {
					es: "Martini Tonic",
					en: "Martini Tonic",
					ca: "Martini Tonic",
					fr: "Martini Tonic",
				},
				desc: {
					es: "Martini blanco 0,0, agua tónica",
					en: "Martini Bianco 0.0, tonic water",
					ca: "Martini blanc 0,0, aigua tònica",
					fr: "Martini blanc 0,0, eau tonique",
				},
				price: "6,00€",
			},
		],
	},
	{
		key: "bottles",
		items: [
			{
				name: {
					es: "La Mundial Rosalita",
					en: "La Mundial Rosalita",
					ca: "La Mundial Rosalita",
					fr: "La Mundial Rosalita",
				},
				price: "19,00€",
			},
			{
				name: {
					es: "La Mundial Clarita",
					en: "La Mundial Clarita",
					ca: "La Mundial Clarita",
					fr: "La Mundial Clarita",
				},
				price: "19,00€",
			},
			{
				name: {
					es: "Botella de vino tinto/blanco sin alcohol",
					en: "Alcohol-free red/white wine bottle",
					ca: "Ampolla de vi negre/blanc sense alcohol",
					fr: "Bouteille de vin rouge/blanc sans alcool",
				},
				price: "19,00€",
			},
		],
	},
	{
		key: "beers",
		items: [
			{
				name: {
					es: "Cerveza tostada 0,0 / Clara 0,0",
					en: "Dark beer 0.0 / Shandy 0.0",
					ca: "Cervesa torrada 0,0 / Clara 0,0",
					fr: "Bière ambrée 0,0 / Panaché 0,0",
				},
				price: "3,00€",
			},
			{
				name: {
					es: "Erdinger Alkoholfrei",
					en: "Erdinger Alkoholfrei",
					ca: "Erdinger Alkoholfrei",
					fr: "Erdinger Alkoholfrei",
				},
				price: "4,00€",
			},
		],
	},
	{
		key: "juices",
		items: [
			{
				name: {
					es: "Zumo de naranja",
					en: "Orange juice",
					ca: "Suc de taronja",
					fr: "Jus d'orange",
				},
				price: "4,00€",
			},
			{
				name: { es: "Detox", en: "Detox", ca: "Detox", fr: "Détox" },
				desc: {
					es: "Zumo de manzana verde, pepino, jengibre y miel",
					en: "Green apple, cucumber, ginger and honey juice",
					ca: "Suc de poma verda, cogombre, gingebre i mel",
					fr: "Jus de pomme verte, concombre, gingembre et miel",
				},
				price: "6,00€",
			},
			{
				name: {
					es: "Antioxidante",
					en: "Antioxidant",
					ca: "Antioxidant",
					fr: "Antioxydant",
				},
				desc: {
					es: "Zumo natural de zanahoria, naranja y manzana roja",
					en: "Natural carrot, orange and red apple juice",
					ca: "Suc natural de pastanaga, taronja i poma vermella",
					fr: "Jus naturel de carotte, orange et pomme rouge",
				},
				price: "6,00€",
			},
		],
	},
];

const createAlcoholFreeSections = (
	titles: Record<AlcoholFreeSectionKey, string>,
	lang: LangCode,
): MenuSection[] =>
	alcoholFreeCatalog.map(({ key, items }) => ({
		title: titles[key],
		items: items.map((item) => ({
			name: item.name[lang],
			desc: item.desc?.[lang],
			price: item.price,
		})),
	}));

export const bebidasEsSections = createAlcoholFreeSections(
	{
		mocktails: "Mocktails",
		bottles: "Botellas espumante/vino sin alcohol",
		beers: "Cervezas",
		juices: "Zumos",
	},
	"es",
);
export const bebidasEnSections = createAlcoholFreeSections(
	{
		mocktails: "Mocktails",
		bottles: "Alcohol-free sparkling wine/wine bottles",
		beers: "Beers",
		juices: "Juices",
	},
	"en",
);
export const bebidasCaSections = createAlcoholFreeSections(
	{
		mocktails: "Mocktails",
		bottles: "Ampolles d'escumós/vi sense alcohol",
		beers: "Cerveses",
		juices: "Sucs",
	},
	"ca",
);
export const bebidasFrSections = createAlcoholFreeSections(
	{
		mocktails: "Mocktails",
		bottles: "Bouteilles de mousseux/vin sans alcool",
		beers: "Bières",
		juices: "Jus",
	},
	"fr",
);

export const languages: Record<LangCode, LangConfig> = {
	es: {
		code: "es",
		name: "Español",
		nativeName: "Español",
		eyebrow: "Nuestra propuesta",
		title: "La",
		titleItalic: "carta",
		tapHint: "Toca para ampliar",
		terraceNote: "*suplemento 10% en terraza",
		tabs: [
			{
				id: "carta",
				label: "Carta",
				sections: withCartaDishImages(cartaEsSections),
			},
			{ id: "brunch", label: "Brunch", sections: brunchEsSections },
			{ id: "menu-dia", label: "Menú del día", menuDia: menuDiaEs },
			{ id: "vinos", label: "Vinos", sections: vinosEsSections },
			{ id: "cocktails", label: "Cocktails", sections: cocktailsEsSections },
			{ id: "bebidas", label: "Sin alcohol", sections: bebidasEsSections },
		],
	},
	en: {
		code: "en",
		name: "English",
		nativeName: "English",
		eyebrow: "Our menu",
		title: "The",
		titleItalic: "menu",
		tapHint: "Tap to enlarge",
		terraceNote: "*allergy chart available · *extra charge 10% on terrace",
		tabs: [
			{
				id: "carta",
				label: "Menu",
				sections: withCartaDishImages(cartaEnSections),
			},
			{ id: "brunch", label: "Brunch", sections: brunchEnSections },
			{ id: "menu-dia", label: "Menu of the day", menuDia: menuDiaEn },
			{ id: "vinos", label: "Wine", sections: vinosEnSections },
			{ id: "cocktails", label: "Cocktails", sections: cocktailsEnSections },
			{ id: "bebidas", label: "Alcohol-free", sections: bebidasEnSections },
		],
	},
	ca: {
		code: "ca",
		name: "Català",
		nativeName: "Català",
		eyebrow: "La nostra proposta",
		title: "La",
		titleItalic: "carta",
		tapHint: "Toca per ampliar",
		terraceNote: "*suplement 10% a la terrassa",
		tabs: [
			{
				id: "carta",
				label: "Carta",
				sections: withCartaDishImages(cartaCaSections),
			},
			{ id: "brunch", label: "Brunch", sections: brunchCaSections },
			{ id: "menu-dia", label: "Menú del dia", menuDia: menuDiaCa },
			{ id: "vinos", label: "Vins", sections: vinosCaSections },
			{ id: "cocktails", label: "Còctels", sections: cocktailsCaSections },
			{ id: "bebidas", label: "Sense alcohol", sections: bebidasCaSections },
		],
	},
	fr: {
		code: "fr",
		name: "Français",
		nativeName: "Français",
		eyebrow: "Notre proposition",
		title: "La",
		titleItalic: "carte",
		tapHint: "Touchez pour agrandir",
		terraceNote: "*supplément 10% en terrasse",
		tabs: [
			{
				id: "carta",
				label: "Carte",
				sections: withCartaDishImages(cartaFrSections),
			},
			{ id: "brunch", label: "Brunch", sections: brunchFrSections },
			{ id: "menu-dia", label: "Menu du jour", menuDia: menuDiaFr },
			{ id: "vinos", label: "Vins", sections: vinosFrSections },
			{ id: "cocktails", label: "Cocktails", sections: cocktailsFrSections },
			{ id: "bebidas", label: "Sans alcool", sections: bebidasFrSections },
		],
	},
};

export const langOrder: LangCode[] = ["es", "en", "ca", "fr"];

export const resolveLang = (raw?: string | null): LangCode => {
	if (raw && (langOrder as string[]).includes(raw)) return raw as LangCode;
	return "es";
};
