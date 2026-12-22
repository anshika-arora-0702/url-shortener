import { pool } from "../config/database.js";

export async function createUrl(id:string, originalUrl:string, shortCode:string){

    const result = await pool.query(
        `INSERT INTO urls (id, original_url, short_code)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [id, originalUrl, shortCode]
    );
    
    return result.rows[0];
}

export async function getUrlByShortCode(shortCode: string){
    
    const result = await pool.query(
        `SELECT * FROM urls
        WHERE short_code = $1`,
        [shortCode]
    );

    return result.rows[0] ?? null;
}

export async function incrementClickCount(shortCode: string){

    const result = await pool.query(
        `UPDATE urls
         SET click_count = click_count + 1
         WHERE short_code = $1
         RETURNING *`,
        [shortCode]
    );

    return result.rows[0] ?? null;

}