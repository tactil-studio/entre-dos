import { ArrowDownRight, Play, Volume2 } from "lucide-react";
import { useRef, useState } from "react";
import cocktail from "@/assets/cocktail.webp";
import poster from "@/assets/entre-dos-atmosphere-poster.webp";
import film from "@/assets/entre-dos-atmosphere.mp4";
import brunch from "@/assets/food-brunch2.webp";
import { useLang } from "@/contexts/LangContext";

const GalleryFilm = () => {
	const { t } = useLang();
	const text = t.gallery.film;
	const videoRef = useRef<HTMLVideoElement>(null);
	const [started, setStarted] = useState(false);
	const [error, setError] = useState(false);

	const startVideo = () => {
		const video = videoRef.current;
		if (!video) return;
		setError(false);
		video.src = film;
		setStarted(true);
		video.play().catch(() => {
			setStarted(false);
			setError(true);
		});
	};

	return (
		<section
			aria-labelledby="gallery-film-title"
			className="relative mb-20 mt-2 border-y border-foreground/20 py-12 md:mb-28 md:py-20"
		>
			<div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-2 md:gap-10 lg:gap-20">
				<div className="relative max-w-lg md:pl-6">
					<p className="mb-6 flex items-center gap-3 font-mono-label text-[10px] text-olive md:mb-8">
						<span className="h-px w-8 bg-current" aria-hidden="true" />
						{text.eyebrow}
					</p>
					<h3 id="gallery-film-title" className="font-heading text-5xl leading-[1.02] text-foreground sm:text-6xl lg:text-7xl">
						{text.title}
						<br />
						<span className="font-serif-italic text-night-blue">{text.titleItalic}</span>
					</h3>
					<p className="mt-6 max-w-sm text-base leading-relaxed text-foreground/70 md:mt-8">
						{text.body}
					</p>
					<div className="mt-8 flex flex-wrap items-center gap-3 font-mono-label text-[10px] text-foreground/70 md:mt-12">
						<span className="rounded-full border border-foreground/25 px-4 py-2">Barcelona · El Raval</span>
						<span className="rounded-full border border-foreground/25 px-4 py-2">{text.dayNight}</span>
						<ArrowDownRight className="ml-1 hidden size-5 sm:block" aria-hidden="true" />
					</div>
				</div>

				<div className="relative mx-auto w-full max-w-[29rem] py-5">
					<div aria-hidden="true" className="pointer-events-none absolute left-1 top-10 w-[40%] -rotate-12 bg-white p-2 pb-7 shadow-xl dark:bg-[#1a2a38]">
						<img src={brunch} alt="" loading="lazy" className="aspect-square w-full object-cover" />
					</div>
					<div aria-hidden="true" className="pointer-events-none absolute bottom-12 right-1 w-[40%] rotate-12 bg-white p-2 pb-7 shadow-xl dark:bg-[#1a2a38]">
						<img src={cocktail} alt="" loading="lazy" className="aspect-square w-full object-cover" />
					</div>
					<div className="relative z-10 mx-auto w-[calc(100%-5rem)] max-w-[17rem] bg-[#f7f3e8] p-2 pb-4 shadow-[0_18px_50px_rgba(0,0,0,0.25)] dark:bg-[#1a2a38]">
						<div className="relative aspect-[9/16] overflow-hidden bg-black">
						<video
							ref={videoRef}
							controls
							playsInline
							preload="none"
							aria-label={text.label}
							onError={() => { setStarted(false); setError(true); }}
							onEnded={() => setStarted(false)}
							className="absolute inset-0 h-full w-full object-contain"
						/>
						{!started && (
							<button
								type="button"
								onClick={startVideo}
								aria-label={`${text.play} · ${text.sound}`}
								className="group absolute inset-0 flex w-full flex-col items-center justify-center overflow-hidden text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-white"
							>
								<img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
								<span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20 transition-colors group-hover:bg-black/15" />
								<span className="relative grid size-16 place-items-center rounded-full border border-white/80 bg-white/15 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none">
									<Play className="ml-1 size-6 fill-current" aria-hidden="true" />
								</span>
								<span className="relative mt-4 font-mono-label text-[10px] tracking-[0.2em]">{text.play}</span>
								<span className="relative mt-3 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 font-body text-xs">
									<Volume2 className="size-4" aria-hidden="true" />
									{text.sound}
								</span>
								<span className="absolute bottom-4 left-4 font-serif-italic text-2xl">Entre Dos.</span>
							</button>
						)}
						</div>
						<div className="flex items-center justify-between gap-2 px-1 pt-3 font-mono-label text-[9px] text-[#3b4539] dark:text-[#e8dcc8]">
							<span>Entre Dos · 00:23</span>
							<span>{text.sound}</span>
						</div>
					</div>
					{error && <p role="alert" className="relative z-10 mx-auto mt-4 max-w-[17rem] text-sm text-foreground">{text.error}</p>}
				</div>
			</div>
		</section>
	);
};

export default GalleryFilm;
