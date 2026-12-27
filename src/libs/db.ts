import mysql, { ExecuteValues, FieldPacket, PoolOptions, QueryResult } from 'mysql2/promise'

let allowPublicKeyRetrieval = false
if (process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL) {
    allowPublicKeyRetrieval = process.env.MYSQL_ALLOW_PUBLIC_KEY_RETRIEVAL.toLowerCase() === 'true'
}

const config: PoolOptions = {
    host: process.env.MYSQL_HOST,
    database: process.env.MYSQL_DATABASE,
    user: process.env.MYSQL_USERNAME,
    password: process.env.MYSQL_PASSWORD,
    waitForConnections: true,
    connectionLimit: 10,
    allowPublicKeyRetrieval,
}

const pool = mysql.createPool(config)

export async function executeQuery<T>({ sql, params }: { sql: string; params?: ExecuteValues }) {
    const conn = await pool.getConnection()

    let result: [QueryResult, FieldPacket[]]
    try {
        result = await conn.execute(sql, params)
    } catch (error) {
        console.error(error)
        throw error
    } finally {
        conn.release()
    }

    return result[0] as T
}
