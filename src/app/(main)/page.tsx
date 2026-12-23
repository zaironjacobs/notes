import { HomePage } from '@/page-components/HomePage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <HomePage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `Home | ${APP_TITLE}`,
        description: '',
    }
}
