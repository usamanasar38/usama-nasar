import type { Certification } from "@/features/portfolio/types/certifications";

/** Newest first. Add credentialURL when a public verification link exists. */
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Build DeepSearch in TypeScript",
    issuer: "AI Hero",
    issuerIconName: "aihero",
    issueDate: "2025-07-27",
    credentialID: "",
    description:
      "Cohort-based training on semantic search, LLM observability, eval-driven agent architecture, modern Next.js backend infrastructure, and AI system metrics and optimisation.",
  },
  {
    title: "Introduction to Databases for Back-End Development",
    issuer: "Meta",
    issuerIconName: "meta",
    issueDate: "2025-05",
    credentialID: "DP9F5R28BUPJ",
    credentialURL:
      "https://www.coursera.org/account/accomplishments/verify/DP9F5R28BUPJ",
  },
  {
    title: "Programming in Python",
    issuer: "Meta",
    issuerIconName: "meta",
    issueDate: "2025-05",
    credentialID: "9UPTO2NNVWNK",
    credentialURL:
      "https://www.coursera.org/account/accomplishments/records/9UPTO2NNVWNK",
  },
  {
    title: "Version Control",
    issuer: "Meta",
    issuerIconName: "meta",
    issueDate: "2025-05",
    credentialID: "TWUJFQ53RX2N",
    credentialURL:
      "https://www.coursera.org/account/accomplishments/records/TWUJFQ53RX2N",
  },
  {
    title: "Introduction to Back-End Development",
    issuer: "Meta",
    issuerIconName: "meta",
    issueDate: "2025-03",
    credentialID: "6ASN5Z5PJJRK",
    credentialURL:
      "https://www.coursera.org/account/accomplishments/records/6ASN5Z5PJJRK",
  },
  {
    title: "Angular: Getting Started",
    issuer: "Pluralsight",
    instructor: "Deborah Kurata",
    issuerIconName: "pluralsight",
    issueDate: "2019",
    credentialID: "",
  },
];
