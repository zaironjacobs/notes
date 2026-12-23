import { NotePage } from '@/page-components/NotePage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <NotePage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `My Note | ${APP_TITLE}`,
        description: '',
    }
}
