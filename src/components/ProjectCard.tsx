import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface Project {
    id: string
    title: string
    description: string
    image: string
    tags: string[]
    category: string
    link: string
}

interface ProjectCardProps {
    project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-card text-card-foreground shadow-sm transition-all hover:shadow-md hover:border-primary/50">
            <div className="relative aspect-video overflow-hidden">
                <div className="absolute inset-0 bg-muted/50" />
                {/* Placeholder for image if not exists, or use actual image */}
                {/* <Image
          src={project.image}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        /> */}
                <div className="flex h-full items-center justify-center bg-secondary/20 text-muted-foreground">
                    <span className="text-sm font-medium">Image Placeholder</span>
                </div>
            </div>
            <div className="p-6">
                <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-primary">{project.category}</span>
                </div>
                <h3 className="mb-2 text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                    {project.title}
                </h3>
                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-flex items-center rounded-full border border-transparent bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/80"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                    <Link href={project.link}>
                        View Details <ArrowUpRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </div>
    )
}
