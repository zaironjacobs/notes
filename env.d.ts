namespace NodeJS {
    interface ProcessEnv {
        // General
        IRON_SESSION_PASSWORD: string

        // MySQL
        MYSQL_HOST: string
        MYSQL_DATABASE: string
        MYSQL_USERNAME: string
        MYSQL_PASSWORD: string

        // Development
        ALLOWED_DEV_ORIGINS: string | undefined
    }
}
