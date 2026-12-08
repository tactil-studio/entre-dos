import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import film from "@/assets/entre-dos-atmosphere.mp4";
import GalleryFilm from "@/components/GalleryFilm";
import { LangProvider } from "@/contexts/LangContext";

afterEach(() => {
	cleanup();
	localStorage.clear();
	vi.restoreAllMocks();
});

describe("gallery film", () => {
	it("loads and plays the video only when requested", () => {
		const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
		render(<LangProvider><GalleryFilm /></LangProvider>);
		const video = screen.getByLabelText("Vídeo de la vida en Entre Dos");

		expect(video).not.toHaveAttribute("src");
		fireEvent.click(screen.getByRole("button", { name: "Ver el vídeo · Con sonido" }));
		expect(video).toHaveAttribute("src", film);
		expect(play).toHaveBeenCalledTimes(1);
		expect(video).toHaveAttribute("controls");
		fireEvent.ended(video);
		expect(screen.getByRole("button", { name: "Ver el vídeo · Con sonido" })).toBeInTheDocument();
	});

	it("shows an error and lets the visitor retry when playback fails", async () => {
		const play = vi.spyOn(HTMLMediaElement.prototype, "play")
			.mockRejectedValueOnce(new Error("Playback failed"))
			.mockResolvedValueOnce();
		render(<LangProvider><GalleryFilm /></LangProvider>);

		fireEvent.click(screen.getByRole("button", { name: "Ver el vídeo · Con sonido" }));
		expect(await screen.findByRole("alert")).toHaveTextContent("No se ha podido reproducir");
		fireEvent.click(screen.getByRole("button", { name: "Ver el vídeo · Con sonido" }));
		expect(screen.queryByRole("alert")).not.toBeInTheDocument();
		expect(play).toHaveBeenCalledTimes(2);
	});
});
