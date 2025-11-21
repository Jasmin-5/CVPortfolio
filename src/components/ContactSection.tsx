"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Mail, MapPin, Phone } from "lucide-react"

export function ContactSection() {
    return (
        <section id="contact" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="mb-12 text-center">
                    <h2 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                        Get in Touch
                    </h2>
                    <p className="mx-auto max-w-2xl text-muted-foreground">
                        Ready to start your next project? Contact me for a consultation or schedule a meeting.
                    </p>
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <Card>
                            <CardHeader>
                                <CardTitle>Contact Information</CardTitle>
                                <CardDescription>Feel free to reach out through any of these channels.</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex items-center space-x-4">
                                    <Mail className="h-5 w-5 text-primary" />
                                    <a href="mailto:jaskesari32@gmail.com" className="text-sm hover:text-primary transition-colors">
                                        jaskesari32@gmail.com
                                    </a>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <Phone className="h-5 w-5 text-primary" />
                                    <a href="tel:9428551850" className="text-sm hover:text-primary transition-colors">
                                        9428551850
                                    </a>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <MapPin className="h-5 w-5 text-primary" />
                                    <span className="text-sm">Ahmedabad, Gujarat</span>
                                </div>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>Schedule a Call</CardTitle>
                                <CardDescription>Book a time directly on my calendar.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Button className="w-full sm:w-auto" asChild>
                                    <a href="https://calendly.com" target="_blank" rel="noopener noreferrer">
                                        <Calendar className="mr-2 h-4 w-4" />
                                        Book a Meeting
                                    </a>
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Contact Form */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Send a Message</CardTitle>
                            <CardDescription>I'll get back to you as soon as possible.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Name</label>
                                        <Input id="name" placeholder="John Doe" />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Email</label>
                                        <Input id="email" placeholder="john@example.com" type="email" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Subject</label>
                                    <Input id="subject" placeholder="Project Inquiry" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Message</label>
                                    <Textarea id="message" placeholder="Tell me about your project..." />
                                </div>
                                <Button type="submit" className="w-full">Send Message</Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    )
}
