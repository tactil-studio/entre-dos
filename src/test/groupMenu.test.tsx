import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
import { LangProvider } from "@/contexts/LangContext";
import { ModeProvider } from "@/contexts/ModeContext";
import MenuGrupos from "@/pages/MenuGrupos";

afterEach(() => {
	cleanup();
	localStorage.clear();
	sessionStorage.clear();
	document.documentElement.classList.remove("dark");
});

describe("group menu", () => {
	it.each([
		["es", "Menú para grupos", "Para empezar", "Canelones de setas con salsa de foie", "Menú con refresco, vino o cerveza", "Elige un entrante, un plato principal y un postre."],
		["en", "Group menu", "To start", "Mushroom cannelloni with foie gras sauce", "Menu with a soft drink, wine or beer", "Choose one starter, one main course and one dessert."],
		["ca", "Menú per a grups", "Per començar", "Canelons de bolets amb salsa de foie", "Menú amb refresc, vi o cervesa", "Tria un entrant, un plat principal i unes postres."],
		["fr", "Menu de groupe", "Pour commencer", "Cannellonis aux champignons et sauce au foie gras", "Menu avec soda, vin ou bière", "Choisissez une entrée, un plat principal et un dessert."],
	])("shows the group menu in %s and keeps the selected language in links", (lang, title, heading, dish, drink, choice) => {
		render(
			<LangProvider>
				<ModeProvider>
					<MemoryRouter initialEntries={[`/menu-grupos/${lang}`]}>
						<Routes><Route path="/menu-grupos/:lang" element={<MenuGrupos />} /></Routes>
					</MemoryRouter>
				</ModeProvider>
			</LangProvider>,
		);
		const main = within(screen.getByRole("main"));
		expect(main.getByRole("heading", { name: title, level: 1 })).toBeInTheDocument();
		expect(main.getByRole("heading", { name: heading })).toBeInTheDocument();
		expect(main.getByText(dish)).toBeInTheDocument();
		expect(main.getByText("25€")).toBeInTheDocument();
		expect(main.queryByText("35€")).not.toBeInTheDocument();
		expect(main.queryByText(drink)).not.toBeInTheDocument();
		expect(main.getByText(choice)).toBeInTheDocument();
		expect(main.queryByRole("link", { name: /consultar para grupos/i })).not.toBeInTheDocument();
		expect(within(main.getByRole("navigation")).getAllByRole("link")[0]).toHaveAttribute(
			"href", lang === "es" ? "/carta" : `/carta/${lang}`,
		);
	});

	it("opens the mobile menu's two carta options", () => {
		render(
			<LangProvider>
				<ModeProvider>
					<MemoryRouter initialEntries={["/menu-grupos/es"]}>
						<Routes><Route path="/menu-grupos/:lang" element={<MenuGrupos />} /></Routes>
					</MemoryRouter>
				</ModeProvider>
			</LangProvider>,
		);
		fireEvent.click(screen.getByRole("button", { name: "Toggle menu" }));
		const mobileMenu = screen.getAllByRole("button", { name: "Carta" }).at(-1);
		expect(mobileMenu).toBeDefined();
		fireEvent.click(mobileMenu!);
		expect(mobileMenu).toHaveAttribute("aria-expanded", "true");
		expect(screen.getAllByRole("link", { name: "Menú de grupos" }).some((link) => link.getAttribute("href") === "/menu-grupos")).toBe(true);
	});
});
