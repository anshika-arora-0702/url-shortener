import { z } from "zod";

export const createUrlSchema = z.object({
    url: z.url()
        .trim()
        .max(2048, "URL can't exceed 4000 chars")

        .refine((value) => {

            try {
                const parsedUrl = new URL(value);

                return (
                    parsedUrl.protocol === "http:" ||
                    parsedUrl.protocol === "https:"
                );
            } 

            catch {
                return false;
            }

        }, {
            message: "Only HTTP and HTTPS URLs are allowed"
        })

        .refine((value) => {

            try {
                const parsedUrl = new URL(value);

                return !parsedUrl.username && !parsedUrl.password;
            } 

            catch {
                return false;
            }
            
        }, {
            message: "URLs containing credentials are not allowed"
        })

});

export type CreateUrlRequest = z.infer<typeof createUrlSchema>;