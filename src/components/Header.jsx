import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Header = () => {
    const headerRef = useRef(null);

    useEffect(() => {
        gsap.from(headerRef.current, {
            y: -100,
            opacity: 0,
            duration: 1,
            ease: 'power4.out',
            delay: 0.5
        });
    }, []);

    return (
        <header
            ref={headerRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                padding: '20px 40px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 100,
                backdropFilter: 'blur(10px)',
                background: 'rgba(5, 5, 5, 0.5)'
            }}
        >
            <div className="logo" style={{ fontSize: '1.5rem', fontWeight: 700, fontFamily: 'Space Grotesk' }}>
                Sowrav<span style={{ color: 'var(--accent-color)' }}>.</span>
            </div>
            <nav>
                <ul style={{ display: 'flex', listStyle: 'none', gap: '30px' }}>
                    {['About', 'Work', 'Contact'].map((item) => (
                        <li key={item}>
                            <a
                                href={`#${item.toLowerCase()}`}
                                style={{
                                    fontSize: '0.9rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '1px',
                                    fontWeight: 500,
                                    position: 'relative',
                                    padding: '5px 0'
                                }}
                                className="nav-link"
                            >
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Header;
