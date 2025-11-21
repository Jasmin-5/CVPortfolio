"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function Hero() {
    return (
        <section className="relative overflow-hidden py-20 md:py-32">
            {/* Background Elements */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
            <div className="absolute -left-[10%] top-[20%] -z-10 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[100px]" />

            <div className="container mx-auto px-4">
                <div className="flex flex-col-reverse items-center gap-12 md:flex-row md:justify-between">

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="flex flex-col items-center text-center md:items-start md:text-left md:w-1/2"
                    >
                        <div className="mb-4 inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm text-primary">
                            <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
                            Available for new opportunities
                        </div>

                        <h1 className="mb-6 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                            Driving <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Strategic</span> Transformations
                        </h1>

                        <p className="mb-8 max-w-lg text-lg text-muted-foreground sm:text-xl">
                            Seasoned program leadership professional with 13+ years of experience bridging business strategy and technology.
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row">
                            <Button size="lg" asChild>
                                <Link href="/projects">
                                    View Projects <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/resume.pdf" target="_blank">
                                    Download Resume <Download className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>

                    {/* Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="relative md:w-1/2 flex justify-center"
                    >
                        <div className="relative h-64 w-64 overflow-hidden rounded-full border-4 border-white/10 bg-muted shadow-2xl sm:h-80 sm:w-80 md:h-96 md:w-96 lg:h-[500px] lg:w-[500px] lg:rounded-2xl lg:rotate-3 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="/professional_headshot.png"
                                alt="Jasmin Kadiya"
                                fill
                                className="object-cover"
                                priority
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent lg:hidden" />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
