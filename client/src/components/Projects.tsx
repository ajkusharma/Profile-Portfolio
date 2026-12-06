import { Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const work = [
  {
    metric: "300 TPS",
    title: "Real-time digital payments platform",
    context: "Volkswagen Group / CARIAD",
    desc: "Event-driven payments across 7 European markets on AWS EKS, with fraud-detection triggers and ISO-compliant message routing that cut fraudulent transaction exposure by 18%.",
    tags: ["Java", "Spring Boot", "Kafka", "AWS EKS", "Docker"],
  },
  {
    metric: "20+ services",
    title: "Underwriting monolith to domain services",
    context: "Bank of America",
    desc: "Decomposed an underwriting monolith into 20+ domain services with Kafka Streams workflows, taking deployments from 2 to 8 releases a month and reducing analyst review effort by 40%.",
    tags: ["Java 17", "Spring Boot 3", "Kafka Streams", "GKE"],
  },
  {
    metric: "35% faster",
    title: "Incident diagnosis with a RAG pipeline",
    context: "Bank of America",
    desc: "A production LLM retrieval pipeline that cut incident diagnosis time by 35% for a 13-engineer team.",
    tags: ["LangChain", "Pinecone", "OpenAI"],
  },
  {
    metric: "30% lower cost",
    title: "ERP modernisation with zero downtime",
    context: "Fidelity Investments",
    desc: "Retired 12+ legacy ERP components and migrated services to GCP Cloud Run and AWS EKS with Terraform and GitOps, cutting infrastructure cost by 30%.",
    tags: ["Java 17", "GCP Cloud Run", "AWS EKS", "Terraform"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="mb-4">Selected work</h2>
          <p className="text-muted-foreground">
            Four systems I architected or led, with the outcome each one delivered.
          </p>
          <Button variant="outline" className="mt-6" asChild>
            <a href="https://github.com/ajkusharma" target="_blank" rel="noopener noreferrer">
              GitHub <Github className="ml-2 w-4 h-4" aria-hidden="true" />
            </a>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {work.map((item) => (
            <article key={item.title} className="flex flex-col border border-border bg-card p-6 md:p-8">
              <p className="font-serif text-4xl text-primary md:text-5xl">{item.metric}</p>
              <h3 className="mt-4 text-lg">{item.title}</h3>
              <p className="mono-label mt-1 text-muted-foreground">{item.context}</p>
              <p className="mt-4 flex-grow text-sm leading-relaxed text-muted-foreground">{item.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="font-mono text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
