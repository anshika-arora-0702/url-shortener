import { randomInt, randomUUID } from "node:crypto";
import { createUrl, getUrlByShortCode, incrementClickCount } from "../repositories/url.repository.js"
import { DatabaseError } from "pg";


export function generateCode(){

    const characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    let s = "";

    for(let i = 0; i < 6  ; i++){
        s= s + characters[randomInt(characters.length)];
    }

    return s;
}

export async function createShortUrl(url: string) {

    
    const id = randomUUID();

    for(let attempt = 1 ; attempt <=5 ; attempt++){

        const shortCode = generateCode();
        const baseUrl = process.env.BASE_URL;

        try{
            const savedUrl = await createUrl(id, url, shortCode);
            return `${baseUrl}${shortCode}`
        }

        catch(error){
            if(error instanceof DatabaseError  
                && error.code === "23505"  
                && error.constraint === "uq_urls_short_code"
            ){
                console.log("Short code collision! Generating another code...")
                continue;
            }

            throw error;
        }

    }

    throw new Error("Unable to generate a unique short code after 5 attempts.");
}

export async function getOriginal(shortCode:string){

    const result = await getUrlByShortCode(shortCode);

    if(result == null){
        return null;
    }

    const updatedUrl = await incrementClickCount(shortCode);
    return updatedUrl;

}