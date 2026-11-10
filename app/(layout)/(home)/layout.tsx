import React, { ReactNode } from 'react';

const Layout = ({
    hero,
    category,
    megaoffer,
    featuredProducts,
}: { 
    hero: ReactNode;
    category: ReactNode;
    megaoffer: ReactNode;
    featuredProducts: ReactNode;
}) => {
    return (
        <div> 
            {hero}
            {category}
            {megaoffer}
            {featuredProducts}
        </div>
    );
};

export default Layout;