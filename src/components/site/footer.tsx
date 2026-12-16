import type { Dict } from '@utils/dict'

type FooterProps = {
    text: Dict
    mail: string
    links: { github: string, linkedIn: string }
    name: string
}

export default function Footer({ text, mail, links, name }: FooterProps) {
    const footer = text.footer

    return (
        <footer className='footer closing footer--dark ground-inverse' id='contact' aria-labelledby='close-h'>
            <div className='wrap'>
                <div className='closing__cta close--word'>
                    <div className='section-head--split'>
                        <div>
                            <h2 id='close-h'>{text.close.title}</h2>
                            <p className='t-lead'>{text.close.lead}</p>
                        </div>
                        <a className='btn btn--primary' href={`mailto:${mail}`}>
                            {text.ui.email}
                            <svg className='m-arrow' viewBox='0 0 12 12' aria-hidden='true'>
                                <path className='m-arrow__stem' d='M1 6h8' />
                                <path className='m-arrow__head' d='M4.5 2.5 8 6l-3.5 3.5' />
                            </svg>
                        </a>
                    </div>
                    <p className='close__word' aria-hidden='true'>{name}</p>
                </div>
                <div className='closing__links'>
                    <div className='grid'>
                        <div className='span-4 stack-4'>
                            <a className='nav__logo' href='#top'><span className='mark' data-mark='stack' aria-hidden='true' />{name}</a>
                        </div>
                        {footer.columns.map((column) => (
                            <div key={column.title} className='span-2 footer__col'>
                                <h3>{column.title}</h3>
                                <ul>{column.links.map((link) => <li key={link.label}><a href={link.href}>{link.label}</a></li>)}</ul>
                            </div>
                        ))}
                        <div className='span-2 footer__col'>
                            <h3>{footer.contact}</h3>
                            <ul>
                                <li><a href={links.github}>GitHub</a></li>
                                <li><a href={links.linkedIn}>LinkedIn</a></li>
                            </ul>
                        </div>
                    </div>
                    <div className='footer__legal'>
                        <span>&copy; {new Date().getFullYear()} {name} &nbsp; {footer.trademarks}</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
