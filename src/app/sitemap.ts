import { MetadataRoute } from "next";
import { projects } from "@/lib/data";
import fs from "fs";
import path from "path";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://jasmin-kadiya.vercel.app"; // Replace with actual domain

    // Static pages
    const routes = [
        "",
        "/about",
        "/projects",
        "/services",
        "/contact",
        "/blog",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: route === "" ? 1 : 0.8,
    }));

    // Dynamic Project pages (if we had them implemented as dynamic routes)
    // For now, projects link to /projects/slug, but we haven't implemented that page yet.
    // Assuming we will:
    const projectRoutes = projects.map((project) => ({
        url: `${baseUrl}${project.link}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // Blog posts
    const contentDir = path.join(process.cwd(), "src/content");
    let blogRoutes: MetadataRoute.Sitemap = [];

    if (fs.existsSync(contentDir)) {
        const files = fs.readdirSync(contentDir);
        blogRoutes = files.map((file) => ({
            url: `${baseUrl}/blog/${file.replace(".mdx", "")}`,
            lastModified: new Date(),
            changeFrequency: "weekly" as const,
            priority: 0.6,
        }));
    }

    return [...routes, ...projectRoutes, ...blogRoutes];
}
