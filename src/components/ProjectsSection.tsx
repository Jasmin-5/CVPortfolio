"use client"

import * as React from "react"
import { motion } from "framer-motion"
import { ProjectCard } from "@/components/ProjectCard"
import { projects, categories } from "@/lib/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ProjectsSection() {
    const [activeCategory, setActiveCategory] = React.useState("All")

    const filteredProjects = projects.filter(
        (project) => activeCategory === "All" || project.category === activeCategory
    )

    return (
        <section id="projects" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Featured Projects
                    </h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        A selection of projects demonstrating expertise in web development, SEO, and strategic transformation.
                    </p>
                </div>

                <div className="mb-10 flex flex-wrap justify-center gap-2">
                    {categories.map((category) => (
                        <Button
                            key={category}
                            variant={activeCategory === category ? "default" : "ghost"}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "rounded-full",
                                activeCategory === category ? "" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
