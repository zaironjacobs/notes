import { NotesPage } from '@/page-components/NotesPage'
import { Metadata } from 'next'
import { APP_TITLE } from '@/constants'

const DefaultExportPage = () => <NotesPage />

export default DefaultExportPage

export function generateMetadata(): Metadata {
    return {
        title: `My Notes | ${APP_TITLE}`,
        description: '',
    }
}
