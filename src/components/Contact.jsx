import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Instagram, Linkedin, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        gsap.from(containerRef.current, {
            scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 70%'
            },
            y: 50,
            opacity: 0,
            duration: 1
        });
    }, []);

    return (
        <section id="contact" className="container section-padding" style={{ paddingBottom: '50px' }}>
            <div
                ref={containerRef}
                style={{
                    background: 'var(--surface-color)',
                    borderRadius: '24px',
                    padding: 'clamp(3rem, 5vw, 6rem)',
                    textAlign: 'center',
                    border: '1px solid #333'
                }}
            >
                <h2 style={{
                    fontSize: 'clamp(2rem, 6vw, 5rem)',
                    marginBottom: '2rem',
                    lineHeight: 1
                }}>
                    Let's work together
                </h2>
                <p style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.25rem',
                    marginBottom: '3rem',
                    maxWidth: '600px',
                    marginLeft: 'auto',
                    marginRight: 'auto'
                }}>
                    Have a project in mind? Let's build something extraordinary.
                </p>

                <a
                    href="mailto:hello@sowrav.design"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '12px',
                        fontSize: '1.5rem',
                        padding: '20px 40px',
                        background: 'var(--text-primary)',
                        color: 'var(--bg-color)',
                        borderRadius: '50px',
                        marginBottom: '4rem',
                        fontWeight: 600
                    }}
                >
                    <Mail /> hello@sowrav.design
                </a>

                <div className="flex-center" style={{ gap: '30px' }}>
                    {[
                        { icon: <Instagram />, label: 'Instagram' },
                        { icon: <Linkedin />, label: 'LinkedIn' },
                        { icon: <Globe />, label: 'Wordpress' }
                    ].map((social, i) => (
                        <a
                            key={i}
                            href="#"
                            style={{
                                color: 'var(--text-secondary)',
                                transition: 'color 0.3s'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}
                            aria-label={social.label}
                        >
                            {social.icon}
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
