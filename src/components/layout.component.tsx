import React from 'react';
import HeaderComponent from "./header.component.tsx";
import {Outlet} from "react-router-dom";
import ScrollToTopButton from "./scrollToTopButton.component.tsx";

const LayoutComponent: React.FC = () => {
    return (
        <>
            <HeaderComponent/>
            <Outlet/>
            <ScrollToTopButton/>
        </>
    );
};

export default LayoutComponent;