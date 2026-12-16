'use client'

import { setCookie } from '@utils/cookies'

type LangToggleProps = {
    lang: Lang
    label: string
    text: string
}

export default function LangToggle({ lang, label, text }: LangToggleProps) {
    function handleClick() {
        setCookie('lang', lang === 'no' ? 'en' : 'no', 365)
        window.location.reload()
    }

    return (
        <button type='button' className='nav__link nav__lang' onClick={handleClick} aria-label={label}>
            {text}
        </button>
    )
}
