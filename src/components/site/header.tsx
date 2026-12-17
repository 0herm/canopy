import { navCardWindow } from '@components/mocks'
import type { Dict } from '@utils/dict'

type HeaderProps = {
    lang: Lang
    text: Dict
    mail: string
    github: string
    name: string
}

export default function Header({ lang, text, mail, github, name }: HeaderProps) {
    const nav = text.nav

    return (
        <header className='nav'>
            <div className='wrap nav__bar'>
                <a className='skip-link' href='#top'>{text.ui.skip}</a>
                <a className='nav__logo' href='#top'><span className='mark' data-mark='stack' aria-hidden='true' />{name}</a>
                <nav className='nav__links' aria-label={lang === 'no' ? 'Hovedmeny' : 'Main'}>
                    <div className='nav__item'>
                        <a className='nav__link' href='#work'>
                            {nav.work}{' '}
                            <svg className='chev' viewBox='0 0 12 12' aria-hidden='true'>
                                <path d='M3 4.5l3 3 3-3' fill='none' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round' />
                            </svg>
                        </a>
                        <div className='nav__menu'>
                            <div className='wrap grid'>
                                {nav.groups.map((group) => (
                                    <div key={group.label} className='menu-col span-3'>
                                        <p className='t-label'>{group.label}</p>
                                        {group.items.map((item) => (
                                            <a key={item.label} href={item.href}>{item.label}<span>{item.sub}</span></a>
                                        ))}
                                    </div>
                                ))}
                                <a className='menu-card span-3 start-10' href='#path'>
                                    <div className='panel mini' aria-hidden='true' dangerouslySetInnerHTML={{ __html: navCardWindow }} />
                                    <span className='t-card'>{nav.card.title}</span>
                                    <span className='t-small muted'>{nav.card.sub}</span>
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className='nav__item'><a className='nav__link' href='#findings'>{nav.pentesting}</a></div>
                    <div className='nav__item'><a className='nav__link' href='#school'>{nav.courses}</a></div>
                    <div className='nav__item'><a className='nav__link' href='#path'>{nav.experience}</a></div>
                </nav>
                <div className='nav__actions'>
                    <a className='nav__link nav__lang' href={lang === 'no' ? '/en' : '/'} hrefLang={lang === 'no' ? 'en' : 'no'} aria-label={text.ui.switchLanguage}>{text.ui.language}</a>
                    <a className='nav__link' href={github}>{text.ui.github}</a>
                    <a className='btn btn--primary' href={`mailto:${mail}`}>{text.ui.email}</a>
                </div>
                <button className='nav__toggle' type='button' aria-expanded='false' aria-label={text.ui.menu}>
                    <svg width='18' height='18' viewBox='0 0 18 18' aria-hidden='true'>
                        <path d='M2 5h14M2 13h14' stroke='currentColor' strokeWidth='1.6' strokeLinecap='round' />
                    </svg>
                </button>
            </div>
        </header>
    )
}
