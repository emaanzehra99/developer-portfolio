
import { useEffect, useRef, useState } from "react";
import "./StatsSection.css";

function AnimatedNumber({ value, suffix = "", active, delay = 0 }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!active) {
            setCount(0);
            return;
        }

        let frame;
        let timeout;

        timeout = setTimeout(() => {
            const startTime = performance.now();
            const duration = 1800;

            const animate = (currentTime) => {
                const progress = Math.min(
                    (currentTime - startTime) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 4);

                setCount(Math.round(value * eased));

                if (progress < 1) {
                    frame = requestAnimationFrame(animate);
                }
            };

            frame = requestAnimationFrame(animate);
        }, delay);

        return () => {
            clearTimeout(timeout);
            cancelAnimationFrame(frame);
        };
    }, [active, value, delay]);

    return (
        <span className="stats-number">
            {count.toLocaleString("en-US")}
            {suffix}
        </span>
    );
}

export default function StatsSection() {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.2,
                rootMargin: "0px 0px -5% 0px",
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    const stats = [
        {
            value: 3,
            suffix: "K+",
            label: "LINKEDIN FOLLOWERS",
        },
        {
            value: 1,
            suffix: "K+",
            label: "CONNECTIONS",
        },
        {
            value: 100,
            suffix: "%",
            label: "DELIVERABILITY",
        },
    ];

    return (
        <section
            ref={sectionRef}
            className={`stats-section ${isVisible ? "stats-visible" : ""}`}
            aria-label="Professional statistics"
        >
            <div className="stats-inner">


                <div className="stats-arrow" aria-hidden="true">
                    <svg
                        viewBox="0 0 420 120"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        {/* The long, hand-drawn pencil stroke */}
                        <path
                            className="arrow-draw arrow-line"
                            pathLength="1"
                            d="M 5 108
         C 42 107, 65 100, 91 85
         C 124 66, 137 43, 178 31
         C 224 17, 287 22, 394 35"
                            stroke="currentColor"
                            strokeWidth="3.2"
                            strokeLinecap="round"
                        />

                        {/* First arrowhead stroke */}
                        <path
                            className="arrow-draw arrow-head-one"
                            pathLength="1"
                            d="M 363 11 C 373 19, 384 27, 397 35"
                            stroke="currentColor"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                        />

                        {/* Second arrowhead stroke */}
                        <path
                            className="arrow-draw arrow-head-two"
                            pathLength="1"
                            d="M 367 58 C 379 49, 389 41, 397 35"
                            stroke="currentColor"
                            strokeWidth="4.5"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>


                <div className="stats-heading">
                    <span className="stats-eyebrow">
                        THE PERSON I BECAME ALONG THE WAY
                    </span>

                    <h2>
                        SEE MY STATS<span>.</span>
                    </h2>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div
                            className="stats-item"
                            key={stat.label}
                            style={{ "--item-delay": `${index * 150}ms` }}
                        >
                            <div className="stats-number-wrap">
                                <AnimatedNumber
                                    value={stat.value}
                                    suffix={stat.suffix}
                                    active={isVisible}
                                    delay={index * 180}
                                />
                            </div>

                            <span className="stats-label">
                                {stat.label}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
