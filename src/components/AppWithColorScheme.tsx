import type { ColorScheme, MantineThemeOverride } from '@mantine/core';
import { ColorSchemeProvider,MantineProvider } from '@mantine/core';
import { useLocalStorage } from '@mantine/hooks';

import App from "../App";

// Mantine's own gray and blue are too pale for small text on a light background (contrast under 4.5)
const READABLE_COLORS: MantineThemeOverride = {
    primaryShade: 8,
    colors: {
        blue: ['#e7f5ff', '#d0ebff', '#a5d8ff', '#74c0fc', '#4dabf7', '#339af0', '#228be6', '#1971c2', '#1971c2', '#1864ab'],
        gray: ['#f8f9fa', '#f1f3f5', '#e9ecef', '#dee2e6', '#ced4da', '#adb5bd', '#666e76', '#495057', '#343a40', '#212529'],
    },
};

export function AppWithColorScheme() {
    const [colorScheme, setColorScheme] = useLocalStorage<ColorScheme>({
        key: 'mantine-color-scheme',
        defaultValue: 'light',
        getInitialValueInEffect: true,
    });
    const toggleColorScheme = (value?: ColorScheme) =>
        setColorScheme(value || (colorScheme === 'dark' ? 'light' : 'dark'));

    return (
        <ColorSchemeProvider colorScheme={colorScheme} toggleColorScheme={toggleColorScheme}>
            <MantineProvider theme={{ ...READABLE_COLORS, colorScheme }} withGlobalStyles withNormalizeCSS>
                <App/>
            </MantineProvider>
        </ColorSchemeProvider>
    );
}