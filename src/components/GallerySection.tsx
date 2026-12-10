import cena from "@/assets/cena.jpg";
import cena2 from "@/assets/cena-2.jpg";
import beefTomatoBread from "@/assets/beef-tomato-bread.webp";
import cocktail from "@/assets/cocktail.webp";
import foodAvocado from "@/assets/food-avocado.webp";
import foodBrunch1 from "@/assets/food-brunch1.webp";
import foodBrunch2 from "@/assets/food-brunch2.webp";
import foodCappuccino from "@/assets/food-cappuccino.webp";
import foodMezze from "@/assets/food-mezze.webp";
import foodPancakes from "@/assets/food-pancakes.webp";
import foodPrawns from "@/assets/food-prawns.webp";
import goatCheeseSalad from "@/assets/goat-cheese-salad.webp";
import miniVeggieBurgers from "@/assets/mini-veggie-burgers.webp";
import foodScrambled from "@/assets/food-scrambled.webp";
import foodTacos from "@/assets/food-tacos.webp";

import mojitoFresa from "@/assets/mojito-fresa.jpg";
import monsteraBlue from "@/assets/monstera-blue.webp";
import nightFlowers2 from "@/assets/Night flowers 2.svg";
import nightAtmosphere from "@/assets/night-atmosphere.jpg";
import nightAtmosphere2 from "@/assets/night-atmosphere-2.jpg";
import nightAtmosphere3 from "@/assets/night-atmosphere-3.jpg";
import wine from "@/assets/wine.webp";
import GalleryFilm from "@/components/GalleryFilm";
import { useLang } from "@/contexts/LangContext";
import { useMode } from "@/contexts/ModeContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const dayImages = [
	{
		src: foodPrawns,
		alt: "Gambas al ajillo con pan catalán",
		className: "col-span-2 row-span-2",
	},
	{
		src: foodAvocado,
		alt: "Tostada de aguacate con ensalada y patatas",
		className: "",
	},
	{ src: beefTomatoBread, alt: "Ternera y pan con tomate", className: "" },
	{
		src: goatCheeseSalad,
		alt: "Ensalada de queso de cabra",
		className: "md:row-span-2",
	},
	{ src: foodPancakes, alt: "Pancakes con frutas y sirope", className: "" },
	{ src: foodTacos, alt: "Breakfast tacos", className: "" },
	{ src: foodScrambled, alt: "Revuelto con jamón y espárragos", className: "" },
	{ src: foodBrunch1, alt: "Brunch con tostada artesana", className: "" },
	{
		src: miniVeggieBurgers,
		alt: "Mini burgers veggie",
		className: "md:col-span-1 md:row-span-2",
	},
	{ src: foodCappuccino, alt: "Cappuccino artesano", className: "" },
	{ src: foodMezze, alt: "Mezze board con hummus y verduras", className: "" },
	{ src: foodBrunch2, alt: "Tostada con granada", className: "" },
];

const nightImages = [
	{ src: cocktail, alt: "Cóctel de autor", className: "col-span-2 row-span-2" },
	{ src: wine, alt: "Vinos de la casa", className: "" },
	{ src: mojitoFresa, alt: "Mojito de fresa", className: "" },
	{ src: cena, alt: "Cena de autor", className: "md:row-span-2" },
	{ src: nightAtmosphere, alt: "Ambiente nocturno", className: "" },
	{ src: cena2, alt: "Platos para compartir", className: "" },
	{ src: nightAtmosphere2, alt: "Noche en Entre Dos", className: "" },
	{
		src: nightAtmosphere3,
		alt: "Ambiente Entre Dos",
		className: "md:col-span-1 md:row-span-2",
	},
];

