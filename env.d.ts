namespace NodeJS {
    interface ProcessEnv {
        // General
        IRON_SESSION_PASSWORD: string

        // MySQL
        MYSQL_HOST: string
        MYSQL_DATABASE: string
        MYSQL_USERNAME: string
        MYSQL_PASSWORD: string
        MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL: string | undefined

        // Development
        ALLOWED_DEV_ORIGINS: string | undefined
    }
}
