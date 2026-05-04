import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import "../style/section.css";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function Section27() {
    const [slides, setSlides] = useState([]);
    const swiperContainerRef = useRef(null);
    const tlRef = useRef(null);
    const stRef = useRef(null);
    const isAnimatingRef = useRef(false);
    const touchStartYRef = useRef(0);

    useEffect(() => {
        const container = swiperContainerRef.current;
        if (!container) return;

        const panels = gsap.utils.toArray(".product-container", container);
        setSlides(panels);

        if (panels.length === 0) return;

        if (tlRef.current) {
            tlRef.current.kill();
        }

        const totalWidth =
            container.scrollWidth - container.clientWidth ||
            (panels.length > 0 ? panels[0].offsetWidth * (panels.length - 1) : 0);

        const tl = gsap.to(panels, {
            xPercent: -100 * (panels.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: "#section27",
                pin: true,
                scrub: 0.5,
                end: `+=${totalWidth}`,
                snap: {
                    snapTo: 1 / (panels.length - 1),
                    inertia: true,
                    duration: 0.25,
                },
                ease: "power4.inOut",
                markers: false,
                onUpdate: (self) => {
                    const progress = self.progress;
                    const newActiveIndex = Math.round(progress * (panels.length - 1));
                    const bullets = document.querySelectorAll(
                        ".swiper-pagination-bullet"
                    );
                    bullets.forEach((bullet, index) => {
                        bullet.classList.toggle(
                            "swiper-pagination-bullet-active",
                            index === newActiveIndex
                        );
                    });
                },
            },
        });

        tlRef.current = tl;
        stRef.current = tl.scrollTrigger;

        const goToPanel = (index) => {
            if (!stRef.current) return;
            const st = stRef.current;
            const maxIndex = panels.length - 1;
            const clamped = Math.max(0, Math.min(index, maxIndex));
            if (isAnimatingRef.current) return;
            isAnimatingRef.current = true;

            const progress = maxIndex > 0 ? clamped / maxIndex : 0;
            const targetScroll = st.start + progress * (st.end - st.start);

            gsap.to(window, {
                scrollTo: targetScroll,
                duration: 0.45,
                ease: "power2.out",
                onComplete: () => {
                    isAnimatingRef.current = false;
                },
            });
        };

        const getCurrentPanel = () => {
            if (!stRef.current) return 0;
            const st = stRef.current;
            const raw = (window.scrollY - st.start) / (st.end - st.start);
            const clamped = Math.max(0, Math.min(1, raw || 0));
            return Math.round(clamped * (panels.length - 1));
        };

        const onWheel = (e) => {
            if (Math.abs(e.deltaY) < 10) return;
            e.preventDefault();
            const current = getCurrentPanel();
            if (e.deltaY > 0) goToPanel(current + 1);
            else goToPanel(current - 1);
        };

        const onTouchStart = (e) => {
            touchStartYRef.current = e.touches
                ? e.touches[0].clientY
                : e.clientY;
        };

        const onTouchEnd = (e) => {
            const endY = e.changedTouches && e.changedTouches[0]
                ? e.changedTouches[0].clientY
                : e.clientY || 0;
            const delta = touchStartYRef.current - endY;
            if (Math.abs(delta) < 30) return;
            const current = getCurrentPanel();
            if (delta > 0) goToPanel(current + 1);
            else goToPanel(current - 1);
        };

        container.addEventListener("wheel", onWheel, { passive: false });
        container.addEventListener("touchstart", onTouchStart, { passive: true });
        container.addEventListener("touchend", onTouchEnd, { passive: true });

        return () => {
            if (tlRef.current) {
                tlRef.current.kill();
            }
            ScrollTrigger.getAll().forEach((trigger) => {
                if (trigger.trigger === container) {
                    trigger.kill();
                }
            });

            container.removeEventListener("wheel", onWheel);
            container.removeEventListener("touchstart", onTouchStart);
            container.removeEventListener("touchend", onTouchEnd);
        };
    }, []);

    return (
        <section id="section27">
            <div className="swiper-container" ref={swiperContainerRef}>
                <div className="swiper-wrapper">
                    <div className="product-container">
                        <div className="product-text-container">
                            <div className="title-text">Gratis, Case Pelindung</div>
                            <div className="desc-text">
                                Dibuat dalam warna Vibrant Blue dengan bahan TPU fleksibel yang
                                tidak mudah menguning, bisa digunakan posisi horizontal maupun
                                vertikal, aman sekaligus menyenangkan.
                            </div>
                        </div>

                        <div className="product-image-container">
                            <div className="card-background">
                                <img
                                    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-bg-card-pc.webp"
                                    alt="bg-image"
                                />
                            </div>
                            <div className="product-content">
                                <img
                                    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-1-swiper-pc.webp"
                                    alt="content-image"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="product-container">
                        <div className="product-text-container">
                            <div className="title-text">Pilihan Cerdas, Keyboard Fungsional</div>
                            <div className="desc-text">
                                Baik di kelas maupun di luar ruangan, XPAD 30E dengan keyboard
                                siap jadi partner terbaik untuk produktivitasmu.
                            </div>
                        </div>

                        <div className="product-image-container">
                            <div className="card-background">
                                <img
                                    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-bg-card-pc.webp"
                                    alt="bg-image"
                                />
                            </div>
                            <div className="product-content">
                                <img
                                    src="https://d3o31au25zfcly.cloudfront.net/newfileadmin/usp/xpad-30e/pc/sec27/pc/sec27-image-2-swiper-pc-v2.webp"
                                    alt="content-image"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="swiper-pagination swiper-pagination-bullets">
                    {slides.map((_, i) => (
                        <span key={i} className="swiper-pagination-bullet" />
                    ))}
                </div>
            </div>
        </section>
    );
}