import { cookies } from 'next/headers'
import en from '@dictionaries/site/en.json'
import no from '@dictionaries/site/no.json'
import personal from '@dictionaries/personal/en.json'

export type Dict = typeof en

export async function getDict() {
    const lang: Lang = (await cookies()).get('lang')?.value === 'en' ? 'en' : 'no'
    const text: Dict = lang === 'no' ? no : en
    return { lang, text, personal }
}
