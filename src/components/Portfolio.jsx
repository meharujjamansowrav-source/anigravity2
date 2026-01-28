import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: 'Luxe Real Estate',
        category: 'Wordpress / Development',
        color: '#1a1a1a'
    },
    {
        id: 2,
        title: 'Neon Agency',
        category: 'Design / Branding',
        color: '#0f0f0f'
    },
    {
        id: 3,
        title: 'Zenith Portfolio',
        category: 'Wordpress / Creative',
        color: '#161616'
    },
    {
        id: 4,
        title: 'Apex Finance',
        category: 'Development',
        color: '#121212'
    }
];

const Portfolio = () => {
    const sectionRef = useRef(null);
    const headingRef = useRef(null);

    useEffect(() => {
        gsap.from(headingRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top 80%',
            },
            y: 30,
            opacity: 0,
            duration: 0.8
        });

        const cards = gsap.utils.toArray('.project-card');
        cards.forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: 'top 85%',
                },
                y: 50,
                opacity: 0,
                duration: 0.6,
                delay: i * 0.1
            });
        });
    }, []);

    return (
        <section id="work" ref={sectionRef} className="container section-padding">
            <h2 ref={headingRef} style={{
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                marginBottom: '4rem',
                textAlign: 'center'
            }}>
                Selected Work
            </h2>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '40px'
            }}>
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="project-card"
                        style={{ group: 'card' }}
                    >
                        <div
                            style={{
                                background: project.color,
                                aspectRatio: '16/9',
                                borderRadius: '12px',
                                marginBottom: '1.5rem',
                                position: 'relative',
                                overflow: 'hidden',
                                cursor: 'pointer',
                                border: '1px solid #333'
                            }}
                            className="group-hover:opacity-80 transition-opacity"
                        >
                            <div
                                className="flex-center"
                                style={{
                                    height: '100%',
                                    color: '#333',
                                    fontSize: '2rem',
                                    fontWeight: 700
                                }}
                            >
                                {/* Placeholder Content */}
                                <div style={{
                                    width: '60%',
                                    height: '60%',
                                    background: 'linear-gradient(45deg, #333, #000)',
                                    borderRadius: '8px',
                                    opacity: 0.5
                                }} />
                            </div>

                            <div style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: '#fff',
                                borderRadius: '50%',
                                width: '40px',
                                height: '40px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#000'
                            }}>
                                <ExternalLink size={20} />
                            </div>
                        </div>

                        <div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{project.category}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
