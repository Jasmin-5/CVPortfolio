import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { MDXRemote } from "next-mdx-remote/rsc"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export async function generateStaticParams() {
    const contentDir = path.join(process.cwd(), "src/content")
    if (!fs.existsSync(contentDir)) return []

    const files = fs.readdirSync(contentDir)
    return files.map((filename) => ({
        slug: filename.replace(".mdx", ""),
    }))
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const contentDir = path.join(process.cwd(), "src/content")
    const filePath = path.join(contentDir, `${slug}.mdx`)

    if (!fs.existsSync(filePath)) {
        return <div>Post not found</div>
    }

    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { content, data } = matter(fileContent)

    return (
        <article className="container mx-auto max-w-3xl px-4 py-20">
            <Button variant="ghost" asChild className="mb-8 pl-0 hover:pl-2 transition-all">
                <Link href="/blog">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Blog
                </Link>
            </Button>

            <div className="mb-8">
                <div className="mb-4 flex items-center gap-4 text-sm text-muted-foreground">
                    <time dateTime={data.date}>{data.date}</time>
                    <span>•</span>
                    <span>{data.readTime || "5 min read"}</span>
                </div>
                <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl">{data.title}</h1>
                <div className="flex flex-wrap gap-2">
                    {data.tags?.map((tag: string) => (
                        <Badge key={tag} variant="secondary">
                            {tag}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="prose prose-invert max-w-none">
                <MDXRemote source={content} />
            </div>
        </article>
    )
}
