import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import fs from "fs"
import path from "path"
import matter from "gray-matter"

async function getPosts() {
    const contentDir = path.join(process.cwd(), "src/content")
    if (!fs.existsSync(contentDir)) {
        return []
    }
    const files = fs.readdirSync(contentDir)

    const posts = files.map((filename) => {
        const fileContent = fs.readFileSync(path.join(contentDir, filename), "utf-8")
        const { data } = matter(fileContent)
        return {
            slug: filename.replace(".mdx", ""),
            title: data.title,
            date: data.date,
            description: data.description,
            tags: data.tags || [],
        }
    })

    return posts
}

export default async function BlogPage() {
    const posts = await getPosts()

    return (
        <div className="container mx-auto px-4 py-20">
            <div className="mb-12 text-center">
                <h1 className="mb-4 text-4xl font-bold tracking-tight">Blog</h1>
                <p className="text-muted-foreground">Thoughts on web development, leadership, and technology.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <Link key={post.slug} href={`/blog/${post.slug}`}>
                        <Card className="h-full transition-colors hover:bg-muted/50">
                            <CardHeader>
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs text-muted-foreground">{post.date}</span>
                                </div>
                                <CardTitle className="line-clamp-2">{post.title}</CardTitle>
                                <CardDescription className="line-clamp-3">{post.description}</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag: string) => (
                                        <Badge key={tag} variant="secondary" className="text-xs">
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    )
}
