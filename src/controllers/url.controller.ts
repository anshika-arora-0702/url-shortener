import type { Request, Response } from "express";
import { createUrlSchema } from "../validators/url.validator.js";
import { createShortUrl, getOriginal } from "../services/url.service.js";

export const createUrlController = async (req:Request, res:Response) =>{

    const result = createUrlSchema.safeParse(req.body);
    
    if(result.success){
        console.log(result.data.url);
        const savedUrl = await createShortUrl(result.data.url);
        return res.status(201).json({
            message: "URL created successfully",
            shortUrl: savedUrl
        });
    }
    else{
        return res.status(400).json({
            message: "Invalid request",
            errors: result.error.issues
        });
    }

}

export const getOriginalController = async (req:Request, res: Response) => {

    const shortCode = String(req.params.shortCode);
    const originalCode = await getOriginal(shortCode);

    if(originalCode == null){
        return res.status(404).json({
            message: "Short URL not found"
        });
    }
    
    return res.redirect(302, originalCode.original_url);
}

