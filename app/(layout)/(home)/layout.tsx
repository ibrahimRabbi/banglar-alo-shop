import React, { ReactNode } from 'react';

const Layout = ({
    hero,
    category,
    megaoffer,
    featuresProducts,
}: { 
    hero: ReactNode;
    category: ReactNode;
    megaoffer: ReactNode;
    featuresProducts: ReactNode;
}) => {
    return (
        <div> 
            {hero}
            {category}
            {megaoffer}
            {featuresProducts}
        </div>
    );
};

export default Layout;