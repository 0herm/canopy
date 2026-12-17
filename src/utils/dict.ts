import type { Metadata } from 'next'
import en from '@dictionaries/site/en.json'
import no from '@dictionaries/site/no.json'
import personal from '@dictionaries/personal/en.json'

export type Dict = typeof en

export function getDict(lang: Lang) {
    const text: Dict = lang === 'no' ? no : en
    return { text, personal }
}

export function getMeta(lang: Lang): Metadata {
    const { text } = getDict(lang)
    return {
        metadataBase: new URL(personal.site),
        title: text.meta.title,
        description: text.meta.description,
        alternates: { canonical: lang === 'no' ? '/' : '/en', languages: { no: '/', en: '/en' } },
        openGraph: { type: 'website', title: text.meta.title, description: text.meta.share, images: ['/share.jpg'] },
        twitter: { card: 'summary_large_image' },
    }
}
