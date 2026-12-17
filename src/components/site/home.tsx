import Header from '@components/site/header'
import Footer from '@components/site/footer'
import { Findings, Hero, Path, School, Work } from '@components/site/sections'
import { getDict } from '@utils/dict'

export default function Home({ lang }: { lang: Lang }) {
    const { text, personal } = getDict(lang)
    const props = { text, mail: personal.mail, links: personal.links }

    return (
        <div lang={lang} style={{ display: 'contents' }}>
            <Header lang={lang} text={text} mail={personal.mail} github={personal.links.github} name={personal.name} />
            <main id='top'>
                <Hero {...props} />
                <Findings {...props} />
                <Work {...props} />
                <School {...props} />
                <Path {...props} />
            </main>
            <Footer {...props} name={personal.name} />
        </div>
    )
}
