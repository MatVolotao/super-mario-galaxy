function initFloatingNav() {
	const nav = document.getElementById("floating-nav");
	const hero = document.getElementById("hero");

	if (!nav) {
		throw new Error("Floating navigation element #floating-nav was not found.");
	}

	let threshold = 0;
	let frameRequested = false;

	function updateThreshold() {
		const heroHeight = hero ? hero.offsetHeight : 0;
		threshold = (heroHeight > 0 ? heroHeight : window.innerHeight) * 0.6;
	}

	function updateVisibility() {
		const visible = window.scrollY >= threshold;
		nav.classList.toggle("visible", visible);

		if (visible) {
			nav.removeAttribute("inert");
		} else {
			nav.setAttribute("inert", "");
		}

		frameRequested = false;
	}

	function scheduleUpdate() {
		if (!frameRequested) {
			frameRequested = true;
			window.requestAnimationFrame(updateVisibility);
		}
	}

	function handleResize() {
		updateThreshold();
		scheduleUpdate();
	}

	updateThreshold();
	updateVisibility();

	window.addEventListener("scroll", scheduleUpdate, { passive: true });
	window.addEventListener("resize", handleResize, { passive: true });
}

function initStarfield() {
	const canvas = document.getElementById("starfield");

	if (!(canvas instanceof HTMLCanvasElement)) {
		return () => {};
	}

	const context = canvas.getContext("2d");

	if (!context) {
		return () => {};
	}

	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const rootStyles = window.getComputedStyle(document.documentElement);
	const colors = [
		rootStyles.getPropertyValue("--star-white").trim(),
		rootStyles.getPropertyValue("--star-blue").trim(),
		rootStyles.getPropertyValue("--star-violet").trim(),
		rootStyles.getPropertyValue("--accent-star").trim(),
		rootStyles.getPropertyValue("--accent-cyan").trim(),
	].filter(Boolean);

	const fallbackColor = colors[0] || "#ffffff";
	const maxDevicePixelRatio = 2;
	let width = 0;
	let height = 0;
	let stars = [];
	let shootingStars = [];
	let nextShootingStarTime = 0;
	let animationFrameId = null;
	let resizeFrameId = null;
	let isCleanedUp = false;

	function spawnShootingStar(timestamp) {
		// Ângulo diagonal (entre 25° e 45° para baixo/esquerda)
		const angle = (Math.PI / 180) * (140 + Math.random() * 20);
		// const speed = 10 + Math.random() * 8;
		const speed = 4 + Math.random() * 3;

		shootingStars.push({
			x: width * (0.3 + Math.random() * 0.8),
			y: height * (Math.random() * 0.35),
			vx: Math.cos(angle) * speed,
			vy: Math.sin(angle) * speed,
			length: 90 + Math.random() * 90,
			life: 0,
			// maxLife: 45 + Math.random() * 25, // Duração em frames
			maxLife: 135 + Math.random() * 55, // Duração em frames
			color: colors[Math.floor(Math.random() * colors.length)] || fallbackColor,
		});

		// Próxima estrela cadente entre 3s e 8s
		nextShootingStarTime = timestamp + 3000 + Math.random() * 5000;
	}

	function updateAndDrawShootingStars(animate, timestamp) {
		if (!animate) return;

		if (timestamp >= nextShootingStarTime && shootingStars.length < 2) {
			spawnShootingStar(timestamp);
		}

		for (let i = shootingStars.length - 1; i >= 0; i--) {
			const s = shootingStars[i];
			s.x += s.vx;
			s.y += s.vy;
			s.life++;

			// Fade in no início e fade out no final da trajetória
			const progress = s.life / s.maxLife;
			const alpha = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;

			if (s.life >= s.maxLife || alpha <= 0) {
				shootingStars.splice(i, 1);
				continue;
			}

			// Calcula a ponta final da cauda na direção oposta ao movimento
			const speedMag = Math.hypot(s.vx, s.vy);
			const tailX = s.x - (s.vx / speedMag) * s.length;
			const tailY = s.y - (s.vy / speedMag) * s.length;

			// Gradiente da cabeça brilhante até a cauda transparente
			const gradient = context.createLinearGradient(s.x, s.y, tailX, tailY);
			gradient.addColorStop(0, "#ffffff");
			gradient.addColorStop(0.25, s.color);
			gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

			context.save();
			context.globalAlpha = Math.max(0, alpha);

			// Cauda
			context.strokeStyle = gradient;
			context.lineWidth = 2;
			context.lineCap = "round";
			context.beginPath();
			context.moveTo(s.x, s.y);
			context.lineTo(tailX, tailY);
			context.stroke();

			// Núcleo brilhante (cabeça da estrela)
			context.fillStyle = "#ffffff";
			context.shadowColor = s.color;
			context.shadowBlur = 10;
			context.beginPath();
			context.arc(s.x, s.y, 2, 0, Math.PI * 2);
			context.fill();

			context.restore();
		}
	}

	function render(animate, timestamp) {
		context.clearRect(0, 0, width, height);

		stars.forEach((star) => {
			if (animate) {
				star.y += star.speed;
				if (star.y > height) {
					star.y = 0;
					star.x = Math.random() * width;
				}
			}

			const twinkle = animate
				? 0.75 + Math.sin(timestamp * star.twinkleSpeed + star.phase) * 0.25
				: 1;

			context.globalAlpha = star.opacity * twinkle;
			context.fillStyle = star.color;
			context.beginPath();
			context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
			context.fill();
		});

		updateAndDrawShootingStars(animate, timestamp);

		context.globalAlpha = 1;
	}

	function animate(timestamp) {
		animationFrameId = null;

		if (isCleanedUp || document.hidden || reducedMotion.matches) {
			return;
		}

		render(true, timestamp);
		animationFrameId = window.requestAnimationFrame(animate);
	}

	function requestAnimation() {
		if (
			!isCleanedUp &&
			!document.hidden &&
			!reducedMotion.matches &&
			animationFrameId === null
		) {
			animationFrameId = window.requestAnimationFrame(animate);
		}
	}

	function resize() {
		width = window.innerWidth;
		height = window.innerHeight;
		const pixelRatio = Math.min(window.devicePixelRatio || 1, maxDevicePixelRatio);

		canvas.width = Math.round(width * pixelRatio);
		canvas.height = Math.round(height * pixelRatio);
		context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

		const count = Math.min(250, Math.max(40, Math.round((width * height) / 9000)));
		stars = Array.from({ length: count }, () => ({
			x: Math.random() * width,
			y: Math.random() * height,
			radius: (0.35 + Math.random() * 1.15) * 1.5,
			opacity: 0.25 + Math.random() * 0.55,
			speed: 0.025 + Math.random() * 0.075,
			twinkleSpeed: 0.0005 + Math.random() * 0.001,
			phase: Math.random() * Math.PI * 2,
			color: colors[Math.floor(Math.random() * colors.length)] || fallbackColor,
		}));

		render(false, 0);
		requestAnimation();
	}

	function scheduleResize() {
		if (resizeFrameId === null) {
			resizeFrameId = window.requestAnimationFrame(() => {
				resizeFrameId = null;
				resize();
			});
		}
	}

	function handleVisibilityChange() {
		if (document.hidden && animationFrameId !== null) {
			window.cancelAnimationFrame(animationFrameId);
			animationFrameId = null;
		} else {
			// Evita disparo acumulado quando o usuário volta para a aba
			nextShootingStarTime = performance.now() + 1500;
			render(false, 0);
			requestAnimation();
		}
	}

	function handleMotionChange() {
		if (reducedMotion.matches) {
			shootingStars = [];
			if (animationFrameId !== null) {
				window.cancelAnimationFrame(animationFrameId);
				animationFrameId = null;
			}
		} else {
			requestAnimation();
		}

		render(false, 0);
	}

	window.addEventListener("resize", scheduleResize, { passive: true });
	document.addEventListener("visibilitychange", handleVisibilityChange);
	if (typeof reducedMotion.addEventListener === "function") {
		reducedMotion.addEventListener("change", handleMotionChange);
	} else {
		reducedMotion.addListener(handleMotionChange);
	}

	// Primeira estrela aparece logo após carregar (1.5s)
	nextShootingStarTime = performance.now() + 1500;
	resize();

	return () => {
		isCleanedUp = true;
		if (animationFrameId !== null) {
			window.cancelAnimationFrame(animationFrameId);
		}
		if (resizeFrameId !== null) {
			window.cancelAnimationFrame(resizeFrameId);
		}

		window.removeEventListener("resize", scheduleResize);
		document.removeEventListener("visibilitychange", handleVisibilityChange);
		if (typeof reducedMotion.removeEventListener === "function") {
			reducedMotion.removeEventListener("change", handleMotionChange);
		} else {
			reducedMotion.removeListener(handleMotionChange);
		}

		context.clearRect(0, 0, width, height);
	};
}

