import Home from '@components/site/home'
import { getMeta } from '@utils/dict'

export const metadata = getMeta('en')

export default function Page() {
    return <Home lang='en' />
}
