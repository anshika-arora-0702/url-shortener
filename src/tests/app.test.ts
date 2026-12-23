import "dotenv/config";
import { getUrlByShortCode } from "../repositories/url.repository.js";

import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "../app.js";


describe("GET /", () => {

    it("should return 200", async () => {
        const response = await request(app).get("/");
        expect(response.status).toBe(200);
    });

    it("should return the correct message", async () => {
        const response = await request(app).get("/");
        expect(response.body.message).toBe("URL Shortener API is running!");
    });

    it("should return JSON content", async () => {
        const response = await request(app).get("/");
        expect(response.headers["content-type"]).toContain("application/json");
    });

});

describe("POST /api/urls", () => {

    it("should create a short Url", async () => {
        const response = await request(app).post("/api/urls").send({url:"https://www.google.com"});
        expect(response.status).toBe(201);
        expect(response.body.shortUrl.original_url).toBe("https://www.google.com");
        expect(response.body.shortUrl.short_code).toHaveLength(6);
        expect(response.body.shortUrl.short_url).toContain(response.body.shortUrl.short_code);
    });

    it("should reject an invalid URL", async () => {
        const response = await request(app).post("/api/urls").send({url:"not-a-valid-url"});
        expect(response.status).toBe(400);
    });

    it("should reject a missing URL", async () => {
        const response = await request(app).post("/api/urls").send({url:""});
        expect(response.status).toBe(400);
    });

    it("should reject unsupported URL protocols", async () => {
        const response = await request(app).post("/api/urls").send({url:"ftp://example.com"});
        expect(response.status).toBe(400);
    });

});

describe("GET /:shortcode", () => {

    it("should redirect to the original URL", async () => {
        const createResponse = await request(app).post("/api/urls").send({url: "https://www.google.com"});
        const shortCode = createResponse.body.shortUrl.short_code;
        expect(createResponse.body.shortUrl.click_count).toBe(0);
        
        const redirectResponse = await request(app).get(`/${shortCode}`).redirects(0);
        expect(redirectResponse.status).toBe(302);
        expect(redirectResponse.headers.location).toBe("https://www.google.com");
        
    });

    it("should return 404 for a non-existent short code", async () => {

        const response = await request(app).get("/abc123");
        expect(response.status).toBe(404);
        
    });

    it("should increment click count after redirect"), async() => {
        const createResponse = await request(app).post("/api/urls").send({url: "https://www.google.com"});
        const shortCode = createResponse.body.shortUrl.short_code;

        await request(app).get(`/${shortCode}`).redirects(0);
        const urlRecord = await getUrlByShortCode(shortCode);
        expect(urlRecord?.click_count).toBe(1);

    }

});