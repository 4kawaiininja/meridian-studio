/* ==========================================================================
   Meridian Studio — Content & Case Study Data
   Centralized data layer for easy customization without touching markup.
   ========================================================================== */

window.MERIDIAN_DATA = {
  projects: [
    {
      id: "solaris-audio",
      index: "01",
      title: "Solaris Reference One",
      category: "product",
      categoryLabel: "Product",
      year: "2026",
      client: "Solaris Acoustics",
      role: "Industrial Direction & Web Flagship",
      timeline: "14 Weeks",
      image: "assets/images/work-solaris.jpg",
      imageAlt:
        "Precision-machined matte aluminum and brushed brass desktop speaker resting on a pale travertine plinth",
      excerpt:
        "Hardware launch narrative and interactive product monograph for a precision-milled desktop monitor built to endure decades.",
      summary:
        "Solaris Acoustics commissioned Meridian to unify their flagship desktop monitor's physical storytelling with an ultra-fast web monograph. Rather than flashy gimmicks, we leaned on quiet photography, acoustic measurements, and restrained typographic pacing.",
      challenge:
        "Audiophile hardware launches often overwhelm first-time buyers with dense specification sheets while failing to convey tactile build quality. Solaris needed a flagship site that earned trust with studio engineers and design-conscious listeners alike.",
      approach:
        "We structured the launch around material honesty—anodized aluminum, turned brass, and repairable modules—pairing full-bleed studio imagery with progressive technical documentation and zero-latency navigation.",
      deliverables: [
        "Art Direction",
        "Product Storytelling",
        "Design System",
        "Static Web Flagship",
        "Technical Docs",
      ],
      outcomes: [
        { value: "99/100", label: "Lighthouse performance" },
        { value: "3.4×", label: "Longer session duration" },
        { value: "0.7s", label: "First contentful paint" },
      ],
    },
    {
      id: "forma-pavilion",
      index: "02",
      title: "Forma Gallery Pavilion",
      category: "architecture",
      categoryLabel: "Architecture",
      year: "2026",
      client: "Forma Cultural Foundation",
      role: "Digital Wayfinding & Exhibition Archive",
      timeline: "10 Weeks",
      image: "assets/images/work-forma.jpg",
      imageAlt:
        "Minimalist gallery interior featuring pale oak slats, curved lime-plaster walls, and warm morning sunlight from a skylight",
      excerpt:
        "A calm exhibition index and spatial companion guide built for a contemporary limestone and timber pavilion.",
      summary:
        "For the opening season of Forma Pavilion, we crafted an editorial exhibition portal and mobile visitor companion designed to feel as serene as the building itself—legible in bright gallery daylight and effortless to navigate on foot.",
      challenge:
        "Visitors struggled with cramped PDF brochures and slow booking portals that distracted from the exhibitions. The curatorial team needed a lightweight, maintainable static archive they could update cleanly every season.",
      approach:
        "We introduced a warm, high-contrast reading system grounded in architectural rhythm, tabular exhibition schedules, accessible keyboard navigation, and modular JSON-driven content pages.",
      deliverables: [
        "Digital Identity",
        "Exhibition Archive",
        "Accessibility Audit",
        "Mobile Guide UI",
        "Publishing Workflow",
      ],
      outcomes: [
        { value: "WCAG AA", label: "Verified contrast & keyboard" },
        { value: "42%", label: "Fewer front-desk queries" },
        { value: "120KB", label: "Core page weight" },
      ],
    },
    {
      id: "atelier-monograph",
      index: "03",
      title: "Atelier Paper Monograph",
      category: "identity",
      categoryLabel: "Identity",
      year: "2025",
      client: "Atelier Press",
      role: "Visual Identity & Editorial System",
      timeline: "8 Weeks",
      image: "assets/images/work-atelier.jpg",
      imageAlt:
        "Overhead composition of charcoal linen hardcover monograph, open uncoated paper spread, brass ruler, and cotton paper swatches",
      excerpt:
        "Tactile book architecture, typographic grid guidelines, and a companion digital specimen catalog for an independent press.",
      summary:
        "Atelier Press publishes annual monographs on craft and material culture. Meridian developed a cohesive typographic system bridging sewn hardcover editions and their online sample library, ensuring seamless brand continuity.",
      challenge:
        "Each title in Atelier's catalog felt visually disconnected from the next, weakening series recognition and slowing production cycles whenever a new book entered layout.",
      approach:
        "We built a modular editorial grid, calibrated serif-and-mono pairing, uncoated paper pairing guide, and an open digital reference manual that editors can share directly with printers and contributors.",
      deliverables: [
        "Brand System",
        "Typography Guide",
        "Print Grid Spec",
        "Sample Library",
        "Editorial Docs",
      ],
      outcomes: [
        { value: "38%", label: "Faster issue turnaround" },
        { value: "14", label: "Reusable page templates" },
        { value: "100%", label: "Cross-media token parity" },
      ],
    },
    {
      id: "kestrel-platform",
      index: "04",
      title: "Kestrel Research Notes",
      category: "web",
      categoryLabel: "Web",
      year: "2025",
      client: "Kestrel Labs",
      role: "Design Engineering & Performance Overhaul",
      timeline: "12 Weeks",
      image: "assets/images/work-kestrel.jpg",
      imageAlt:
        "Minimal dark anodized laptop resting on a pale travertine desk beside a stoneware espresso cup in warm daylight",
      excerpt:
        "Zero-framework documentation and engineering journal architected for instant searchability, offline resilience, and long-term clarity.",
      summary:
        "Kestrel Labs publishes open research papers and engineering essays. We migrated their bloated SPA into a razor-sharp static publishing system with automated CI validation, semantic markup, and effortless Git-based authoring.",
      challenge:
        "Heavy client-side bundles caused sluggish mobile loads and poor indexing, while contributors wrestled with fragile build plugins just to publish a new essay.",
      approach:
        "We stripped the stack back to standards-based HTML, modular CSS custom properties, and progressive vanilla JavaScript—backed by automated HTML validation and continuous GitHub Pages deployment.",
      deliverables: [
        "Static Architecture",
        "CSS Token System",
        "CI/CD Pipeline",
        "SEO Foundations",
        "Author Handbook",
      ],
      outcomes: [
        { value: "4.2×", label: "Faster mobile load time" },
        { value: "0", label: "Runtime JS dependencies" },
        { value: "98%", label: "Organic search lift" },
      ],
    },
  ],

  capabilities: [
    {
      id: "strategy",
      index: "01",
      title: "Direction & Strategy",
      duration: "2–3 Weeks",
      description:
        "We align stakeholders around sharp positioning, clear information architecture, and measurable outcomes before a single pixel or line of code is written.",
      deliverables: [
        "Brand & audience positioning",
        "Site map & content hierarchy",
        "Editorial voice & copy framework",
        "Technical architecture plan",
        "Accessibility & SEO baseline",
        "Milestone delivery roadmap",
      ],
    },
    {
      id: "design",
      index: "02",
      title: "Editorial Design Systems",
      duration: "3–5 Weeks",
      description:
        "Thoughtful typographic scales, harmonious color palettes, and reusable component tokens built to stay cohesive across marketing sites, docs, and products.",
      deliverables: [
        "Design tokens (light & dark)",
        "Fluid responsive layout grids",
        "Interactive prototypes",
        "Art direction & imagery specs",
        "Component documentation",
        "WCAG AA contrast verification",
      ],
    },
    {
      id: "engineering",
      index: "03",
      title: "Frontend Engineering",
      duration: "4–6 Weeks",
      description:
        "Clean, maintainable codebases engineered for speed, longevity, and zero unnecessary bloat—whether pure HTML/CSS/JS or modern static frameworks.",
      deliverables: [
        "Semantic HTML5 & ARIA landmarks",
        "Modular CSS architecture",
        "Progressive vanilla JavaScript",
        "Core Web Vitals optimization",
        "Structured metadata & sitemaps",
        "Cross-browser QA testing",
      ],
    },
    {
      id: "launch",
      index: "04",
      title: "Automation & Handoff",
      duration: "1–2 Weeks",
      description:
        "Every engagement ships with clear documentation, automated CI checks, and push-button deployment so your team can iterate confidently from day one.",
      deliverables: [
        "GitHub Pages / CDN setup",
        "CI validation workflows",
        "README & contributor guides",
        "Custom 404 & manifest config",
        "Customization walkthrough",
        "Post-launch review checklist",
      ],
    },
  ],

  testimonials: [
    {
      quote:
        "Meridian brought rare calm to a complex launch. Every detail—from typography to documentation—felt deliberate, fast, and built to outlast trends.",
      author: "Elena Rostova",
      role: "Head of Product, Solaris Acoustics",
    },
    {
      quote:
        "Our curatorial team can update exhibitions in minutes without touching fragile tooling. Visitors consistently remark on how serene the guide feels.",
      author: "Marcus Lindholm",
      role: "Director, Forma Cultural Foundation",
    },
    {
      quote:
        "Replacing our heavy stack with Meridian’s zero-dependency architecture cut load times by more than fourfold and raised our engineering documentation bar.",
      author: "Priya Nair",
      role: "Principal Engineer, Kestrel Labs",
    },
  ],
};
