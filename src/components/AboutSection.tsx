"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { motion } from "framer-motion"

const skills = {
    technical: ["HTML5", "CSS3", "JavaScript", "PHP", "React", "Next.js", "Tailwind CSS", "WordPress"],
    tools: ["Adobe Photoshop", "Cloudflare", "Jira", "SonarQube", "Google Search Console"],
    core: ["Project Management", "SEO", "Schema Markup", "API Integration", "Performance Optimization"],
}

const experience = [
    {
        role: "Team Lead I DX",
        company: "Milestone Internet Marketing, Pvt. Ltd.",
        period: "Apr 2021 - Present",
        description: "Led end-to-end web development initiatives, managed API integrations, and streamlined customer support operations.",
    },
    {
        role: "Frontend Web Developer",
        company: "Milestone Internet Marketing, Pvt. Ltd.",
        period: "Apr 2012 - Mar 2021",
        description: "Delivered pixel-perfect interfaces, implemented UI/UX improvements, and contributed to R&D.",
    },
    {
        role: "Junior PHP Developer Trainee",
        company: "PlusAim Education",
        period: "Oct 2011 - Jan 2012",
        description: "Trained in Core PHP and assisted in dynamic website development.",
    },
]

export function AboutSection() {
    return (
        <section id="about" className="py-20">
            <div className="container mx-auto px-4">
                <div className="grid gap-12 md:grid-cols-2">

                    {/* Skills Column */}
                    <div>
                        <h2 className="mb-8 text-3xl font-bold tracking-tight">Technical Expertise</h2>
                        <div className="space-y-8">
                            <div>
                                <h3 className="mb-4 text-lg font-semibold text-primary">Languages & Frameworks</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.technical.map((skill) => (
                                        <Badge key={skill} variant="secondary">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="mb-4 text-lg font-semibold text-primary">Tools & Platforms</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.tools.map((skill) => (
                                        <Badge key={skill} variant="outline">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="mb-4 text-lg font-semibold text-primary">Core Competencies</h3>
                                <div className="flex flex-wrap gap-2">
                                    {skills.core.map((skill) => (
                                        <Badge key={skill} variant="default">{skill}</Badge>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Experience Column */}
                    <div>
                        <h2 className="mb-8 text-3xl font-bold tracking-tight">Professional Experience</h2>
                        <div className="space-y-8 border-l-2 border-primary/20 pl-8 relative">
                            {experience.map((job, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative"
                                >
                                    <span className="absolute -left-[41px] top-1 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                                    <h3 className="text-xl font-bold">{job.role}</h3>
                                    <p className="text-sm text-primary mb-2">{job.company} | {job.period}</p>
                                    <p className="text-muted-foreground">{job.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
