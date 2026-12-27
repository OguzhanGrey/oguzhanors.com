import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/profile';
import { ScrollToTop } from '@/components/ui/scroll-to-top';

const archivo = Archivo({
    subsets: ['latin', 'latin-ext'],
    display: 'swap',
    axes: ['wdth'],
    variable: '--font-archivo',
});

export const metadata: Metadata = {
    metadataBase: new URL(site.url),
    title: {
        default: `${site.name} | ${site.title}`,
        template: '%s | Oğuzhan Örs',
    },
    description: site.description,
    openGraph: {
        title: `${site.name} | ${site.title}`,
        description: site.description,
        url: site.url,
        siteName: site.name,
        locale: 'en_US',
        type: 'website',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    twitter: {
        title: `${site.name} | ${site.title}`,
        card: 'summary',
    },
    icons: {
        icon: [
            { url: '/favicon.ico?v=4', sizes: '48x48' },
            { url: '/logo.svg?v=4', type: 'image/svg+xml' },
        ],
        apple: '/apple-icon.png?v=4',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
            <body className={`${archivo.variable} font-sans min-h-screen flex flex-col`}>
                {children}
                <ScrollToTop />
            </body>
        </html>
    );
}
