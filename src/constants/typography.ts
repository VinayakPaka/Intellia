// Typography system for Intellia app - Fixed for Android
import { TextStyle } from 'react-native';

export const fontSizes = {
    xs: 10,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 18,
    '2xl': 20,
    '3xl': 24,
    '4xl': 30,
    '5xl': 36,
    '6xl': 48,
};

export const typography: { [key: string]: TextStyle } = {
    // Headings
    h1: {
        fontSize: 36,
        fontWeight: '700',
        lineHeight: 45,
    },
    h2: {
        fontSize: 30,
        fontWeight: '700',
        lineHeight: 38,
    },
    h3: {
        fontSize: 24,
        fontWeight: '600',
        lineHeight: 30,
    },
    h4: {
        fontSize: 20,
        fontWeight: '600',
        lineHeight: 30,
    },
    h5: {
        fontSize: 18,
        fontWeight: '600',
        lineHeight: 27,
    },
    // Body text
    bodyLarge: {
        fontSize: 16,
        fontWeight: '400',
        lineHeight: 28,
    },
    body: {
        fontSize: 14,
        fontWeight: '400',
        lineHeight: 24,
    },
    bodySmall: {
        fontSize: 12,
        fontWeight: '400',
        lineHeight: 21,
    },
    // Labels
    label: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
    },
    labelSmall: {
        fontSize: 12,
        fontWeight: '500',
        lineHeight: 18,
    },
    // Caption
    caption: {
        fontSize: 10,
        fontWeight: '400',
        lineHeight: 15,
    },
    // Button text
    button: {
        fontSize: 16,
        fontWeight: '600',
        lineHeight: 24,
    },
    buttonSmall: {
        fontSize: 14,
        fontWeight: '500',
        lineHeight: 21,
    },
};

export default typography;
