import { Badge } from "@/components/ui/badge";

type Role = {
  period: string;
  company: string;
  location: string;
  title: string;
  points: string[];
  tech: string[];
};

const roles: Role[] = [
  {
    period: "Jul 2024 – Dec 2025",
    company: "Bank of America",
    location: "NC, USA",
    title: "Solution Architect: Applied AI & Enterprise Microservices",
    points: [
      "Owned the end-to-end migration of an underwriting monolith into 20+ domain services (Java 17, Spring Boot 3, Kafka, GKE), including data modelling across the decomposed services, improving deployment velocity from 2 to 8 releases a month.",
      "Redesigned manual underwriting hand-offs into event-driven workflows and domain APIs with Kafka Streams, reducing analyst review effort by 40%.",
      "Defined reusable cloud reference architectures across AWS and GCP, adopted as internal engineering standards by 5+ delivery teams.",
      "Partnered with InfoSec, Risk and Data Governance to secure production approval for new workloads, addressing PII handling, data residency, auditability and access controls in a regulated environment.",
      "Architected a production LLM retrieval pipeline (RAG) using LangChain, Pinecone and OpenAI, cutting incident diagnosis time by 35% for a 13-engineer team.",
      "Mentored 8 engineers over an 18-month tenure on event-driven design patterns.",
    ],
    tech: ["Java 17", "Spring Boot 3", "Kafka Streams", "GKE", "AWS", "LangChain", "Pinecone"],
  },
  {
    period: "May 2023 – Jul 2024",
    company: "Fidelity Investments",
    location: "NC, USA",
    title: "Solution Architect: ERP Modernisation & AI Integration",
    points: [
      "Modernised finance and procurement workflows on Java 17 and Spring Boot 3, retiring 12+ legacy ERP components.",
      "Cut infrastructure cost by 30% with zero downtime, migrating legacy ERP services to GCP Cloud Run and AWS EKS using Terraform and GitOps.",
      "Redesigned synchronous services into asynchronous Kafka Streams processing, substantially reducing API response time under sustained high-throughput load.",
    ],
    tech: ["Java 17", "Spring Boot 3", "Kafka Streams", "GCP Cloud Run", "AWS EKS", "Terraform"],
  },
  {
    period: "Nov 2020 – Apr 2023",
    company: "Volkswagen Group / CARIAD",
    location: "India",
    title: "Lead Full Stack Engineer: Digital Payments Platform",
    points: [
      "Architected a real-time digital payments platform on AWS EKS, sustaining 300 transactions a second across 7 European markets.",
      "Reduced fraudulent transaction exposure by 18% through event-driven fraud-detection triggers and ISO-compliant message routing.",
      "Delivered customer-facing and internal payment dashboards in React and Next.js, replacing 5 legacy interfaces and cutting operations resolution time by 25%.",
      "Prototyped GCP Pub/Sub and BigQuery analytics pipelines to evaluate build-versus-buy options, producing an evidence-based recommendation adopted by leadership.",
    ],
    tech: ["Java", "Spring Boot", "Kafka", "AWS EKS", "Docker", "React", "Next.js"],
  },
  {
    period: "Jul 2019 – Oct 2020",
    company: "Commonwealth Bank of Australia",
    location: "India",
    title: "Full Stack Developer: Core Banking",
    points: [
      "Contributed to Kafka-based microservices for ISO 8583 cross-border transaction routing and real-time fraud detection, supporting 1 million transactions a day at 99.99% availability.",
      "Implemented transaction backend security on AWS (Java 8/11, Spring) under IAM policies, supporting 3 internal security audits.",
      "Improved MongoDB query performance by 40% through aggregation and sharding optimisation.",
    ],
    tech: ["Java 8/11", "Spring", "Kafka", "AWS", "MongoDB"],
  },
  {
    period: "Jun 2016 – Jun 2019",
    company: "Credit Suisse (via Wipro)",
    location: "India",
    title: "Lead Backend Developer: Integration & Risk Platforms",
    points: [
      "Directed enterprise integration delivery across 12+ systems using JBoss Fuse, Apache Camel, Docker and Kubernetes, standardising routing patterns reused by multiple downstream teams.",
      "Automated risk-scoring workflow steps, cutting analyst turnaround from 4 hours to under 30 minutes by orchestrating rules-driven services across previously manual hand-offs.",
      "Partnered with business stakeholders to translate risk and compliance requirements into HLD/LLD and sequence documentation adopted as the delivery baseline.",
    ],
    tech: ["JBoss Fuse", "Apache Camel", "Docker", "Kubernetes"],
  },
];

const earlier = [
  { who: "Ameriprise Financial (via Cognizant)", what: "Backend Developer, Mar 2014 – Jun 2016. Built Spring Cloud microservices (Eureka, Feign) and migrated financial data to cloud warehouses." },
  { who: "CMC Ltd", what: "Backend Developer, Feb 2012 – Feb 2014. Managed project delivery, incident and change management across enterprise Java systems." },
  { who: "Société Générale (via Sopra Group)", what: "Software Engineer, Jul 2010 – Sep 2011. Produced HLD/LLD design documentation and handled client change requests for banking applications." },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="mb-4">Experience</h2>
          <p className="text-muted-foreground">
            Sixteen years of payments, banking and platform engineering.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {roles.map((role) => (
            <article key={role.company} className="grid gap-4 border-t border-border py-8 md:grid-cols-[14rem_1fr] md:gap-10">
              <div>
                <p className="mono-label text-muted-foreground">{role.period}</p>
                <p className="mt-2 font-medium">{role.company}</p>
                <p className="text-sm text-muted-foreground">{role.location}</p>
              </div>
              <div>
                <h3 className="text-lg mb-3">{role.title}</h3>
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {role.tech.map((item) => (
                    <Badge key={item} variant="secondary" className="font-normal text-xs">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <article className="grid gap-4 border-y border-border py-8 md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <p className="mono-label text-muted-foreground">2010 – 2016</p>
              <p className="mt-2 font-medium">Earlier career</p>
            </div>
            <ul className="space-y-3 text-sm leading-relaxed text-muted-foreground">
              {earlier.map((item) => (
                <li key={item.who}>
                  <span className="font-medium text-foreground">{item.who}.</span> {item.what}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
