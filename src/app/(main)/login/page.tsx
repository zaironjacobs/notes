import { LoginPage } from '@/page-components/LoginPage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <LoginPage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `Login | ${APP_TITLE}`,
        description: '',
    }
}
