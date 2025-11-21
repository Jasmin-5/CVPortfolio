export function JsonLd() {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        "name": "Jasmin Kadiya",
        "url": "https://jasmin-kadiya.vercel.app",
        "sameAs": [
            "https://www.linkedin.com/in/jasmin-kadiya-12009740",
            "https://github.com"
        ],
        "jobTitle": "Program Leadership Professional & Web Developer",
        "worksFor": {
            "@type": "Organization",
            "name": "Milestone Internet Marketing"
        },
        "description": "Seasoned program leadership professional with 13+ years of experience driving strategic transformations across automotive, healthcare, and finance sectors."
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    )
}
