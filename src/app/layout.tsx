import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Gabarito, Figtree, DM_Mono } from 'next/font/google'
import KitScripts from '@components/kit/kitScripts'
import { getDict } from '@utils/dict'

const gabarito = Gabarito({ subsets: ['latin'], variable: '--f-gabarito', display: 'swap' })
const figtree = Figtree({ subsets: ['latin'], variable: '--f-figtree', display: 'swap' })
const dmMono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--f-dm-mono', display: 'swap' })

const styles = [
    'system.css', 'ui/cards.css', 'motion/motion.css', 'backgrounds/backgrounds.css', 'layout/layout.css',
    'icons/icon.css', 'ui/base.css', 'ui/window/fragment.css', 'ui/doc/fragment.css', 'ui/notify/fragment.css',
    'ui/checklist/fragment.css', 'ui/terminal-run/fragment.css', 'diagrams/diagram.css',
]

export async function generateMetadata(): Promise<Metadata> {
    const { text, personal } = await getDict()
    return {
        metadataBase: new URL(personal.site),
        title: text.meta.title,
        description: text.meta.description,
        openGraph: { type: 'website', title: text.meta.title, description: text.meta.share, images: ['/share.jpg'] },
        twitter: { card: 'summary_large_image' },
    }
}

export const viewport: Viewport = {
    themeColor: '#18191b',
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
    const { lang } = await getDict()

    return (
        <html
            lang={lang}
            data-type='software'
            data-radius='sharp'
            data-ground='sand'
            data-buttons='tonal'
            data-motion=''
            className={`${gabarito.variable} ${figtree.variable} ${dmMono.variable}`}
            suppressHydrationWarning
        >
            <head>
                <meta name='site-kind' content='software' />
                <meta name='page-type' content='software' />
                {styles.map((href) => <link key={href} rel='stylesheet' href={`/assets/${href}`} />)}
                <link rel='stylesheet' href='/site.css' />
                <Script id='kit-guards' strategy='beforeInteractive'>
                    {'document.documentElement.classList.add(\'m-enter\',\'mo-js\');setTimeout(()=>document.documentElement.classList.add(\'m-enter-done\'),700);setTimeout(()=>document.documentElement.classList.add(\'mo-safe\'),2500)'}
                </Script>
                <Script src='/assets/backgrounds/backgrounds.js' strategy='beforeInteractive' />
            </head>
            <body>
                {children}
                <KitScripts />
            </body>
        </html>
    )
}
