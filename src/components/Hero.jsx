import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);
    const ctaRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from(titleRef.current.children, {
            y: 100,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            delay: 0.5
        })
            .from(subtitleRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.8
            }, '-=0.5')
            .from(ctaRef.current, {
                y: 20,
                opacity: 0,
                duration: 0.8
            }, '-=0.6');

    }, []);

    return (
        <section
            className="flex-center"
            style={{
                minHeight: '100vh',
                flexDirection: 'column',
                textAlign: 'center',
                position: 'relative',
                padding: '0 20px'
            }}
            ref={containerRef}
        >
            <div ref={titleRef} style={{ overflow: 'hidden', marginBottom: '1.5rem' }}>
                <h1 style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    fontWeight: 700,
                    letterSpacing: '-2px',
                    lineHeight: 1.1,
                    background: 'linear-gradient(to right, #fff, #a1a1aa)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    <div>Designing Digital</div>
                    <div style={{ color: 'var(--accent-color)', WebkitTextFillColor: 'initial' }}>Experiences.</div>
                </h1>
            </div>

            <p
                ref={subtitleRef}
                style={{
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    color: 'var(--text-secondary)',
                    maxWidth: '600px',
                    marginBottom: '3rem'
                }}
            >
                I'm <span style={{ color: '#fff' }}>Meharujjaman Sowrav</span>, a Wordpress Web Designer focused on crafting high-quality, high-performance websites.
            </p>

            <div ref={ctaRef}>
                <a
                    href="#work"
                    className="cta-button"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        padding: '16px 32px',
                        borderRadius: '50px',
                        background: 'var(--text-primary)',
                        color: 'var(--bg-color)',
                        fontWeight: 600,
                        fontSize: '1rem',
                        transition: 'transform 0.3s ease'
                    }}
                    onMouseEnter={(e) => gsap.to(e.currentTarget, { scale: 1.05 })}
                    onMouseLeave={(e) => gsap.to(e.currentTarget, { scale: 1 })}
                >
                    View Work <ArrowRight size={20} />
                </a>
            </div>

            {/* Decorative gradient blob */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '50vw',
                height: '50vw',
                background: 'radial-gradient(circle, var(--accent-glow) 0%, rgba(0,0,0,0) 70%)',
                zIndex: -1,
                pointerEvents: 'none',
                opacity: 0.5
            }} />
        </section>
    );
};

export default Hero;
