import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Eric Bernal — Azure Data Engineer",",
  author: "Eric Bernal",
  description:
  "Azure Data Engineer specialized in Databricks, API Management, CI/CD pipelines and enterprise cloud integrations.",
  lang: "en",
  siteLogo: "/alejandro-small.jpg",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Twitter", href: "https://github.com/immois/astro-zen" },
    { text: "LinkedIn", href: "linkedin.com/in/eric-bernal-06b835218" },
    { text: "Github", href: "https://github.com/MADPROFESSO" },
    { text: "Youtube", href: "https://github.com/immois/astro-zen" },
    { text: "Dribbble", href: "https://github.com/immois/astro-zen" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Eric Bernal",
    specialty: "Azure Data Engineer | Databricks | API Management | AI Solutions",
    summary:
      "Cloud and Data Engineer focused on Azure integrations, Databricks pipelines, API Management, DevOps automation and AI-driven enterprise solutions.",
    email: "eric.campl19@gmail.com",
  },
  experience: [
    {
      company: "Capgemini",
      position: "Azure Data Engineer"",
      startDate: "May 2024",
      endDate: "Present",
      summary:[
  "Designed and implemented Azure API Management integrations for enterprise APIs using Named Values and Azure Key Vault.",
  "Developed CI/CD pipelines for APIM deployments using Azure DevOps YAML pipelines.",
  "Built Databricks ingestion frameworks handling incremental and full SAP ECC data loads using Delta Lake.",
],
    },
    {
      company: "ION Financiera",
      position: "Medium Data Engineer",
      startDate: "Aug 2021",
      endDate: "Dec 2023",
      summary: [ [
    "Designed and executed data strategies to support fully digital financial solutions and improve organizational analytical maturity.",
    "Led cross-functional collaboration across data engineering, analytics and machine learning initiatives to scale data-driven products and decision-making.",
    "Developed modern cloud-based data infrastructure on AWS to centralize and process enterprise data using next-generation Data Lake architectures.",
    "Built and maintained Data Lakehouse pipelines using PySpark, Delta Lake and Databricks to deliver analytics-ready datasets.",
    "Implemented serverless BI solutions using AWS Athena to optimize data consumption costs and improve scalability.",
    "Supported experimentation, analytics and machine learning workflows by creating reliable and scalable data platforms.",
  ],
    {
      company: "Nilsen",
      position: "Data Scientist",
      startDate: "Jun 2018",
      endDate: "Oct 2022",
      summary:
        "Work to optimize our audit data requests by enhancing current methods and/or converting legacy programs to current technology.",
    },
  ],
  projects: [
    {
      name: "Spotifu Music",
      summary: "A music streaming app that emulates Spotify's core features.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/spotifu.png",
    },
    {
      name: "Shopp App",
      summary: "An e-commerce platform that replicates Shopify's key features.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/shopify-clon.png",
    },
    {
      name: "ClonTagram",
      summary: "A social network that replicates the features of Instagram",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
    },
  ],
  about: {
    description: `
      Hi, I’m Alejandro Múnez, a passionate Mobile and Web Developer with a knack for crafting seamless digital experiences. With a strong background in both Android and iOS development, as well as front-end web technologies, I thrive in the intersection where creativity meets technology.

      Over the years, I’ve honed my skills in building robust, user-friendly applications that not only meet the needs of users but also push the boundaries of what’s possible. My projects range from innovative mobile applications to responsive web designs, all with a focus on performance, security, and scalability.
    `,
    image: "/alejandro-big.jpg",
  },
};

// #5755ff
