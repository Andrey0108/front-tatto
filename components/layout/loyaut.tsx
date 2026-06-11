import React from 'react';

const Layout =({children}: {children: React.ReactNode}) =>{
    return(
        <>
        <div>
            <h1>Layout</h1>
            <h2>Layout</h2>
            <h3>Layout</h3>
        </div>
        <main>{children}</main>
        </>
    )
}

export default Layout;
