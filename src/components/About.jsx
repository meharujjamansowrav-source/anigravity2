import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        gsap.from(textRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: 'power3.out'
        });
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="container section-padding"
        >
            <div className="flex-center" style={{ flexDirection: 'column', textAlign: 'center' }}>
                <h2 style={{
                    marginBottom: '2rem',
                    color: 'var(--text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '2px',
                    fontSize: '0.875rem'
                }}>
                    About Me
                </h2>

                <div ref={textRef} style={{ maxWidth: '800px' }}>
                    <p style={{
                        fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                        fontWeight: 500,
                        lineHeight: 1.4
                    }}>
                        I specialize in transforming ideas into <span style={{ color: 'var(--accent-color)' }}>visual stories</span> using Wordpress. My focus is on creating unique, high-quality aesthetics that leave a lasting impression.
                    </p>
                    <p style={{
                        marginTop: '2rem',
                        fontSize: '1.1rem',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.6
                    }}>
                        With a keen eye for detail and a passion for modern web technologies, I bridge the gap between design and functionality. Whether it's a custom theme or a complex animation, I deliver excellence.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
