import { NotFoundPage } from '@/page-components/NotFoundPage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <NotFoundPage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `Page Not Found | ${APP_TITLE}`,
        description: '',
    }
}