const GallerySection = () => {
	const { mode } = useMode();
	const { t } = useLang();
	const images = mode === "night" ? nightImages : dayImages;
	const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();
	const { ref: gridRef, isVisible: gridVisible } = useScrollReveal({
		rootMargin: "0px 0px -40px 0px",
	});

	return (
		<section
			id="gallery"
			className="py-16 md:py-16 bg-transparent relative z-[30]"
		>
			{mode === "night" ? (
				<img
					src={nightFlowers2}
					aria-hidden="true"
					alt=""
					loading="lazy"
					className="pointer-events-none select-none absolute -left-16 top-24 w-[18rem] md:w-[26rem] opacity-30 transition-opacity duration-700"
				/>
			) : (
				<img
					src={monsteraBlue}
					aria-hidden="true"
					alt=""
					loading="lazy"
					style={{ bottom: "-4rem" }}
					className="pointer-events-none select-none absolute -right-20 w-[22rem] md:w-[32rem] opacity-25 transition-opacity duration-700 rotate-6"
				/>
			)}
			<div className="mx-auto max-w-[92rem] px-6">
				<div
					ref={headerRef}
					className={`text-center mb-16 reveal ${headerVisible ? "visible" : ""}`}
				>
					<p className="text-xs font-mono-label mb-4 text-olive">
						{t.gallery.eyebrow}
					</p>
					<h2 className="text-4xl md:text-5xl lg:text-6xl font-heading text-foreground">
						{mode === "night" ? (
							<>
								{t.gallery.nightTitle}{" "}
								<span className="italic text-night-blue">
									{t.gallery.nightTitleItalic}
								</span>
							</>
						) : (
							<>
								{t.gallery.dayTitle}{" "}
								<span className="italic text-olive">
									{t.gallery.dayTitleItalic}
								</span>
							</>
						)}
					</h2>
				</div>

				<GalleryFilm />

				<div
					ref={gridRef}
					className="flex flex-wrap justify-center gap-6 md:gap-8"
				>
					{images.map((img, i) => {
						const captions =
							mode === "night"
								? t.gallery.nightCaptions
								: t.gallery.dayCaptions;
						const caption = captions[i] ?? img.alt;
						const rotations = [
							-3, 1.5, -1, 2.5, -2, 1, -1.5, 2, -0.5, 3, -2.5, 0.5,
						];
						const rot = rotations[i % rotations.length];
						return (
							<div
								key={`${mode}-${i}`}
								className={`reveal-scale reveal-delay-${Math.min((i % 4) + 1, 4)} ${gridVisible ? "visible" : ""} group`}
								style={{
									transform: `rotate(${rot}deg)`,
									transition: "transform 0.4s ease",
								}}
								onMouseEnter={(e) =>
									(e.currentTarget.style.transform = "rotate(0deg) scale(1.04)")
								}
								onMouseLeave={(e) =>
									(e.currentTarget.style.transform = `rotate(${rot}deg)`)
								}
							>
								{/* Polaroid frame */}
								<div
									className="p-2 pb-8 w-40 md:w-48"
									style={{
										backgroundColor: mode === "night" ? "#1a2a38" : "#ffffff",
										boxShadow:
											mode === "night"
												? "4px 6px 20px rgba(0,0,0,0.45)"
												: "4px 6px 20px rgba(0,0,0,0.18)",
									}}
								>
									<img
										src={img.src}
										alt={caption}
										loading="lazy"
										className="w-full aspect-square object-cover"
									/>
									<p
										className="mt-3 text-center text-lg font-serif-italic truncate px-1"
										style={{
											color: mode === "night" ? "#E8DCC8" : "#111827",
											fontWeight: 700,
											letterSpacing: "0.01em",
										}}
									>
										{caption}
									</p>
								</div>
							</div>
						);
					})}
				</div>

				<div
					className={`text-center mt-12 reveal reveal-delay-3 ${gridVisible ? "visible" : ""}`}
				>
					<a
						href="https://www.instagram.com/entredos.restaurante/"
						target="_blank"
						rel="noopener noreferrer"
						className="inline-block border border-foreground/20 text-foreground px-10 py-3 text-xs tracking-[0.25em] uppercase font-body hover:bg-foreground hover:text-background transition-all duration-500"
					>
						{t.gallery.cta}
					</a>
				</div>
			</div>
		</section>
	);
};

export default GallerySection;
