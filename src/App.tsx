import { Suspense } from 'react';

import { Box } from "@mantine/core";
import { Navigate, Route, Routes } from 'react-router';

import { pages } from "./pages";
import HomePage from "./pages/home/HomePage";
import { homeSections } from "./pages/home/sections";
import { Footer } from "./components/Layout/Footer";
import { HeaderMiddle } from "./components/Layout/Header";
import { usePageMeta } from "./hooks/usePageMeta";
import { useScrollOnNavigation } from "./hooks/useScrollOnNavigation";
import type { Page } from "./types";
import './App.css';

const linksTo = (kind: Page['kind']) =>
    pages.filter((page) => page.kind === kind).map(({ path, label }) => ({ link: path, label }));
// Pages and home page sections together, in this order
const HEADER_ORDER = ['Pedigree', 'Health', 'Shows', 'Titles'];
const headerLinks = [...linksTo('dog'), ...homeSections]
    .sort((a, b) => HEADER_ORDER.indexOf(a.label) - HEADER_ORDER.indexOf(b.label));
const menuLinks = linksTo('tool');

function App() {
    useScrollOnNavigation();
    usePageMeta();

    return (
        <div className="App">
            <Box id="gototop"/>
            <HeaderMiddle links={headerLinks} menuLinks={menuLinks}/>
            {/* The height keeps the footer from jumping down when the page has loaded */}
            <Box component="main" mih="100vh">
                <Suspense>
                    <Routes>
                        <Route path="/" element={<HomePage/>}/>
                        {pages.map(({ path, Component }) => <Route key={path} path={path} element={<Component/>}/>)}
                        <Route path="*" element={<Navigate to="/" replace/>}/>
                    </Routes>
                </Suspense>
            </Box>
            <Footer/>
        </div>
    );
}

export default App;