function initHeroVideoPlayback() {
	const hero = document.getElementById("hero");

	if (!(hero instanceof HTMLElement)) {
		return;
	}

	const videos = Array.from(hero.querySelectorAll("video"));
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const pendingPauses = new Set();
	let heroIsVisible = true;

	function pauseAfterFirstFrame(video) {
		if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
			video.pause();
			return;
		}

		if (pendingPauses.has(video)) {
			return;
		}

		pendingPauses.add(video);
		video.addEventListener(
			"loadeddata",
			() => {
				pendingPauses.delete(video);
				updatePlayback();
			},
			{ once: true },
		);
	}

	function updatePlayback() {
		const shouldPlay = heroIsVisible && !document.hidden && !reducedMotion.matches;

		videos.forEach((video) => {
			if (shouldPlay) {
				if (video.paused) {
					video.play().catch((error) => {
						console.warn("Could not start a decorative hero video.", error);
					});
				}
			} else {
				pauseAfterFirstFrame(video);
			}
		});
	}

	if ("IntersectionObserver" in window) {
		const observer = new IntersectionObserver((entries) => {
			entries.forEach((entry) => {
				if (entry.target === hero) {
					heroIsVisible = entry.isIntersecting;
				}
			});
			updatePlayback();
		});

		observer.observe(hero);
	}

	document.addEventListener("visibilitychange", updatePlayback);
	if (typeof reducedMotion.addEventListener === "function") {
		reducedMotion.addEventListener("change", updatePlayback);
	} else {
		reducedMotion.addListener(updatePlayback);
	}

	updatePlayback();
}

