import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import beefTomatoBread from "@/assets/beef-tomato-bread.webp";
import miniVeggieBurgers from "@/assets/mini-veggie-burgers.webp";
import strawberryCheesecake from "@/assets/strawberry-cheesecake.webp";
import MenuRenderer from "@/components/MenuRenderer";
import { langOrder, languages } from "@/lib/menuData";

afterEach(cleanup);

describe.each(langOrder)("%s menu", (lang) => {
	it("opens the mini burger photo from the dish name", () => {
		const sections = languages[lang].tabs.find((tab) => tab.id === "carta")?.sections;
		if (!sections) throw new Error(`Missing carta for ${lang}`);
		const burger = sections[2].items[8];

		render(<MenuRenderer sections={sections} terraceNote="" />);
		fireEvent.click(screen.getByRole("button", { name: `View photo of ${burger.name}` }));
		expect(within(screen.getByRole("dialog")).getByRole("img", { name: burger.name })).toHaveAttribute("src", miniVeggieBurgers);
	});

	it("opens the beef casserole photo from the dish name", () => {
		const sections = languages[lang].tabs.find((tab) => tab.id === "carta")?.sections;
		if (!sections) throw new Error(`Missing carta for ${lang}`);
		const casserole = sections[3].items[3];

		render(<MenuRenderer sections={sections} terraceNote="" />);
		fireEvent.click(screen.getByRole("button", { name: `View photo of ${casserole.name}` }));
		expect(within(screen.getByRole("dialog")).getByRole("img", { name: casserole.name })).toHaveAttribute("src", beefTomatoBread);
	});

	it("opens the cheesecake photo from the dish name", () => {
		const sections = languages[lang].tabs.find((tab) => tab.id === "carta")?.sections;
		if (!sections) throw new Error(`Missing carta for ${lang}`);
		const cheesecake = sections[5].items[1];

		render(<MenuRenderer sections={sections} terraceNote="" />);
		fireEvent.click(screen.getByRole("button", { name: `View photo of ${cheesecake.name}` }));
		expect(within(screen.getByRole("dialog")).getByRole("img", { name: cheesecake.name })).toHaveAttribute("src", strawberryCheesecake);
	});
});
