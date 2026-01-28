import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '30px',
            textAlign: 'center',
            borderTop: '1px solid #222',
            color: 'var(--text-secondary)',
            fontSize: '0.875rem'
        }}>
            <p>&copy; {new Date().getFullYear()} Meharujjaman Sowrav. All Rights Reserved.</p>
        </footer>
    );
};

export default Footer;
