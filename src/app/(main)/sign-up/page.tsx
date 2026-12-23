import { SignUpPage } from '@/page-components/SignUpPage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <SignUpPage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `Sign Up | ${APP_TITLE}`,
        description: '',
    }
}
