import { executeQuery } from '@/libs/db'
import { IDBUser, IDBUserCreate } from '@/interfaces/db/user'

export async function createDbUser({ dbUserCreate }: { dbUserCreate: IDBUserCreate }) {
    return await executeQuery<{ affectedRows: number; insertId: number }>({
        sql: `
            INSERT INTO users (first_name, last_name, email, password)
            VALUES (?, ?, ?, ?);
        `,
        params: [dbUserCreate.first_name, dbUserCreate.last_name, dbUserCreate.email, dbUserCreate.password],
    })
}

export async function getDbUser({ id }: { id: number }) {
    const rows = await executeQuery<IDBUser[]>({
        sql: `
            SELECT id, first_name, last_name, email, password
            FROM users
            WHERE id = ?;
        `,
        params: [id],
    })

    return rows[0]
}

export async function getDbUserByEmail({ email }: { email: string }) {
    const rows = await executeQuery<IDBUser[]>({
        sql: `
            SELECT id, first_name, last_name, email, password
            FROM users
            WHERE email = ?;
        `,
        params: [email],
    })

    return rows[0]
}

export async function deleteDbUser({ userId }: { userId: number }) {
    const rows = await executeQuery<{ affectedRows: number }>({
        sql: `
            DELETE
            FROM users
            WHERE id = ?;
        `,
        params: [userId],
    })

    return rows.affectedRows
}