function initAstronautScrollAnimation() {
	if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

	gsap.registerPlugin(ScrollTrigger);

	const tl = gsap.timeline({
		scrollTrigger: {
			trigger: "#hero",
			start: "top top",
			end: "+=100%",
			scrub: true,
		},
	});

	tl.to(".hero__astronaut-video", { y: "100vh", ease: "none", duration: 1 }, 0).to(
		".hero__astronaut-video",
		{ opacity: 0, ease: "none", duration: 0.5 },
		0.5,
	);
}

/**
 * Fundo particles.js na seção #personagens (cores via tokens --particles-* no :root).
 */
function initPersonagensBg() {
	const section = document.getElementById("personagens");
	const holder = document.getElementById("cast-particles");

	if (!section || !holder || typeof window.particlesJS !== "function") {
		return;
	}

	const rootStyles = getComputedStyle(document.documentElement);
	const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const mobile = window.matchMedia("(max-width: 599px)").matches;

	const colors = {
		dot: rootStyles.getPropertyValue("--accent-cyan").trim(),
		line: rootStyles.getPropertyValue("--accent-cyan").trim(),
		accent: rootStyles.getPropertyValue("--accent-violet").trim(),
	};

	if (reducedMotion.matches) return;

	window.particlesJS(holder.id, {
		particles: {
			number: {
				value: mobile ? 80 : 140,
				density: {
					enable: true,
					value_area: 800,
				},
			},

			color: {
				value: colors.dot,
			},

			shape: {
				type: "circle",
				stroke: {
					width: 0.5,
					color: colors.accent,
				},
			},

			opacity: {
				value: 0.7,
				random: true,
				anim: {
					enable: true,
					speed: 1,
					opacity_min: 0.3,
					sync: false,
				},
			},

			size: {
				value: 3,
				random: true,
				anim: {
					enable: true,
					speed: 2,
					size_min: 1,
					sync: false,
				},
			},

			line_linked: {
				enable: true,
				distance: 160,
				color: colors.line,
				opacity: 0.4,
				width: 1.2,
			},

			move: {
				enable: true,
				speed: 2,
				direction: "none",
				random: true,
				straight: false,
				out_mode: "bounce",
			},
		},

		interactivity: {
			detect_on: "canvas",
			events: {
				onhover: {
					enable: true,
					mode: "grab",
				},
				onclick: {
					enable: !mobile,
					mode: "push",
				},
				resize: true,
			},

			modes: {
				grab: {
					distance: 220,
					line_linked: {
						opacity: 0.8,
					},
				},
				push: {
					particles_nb: 4,
				},
			},
		},

		retina_detect: !mobile,
	});

	const pJS = window.pJSDom?.find((entry) => entry.pJS.canvas.el.parentElement === holder)?.pJS;

	if (!pJS) return;

	let isVisible = true;
	let isRunning = true;

	function updateAnimation() {
		const shouldAnimate = isVisible && !document.hidden && !reducedMotion.matches;

		if (shouldAnimate && !isRunning) {
			pJS.fn.vendors.draw();
			isRunning = true;
		} else if (!shouldAnimate && isRunning) {
			window.cancelAnimationFrame(pJS.fn.drawAnimFrame);
			isRunning = false;
		}
	}

	const observer = new IntersectionObserver((entries) => {
		isVisible = entries[0].isIntersecting;
		updateAnimation();
	});

	observer.observe(section);

	document.addEventListener("visibilitychange", updateAnimation);
	reducedMotion.addEventListener("change", updateAnimation);

	updateAnimation();
}

