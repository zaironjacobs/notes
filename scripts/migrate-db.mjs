import path from 'node:path'
import dotenv from 'dotenv'
import mysql from 'mysql2/promise'

const envPath = path.resolve(process.cwd(), '.env.local')
dotenv.config({ path: envPath, quiet: true })

let allowPublicKeyRetrieval = false
if (process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL) {
    allowPublicKeyRetrieval = process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL.toLowerCase() === 'true'
}

const conn = await mysql.createConnection({
    host: process.env.MYSQL_HOST,
    database: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USERNAME,
    password: process.env.MYSQL_PASSWORD,
    allowPublicKeyRetrieval,
})

export async function executeQuery(sql, params) {
    const [rows] = await conn.execute(sql, params)
    return rows
}

const migrate = async () => {
    try {
        await executeQuery(`
            CREATE TABLE IF NOT EXISTS users
            (
                id         INT          AUTO_INCREMENT PRIMARY KEY,
                first_name VARCHAR(30)  NOT NULL,
                last_name  VARCHAR(30)  NOT NULL,
                email      VARCHAR(30)  NOT NULL UNIQUE,
                password   VARCHAR(128) NOT NULL,
                created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6)
            );
        `)

        await executeQuery(`
            CREATE TABLE IF NOT EXISTS notes
            (
                id         INT          AUTO_INCREMENT PRIMARY KEY,
                name       VARCHAR(30)  NOT NULL,
                content    MEDIUMTEXT   NULL,
                user_id    INT  NOT NULL,
                created_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
                updated_at TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6),
                CONSTRAINT fk_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
            );
        `)

        console.log('Migration ran successfully')
    } catch (e) {
        console.error('Migration error')
        console.error(e)
        process.exit(1)
    } finally {
        await conn.end()
    }
}

migrate().then(() => process.exit())
