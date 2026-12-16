import { getDict } from '@utils/dict'

export default async function NotFound() {
    const { text } = await getDict()

    return (
        <main id='top'>
            <section className='section'>
                <div className='wrap stack-4'>
                    <p className='t-label muted'>404</p>
                    <h1>{text.notFound.title}</h1>
                    <p>{text.notFound.body}</p>
                    <div className='btn-row'><a className='btn btn--secondary' href='/'>{text.notFound.back}</a></div>
                </div>
            </section>
        </main>
    )
}