function initPersonagensParallax() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const section = document.getElementById("personagens");

    if (!section) return;

    const parallaxConfigs = [
        {
            selector: ".cast__item--mario",
            from: { x: -14, y: -42 },
            to: { x: 22, y: 188 },
            scrub: 0.8,
        },
        {
            selector: ".cast__item--luigi",
            from: { x: 18, y: -28 },
            to: { x: -32, y: 210 },
            scrub: 3.3,
        },
        {
            selector: ".cast__item--peach",
            from: { x: -8, y: -50 },
            to: { x: 24, y: 164 },
            scrub: 1.05,
        },
        {
            selector: ".cast__item--rosalina",
            from: { x: -20, y: -24 },
            to: { x: 36, y: 232 },
            scrub: 1.45,
        },
        {
            selector: ".cast__item--yoshi",
            from: { x: 14, y: -38 },
            to: { x: -46, y: 176 },
            scrub: 0.65,
        },
        {
            selector: ".cast__item--bowser-jr",
            from: { x: -16, y: -18 },
            to: { x: 30, y: 198 },
            scrub: 1.15,
        },
    ];

    ScrollTrigger.matchMedia({
        "(prefers-reduced-motion: no-preference) and (min-width: 768px)": function () {
            parallaxConfigs.forEach((config) => {
                const element = section.querySelector(config.selector);

                if (!element) return;

                gsap.fromTo(
                    element,
                    {
                        x: config.from.x,
                        y: config.from.y,
                        force3D: true,
                    },
                    {
                        x: config.to.x,
                        y: config.to.y,
                        ease: "none",
                        immediateRender: false,
                        scrollTrigger: {
                            trigger: section,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: config.scrub,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            });
        },
    });
}

function initEstreiaCountdown() {
    const countdown = document.querySelector(".estreia__countdown");

    if (!countdown) return;

    const targetDate = new Date(countdown.dataset.targetDate).getTime();

    if (!Number.isFinite(targetDate)) return;

    const units = ["days", "hours", "minutes", "seconds"];

    const elements = Object.fromEntries(
        units.map((unit) => [
            unit,
            countdown.querySelector(`[data-countdown="${unit}"]`),
        ])
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const eyebrow = countdown.querySelector(".estreia__eyebrow");
    const counter = countdown.querySelector(".estreia__counter");
    const heroBadge = document.querySelector(".hero__badge");

    let intervalId = null;

    function calculateRemaining() {
        const difference = Math.max(0, targetDate - Date.now());
        const totalSeconds = Math.floor(difference / 1000);

        return {
            days: Math.floor(totalSeconds / 86400),
            hours: Math.floor((totalSeconds % 86400) / 3600),
            minutes: Math.floor((totalSeconds % 3600) / 60),
            seconds: totalSeconds % 60,
        };
    }

    function updateValue(unit, value, animate) {
        const element = elements[unit];

        if (!element) return;

        const formatted = String(value).padStart(2, "0");

        if (element.textContent === formatted) return;

        element.classList.remove("estreia__digits--drop");
        element.textContent = formatted;

        if (animate && !reducedMotion.matches) {
            void element.offsetWidth;

            element.classList.add("estreia__digits--drop");
        }
    }

    function stopCountdown() {
        if (intervalId !== null) {
            window.clearInterval(intervalId);
            intervalId = null;
        }
    }

    function finishCountdown() {
        stopCountdown();

        if (eyebrow) {
            eyebrow.textContent = "NOS CINEMAS AGORA";
        }

        if (counter) {
            counter.hidden = true;
        }

        if (heroBadge) {
            heroBadge.textContent = "NOS CINEMAS AGORA";
        }

        document.removeEventListener(
            "visibilitychange",
            handleVisibility
        );
    }

    function updateCountdown(animate = true) {
        const remaining = calculateRemaining();

        units.forEach((unit) => {
            updateValue(unit, remaining[unit], animate);
        });

        if (Date.now() >= targetDate) {
            finishCountdown();
        }
    }

    function startCountdown() {
        stopCountdown();
        updateCountdown(false);

        if (Date.now() < targetDate && !document.hidden) {
            intervalId = window.setInterval(() => {
                updateCountdown();
            }, 1000);
        }
    }

    function handleVisibility() {
        if (document.hidden) {
            stopCountdown();
        } else {
            startCountdown();
        }
    }

    if (Date.now() < targetDate && heroBadge) {
        heroBadge.textContent = "ESTREIA EM BREVE";
    }

    document.addEventListener("visibilitychange", handleVisibility);

    startCountdown();
}

function initTrailersCarousel() {
    const carousel = document.querySelector(".trailers__carousel");

    if (!carousel) return;

    const viewport = carousel.querySelector(".trailers__viewport");
    const poster = carousel.querySelector(".trailers__poster");
    const posterImage = carousel.querySelector(".trailers__poster-img");
    const posterTitle = carousel.querySelector(".trailers__poster-title");

    const playBtn = carousel.querySelector(".trailers__play-btn");
    const copyBtn = carousel.querySelector(".trailers__copy-link");
    const externalLink = poster?.querySelector(".trailers__external-link");
    const fallback = carousel.querySelector(".trailers__fallback");

    const prevBtn = carousel.querySelector(".trailers__arrow--prev");
    const nextBtn = carousel.querySelector(".trailers__arrow--next");
    const dots = carousel.querySelectorAll(".trailers__dot");

    if (!viewport || !poster || !posterImage || !posterTitle || !playBtn) {
        return;
    }

    const trailers = [
        {
            id: "8uaQnl9Bbdw",
            title: "Super Mario Galaxy: O Filme — trailer principal",
        },
        {
            id: "QVD48BOcwms",
            title: "The Super Mario Bros. Movie — teaser oficial",
        },
        {
            id: "TnGl01FkMMo",
            title: "The Super Mario Bros. Movie — trailer oficial",
        },
        {
            id: "M3bHQqc62DE",
            title: "The Super Mario Bros. Movie — trailer final",
        },
    ];

    let currentIndex = 0;
    let activeIframe = null;

    function getVideoUrl() {
        return `https://www.youtube.com/watch?v=${trailers[currentIndex].id}`;
    }

    function stopVideo() {
        if (activeIframe) {
            activeIframe.remove();
            activeIframe = null;
        }

        poster.hidden = false;

        if (fallback) {
            fallback.hidden = true;
        }
    }

    function updatePoster() {
        const trailer = trailers[currentIndex];

        posterImage.src =
            `https://i.ytimg.com/vi/${trailer.id}/maxresdefault.jpg`;

        posterTitle.textContent = trailer.title;

        playBtn.setAttribute(
            "aria-label",
            `Reproduzir ${trailer.title}`
        );

        if (externalLink) {
            externalLink.href = getVideoUrl();
        }

        if (fallback) {
            fallback.href = getVideoUrl();
        }
    }

    posterImage.addEventListener("error", () => {
        const fallbackSrc =
            `https://i.ytimg.com/vi/${trailers[currentIndex].id}/hqdefault.jpg`;

        if (posterImage.src !== fallbackSrc) {
            posterImage.src = fallbackSrc;
        }
    });

    function updateControls() {
        const focusedElement = document.activeElement;

        dots.forEach((dot, index) => {
            const isActive = index === currentIndex;

            dot.classList.toggle("is-active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        if (prevBtn) {
            prevBtn.disabled = currentIndex === 0;
        }

        if (nextBtn) {
            nextBtn.disabled = currentIndex === trailers.length - 1;
        }

        if (
            (focusedElement === prevBtn && prevBtn?.disabled) ||
            (focusedElement === nextBtn && nextBtn?.disabled)
        ) {
            dots[currentIndex]?.focus();
        }
    }

    function goToSlide(index) {
        if (
            index < 0 ||
            index >= trailers.length ||
            index === currentIndex
        ) {
            return;
        }

        stopVideo();

        currentIndex = index;

        updatePoster();
        updateControls();
    }

    function playVideo() {
        if (activeIframe) return;

        const trailer = trailers[currentIndex];

        const iframe = document.createElement("iframe");

        iframe.className = "trailers__iframe is-playing";

        iframe.src =
            `https://www.youtube-nocookie.com/embed/${trailer.id}?autoplay=1&rel=0`;

        iframe.title = trailer.title;
        iframe.loading = "lazy";
        iframe.referrerPolicy = "strict-origin-when-cross-origin";

        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";

        iframe.allowFullscreen = true;

        viewport.appendChild(iframe);

        activeIframe = iframe;
        poster.hidden = true;

        if (fallback) {
            fallback.hidden = false;
        }

        iframe.focus();
    }

    prevBtn?.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
    });

    nextBtn?.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
        });
    });

    playBtn.addEventListener("click", playVideo);

    copyBtn?.addEventListener("click", async () => {
        const url = getVideoUrl();

        try {
            await navigator.clipboard.writeText(url);

            copyBtn.setAttribute(
                "aria-label",
                "Link copiado"
            );
        } catch {
            window.prompt("Copie o link do trailer:", url);
        }
    });

    carousel.addEventListener("keydown", (event) => {
        if (!event.target.closest(".trailers__controls")) {
            return;
        }

        switch (event.key) {
            case "ArrowLeft":
                event.preventDefault();
                goToSlide(currentIndex - 1);
                break;

            case "ArrowRight":
                event.preventDefault();
                goToSlide(currentIndex + 1);
                break;

            case "Home":
                event.preventDefault();
                goToSlide(0);
                break;

            case "End":
                event.preventDefault();
                goToSlide(trailers.length - 1);
                break;
        }
    });

    updatePoster();
    updateControls();
}

document.addEventListener("DOMContentLoaded", () => {
    initFloatingNav();
    initStarfield();
    initHeroVideoPlayback();
    initAstronautScrollAnimation();
    initPersonagensBg();
    initPersonagensParallax();
    initTrailersCarousel();
    initEstreiaCountdown();
});