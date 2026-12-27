import { Suspense } from 'react';

import { Anchor, Text } from "@mantine/core";
import { Navigate, Route, Routes } from 'react-router';

import { pages } from "./pages";
import HomePage from "./pages/home/HomePage";
import { homeSections } from "./pages/home/sections";
import { Footer } from "./components/Layout/Footer";
import { HeaderMiddle } from "./components/Layout/Header";
import { usePageMeta } from "./hooks/usePageMeta";
import { useScrollOnNavigation } from "./hooks/useScrollOnNavigation";
import './App.css';

const menuLinks = pages.map(({ path, label }) => ({ link: path, label }));

function App() {
    useScrollOnNavigation();
    usePageMeta();

    return (
        <div className="App">
            <Text id="gototop">
                <Anchor href="#gototop" aria-hidden="true"></Anchor>
            </Text>
            <HeaderMiddle links={homeSections} menuLinks={menuLinks}/>
            <Suspense>
                <Routes>
                    <Route path="/" element={<HomePage/>}/>
                    {pages.map(({ path, Component }) => <Route key={path} path={path} element={<Component/>}/>)}
                    <Route path="*" element={<Navigate to="/" replace/>}/>
                </Routes>
            </Suspense>
            <Footer/>
        </div>
    );
}

export default App;
