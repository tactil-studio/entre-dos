import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import dayVideo from "@/assets/Entre-Dos-Day.mp4";
import nightVideo from "@/assets/Entre-Dos-Night.mp4";
import HeroSection from "@/components/HeroSection";
import { LangProvider } from "@/contexts/LangContext";
import { ModeProvider } from "@/contexts/ModeContext";

const renderHero = () =>
	render(
		<LangProvider>
			<ModeProvider>
				<HeroSection />
			</ModeProvider>
		</LangProvider>,
	);

afterEach(() => {
	cleanup();
	sessionStorage.clear();
	vi.restoreAllMocks();
});

describe("hero video", () => {
	it("loads only the active video and switches sources with the mode", () => {
		const { container } = renderHero();

		expect(container.querySelectorAll("video")).toHaveLength(1);
		expect(container.querySelector("video source")).toHaveAttribute("src", dayVideo);

		fireEvent.click(screen.getByRole("switch"));

		expect(container.querySelectorAll("video")).toHaveLength(1);
		expect(container.querySelector("video source")).toHaveAttribute("src", nightVideo);

		fireEvent.click(screen.getByRole("switch"));
		expect(container.querySelector("video source")).toHaveAttribute("src", dayVideo);
	});

	it("loads the saved mode and resumes its video when the tab becomes visible", () => {
		sessionStorage.setItem("entre2-mode", "night");
		const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
		const { container } = renderHero();

		expect(container.querySelector("video source")).toHaveAttribute("src", nightVideo);
		fireEvent(document, new Event("visibilitychange"));
		expect(play).toHaveBeenCalledTimes(1);
	});
});
