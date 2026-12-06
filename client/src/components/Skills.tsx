const groups = [
  { title: "Languages & frameworks", items: "Java 17/21 (primary), Python. Spring Framework, Spring Boot 3, Spring Cloud (Eureka, Feign)." },
  { title: "Payments & fintech", items: "Digital payments platforms, cross-border transaction processing, ISO 8583 routing, real-time fraud-detection triggers, PCI-scoped systems, financial data handling." },
  { title: "APIs & distributed systems", items: "RESTful and GraphQL APIs, domain APIs consumed by multiple services, microservices, domain-driven design, event-driven architecture, Apache Kafka and Kafka Streams, JMS and message queues, HLD/LLD and API design documentation, Apigee." },
  { title: "Databases", items: "SQL, Oracle, PostgreSQL, MongoDB, Redis." },
  { title: "CI/CD & delivery", items: "GitLab CI, GitHub Actions, Jenkins, Docker, Kubernetes (EKS, GKE), Terraform." },
  { title: "Observability & support", items: "Datadog, Splunk, Grafana, ELK Stack. Production troubleshooting and support." },
  { title: "Security & compliance", items: "PCI-scoped payment systems and SOX-regulated environments. IAM-policy-enforced backend security, PII handling, data residency and auditability. Supported 3 internal security audits." },
];

const certifications = [
  "AWS Certified Solutions Architect – Associate",
  "Oracle Certified Professional, Java SE 11",
  "Google Cloud Professional Cloud Architect (in progress)",
  "Google Cloud Professional ML Engineer (in progress)",
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="mb-4">Skills</h2>
          <p className="text-muted-foreground">What I build with, grouped by the problem it solves.</p>
        </div>

        <div className="max-w-5xl mx-auto">
          <dl>
            {groups.map((group) => (
              <div key={group.title} className="grid gap-2 border-t border-border py-5 md:grid-cols-[14rem_1fr] md:gap-10">
                <dt className="font-medium">{group.title}</dt>
                <dd className="text-sm leading-relaxed text-muted-foreground">{group.items}</dd>
              </div>
            ))}
          </dl>

          <div className="grid gap-8 border-y border-border py-8 md:grid-cols-[14rem_1fr] md:gap-10">
            <div>
              <h3 className="font-medium">Education</h3>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Bachelor's in Information Technology, Rajasthan Technical University, Kota, Rajasthan, India.
            </p>
            <div>
              <h3 className="font-medium">Certifications</h3>
            </div>
            <ul className="space-y-1 text-sm leading-relaxed text-muted-foreground">
              {certifications.map((cert) => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
