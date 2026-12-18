import Footer from '@/components/layout/public/Footer';
import Navbar from '@/components/layout/public/Navbar';
import React, { ReactNode } from 'react';

const layout = ({ children }: { children: ReactNode }) => {
    return (
        <div className='flex flex-col min-h-screen'>
            <Navbar></Navbar>

            <div className='border flex-1'>
                {children}
            </div>

            <Footer></Footer>
        </div>
    );
};

export default layout;