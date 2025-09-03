import { Pool } from "pg";

export const connections = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: '1234',
    database: 'catalogo-bd'
})

