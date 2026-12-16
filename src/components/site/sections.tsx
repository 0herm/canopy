import type { CSSProperties } from 'react'
import { cardPanels, findingsApp, heroWindow, railWindows, schoolWindow } from '@components/mocks'
import type { Dict } from '@utils/dict'

type SectionProps = {
    text: Dict
    mail: string
    links: { github: string, linkedIn: string }
}

const twoPhoneScreens = { '--hm': 2 } as CSSProperties
const cardGround = (i: number) => ({ '--g': `url(/assets/img/card-${i}.webp)`, '--g-sm': `url(/assets/img/card-${i}-sm.webp)` }) as CSSProperties

export function Hero({ text, mail }: SectionProps) {
    const hero = text.hero

    return (
        <section className='hero hero--centred bg-mist' data-enter='' aria-labelledby='hero-h'>
            <div className='wrap'>
                <div className='hero-text'>
                    <div className='hero__c'>
                        <a className='pill' href='#path'><span>{hero.pill}</span><span className='muted'>{hero.pillLink}</span></a>
                        <h1 id='hero-h'>{hero.title}</h1>
                        <p className='hero__lead'>{hero.lead}</p>
                        <div className='btn-row'>
                            <a className='btn btn--primary' href={`mailto:${mail}`}>{text.ui.email}</a>
                            <a className='btn btn--secondary' href='#findings'>{hero.secondary}</a>
                        </div>
                    </div>
                    <div
                        className='hero__window hero__window--ground'
                        role='img'
                        aria-label={hero.window}
                        dangerouslySetInnerHTML={{ __html: heroWindow }}
                    />
                </div>
            </div>
        </section>
    )
}

export function Findings({ text, links }: SectionProps) {
    const findings = text.findings

    return (
        <section className='section' id='findings' aria-labelledby='findings-h'>
            <div className='wrap'>
                <div className='grid grid--top'>
                    <h2 className='span-5' id='findings-h'>{findings.title}</h2>
                    <div className='span-6 start-7 stack-4'>
                        <p>{findings.text}</p>
                        <p><a className='link' href={links.github}>{findings.link}</a></p>
                    </div>
                </div>
                <div className='ui app fill' role='img' aria-label={findings.window} dangerouslySetInnerHTML={{ __html: findingsApp }} />
            </div>
        </section>
    )
}

export function Work({ text }: SectionProps) {
    const work = text.work
    const card = (i: number) => (
        <article className='card card--row span-6'>
            <h3>{work.cards[i].title}</h3>
            <p>{work.cards[i].text}</p>
            <div className='panel panel--flush' style={cardGround(i)} dangerouslySetInnerHTML={{ __html: cardPanels[i] }} />
        </article>
    )

    return (
        <section className='section g2' id='work' style={twoPhoneScreens} aria-labelledby='work-h'>
            <div className='wrap'>
                <div className='group'>
                    <div className='section-head'>
                        <h2 id='work-h'>{work.title} <span className='muted'>{work.titleMuted}</span></h2>
                    </div>
                    <div className='grid'>{card(0)}{card(1)}</div>
                </div>
                <div className='grid'>{card(2)}{card(3)}</div>
            </div>
        </section>
    )
}

export function School({ text }: SectionProps) {
    const school = text.school

    return (
        <section className='section' id='school' aria-labelledby='school-h'>
            <div className='wrap'>
                <div className='section-head'>
                    <h2 id='school-h'>{school.title}</h2>
                    <p>{school.text}</p>
                </div>
                <div className='grid grid--top fill'>
                    <div className='span-6'>
                        <ul className='rows'>
                            {school.rows.map((row) => (
                                <li key={row.code}>
                                    <span className='rows__name'>{row.name}</span>
                                    <p>{row.text}</p>
                                    <span className='rows__value'>{row.code}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div
                        className='frame frame--fill span-6 start-7'
                        role='img'
                        aria-label={school.window}
                        dangerouslySetInnerHTML={{ __html: schoolWindow }}
                    />
                </div>
            </div>
        </section>
    )
}

export function Path({ text, links }: SectionProps) {
    const path = text.path

    return (
        <section
            className='section ground-surface'
            id='path'
            data-moment='iris-opens'
            data-moment-opts='{"from": "base"}'
            aria-labelledby='path-h'
        >
            <div className='wrap'>
                <div className='section-head section-head--row'>
                    <div><h2 id='path-h'>{path.title}</h2></div>
                    <a className='link' href={links.linkedIn}>{path.link}</a>
                </div>
                <ol className='grid rail'>
                    {path.entries.map((entry, i) => (
                        <li key={entry.title} className={entry.current ? 'span-3 is-now' : 'span-3'}>
                            <div className='panel mini' role='img' aria-label={entry.window} dangerouslySetInnerHTML={{ __html: railWindows[i] }} />
                            <div className='rail__mark' aria-hidden='true' />
                            <p className={entry.current ? 't-label rail__when' : 't-label muted'}>{entry.when}</p>
                            <h3 className='t-card'>{entry.title}</h3>
                            <ul>{entry.points.map((point) => <li key={point}>{point}</li>)}</ul>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
