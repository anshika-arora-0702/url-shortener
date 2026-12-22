import { Pool } from "pg";

export const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "url_shortener",
    password: "anshi@0702",
    port: 5432
});

