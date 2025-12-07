import React from 'react';
import Navber from '../Components/Navber';
import Footer from '../Components/footer';
import { Outlet } from 'react-router';

const Layout = () => {
    return (
        <div>
            <header>
                <Navber />
            </header>
            <main>
                <Outlet />
            </main>
            <Footer />
            
        </div>
    );
};

export default Layout;