import { z } from "zod";

export const createUrlSchema = z.object({
    url: z.url()
});

export type CreateUrlRequest = z.infer<typeof createUrlSchema>;