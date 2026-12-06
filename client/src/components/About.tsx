import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { CreditCard, Workflow, Cloud, Sparkles } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Years of Overall Experience", value: "16+" },
    { label: "Transactions a day at 99.99% availability", value: "1M" },
    { label: "Enterprise organisations", value: "8+" },
  ];

  const services = [
    {
      icon: <CreditCard className="w-6 h-6 text-primary" aria-hidden="true" />,
      title: "Payments & Fintech",
      desc: "Real-time digital payments, ISO 8583 routing and fraud-detection triggers on PCI-scoped systems."
    },
    {
      icon: <Workflow className="w-6 h-6 text-primary" aria-hidden="true" />,
      title: "Event-driven Systems",
      desc: "Kafka and Kafka Streams pipelines that replace synchronous hand-offs with asynchronous workflows."
    },
    {
      icon: <Cloud className="w-6 h-6 text-primary" aria-hidden="true" />,
      title: "Cloud & Platform Architecture",
      desc: "Reference architectures and legacy modernisation on AWS and GCP with Kubernetes and Terraform."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" aria-hidden="true" />,
      title: "Applied AI",
      desc: "Production retrieval (RAG) pipelines with LangChain, Pinecone and OpenAI for incident diagnosis."
    }
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="mb-4">About</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Solution architect and backend engineer with 16+ years of overall experience building
            revenue-critical, high-throughput services in banking and fintech. Java is my primary language,
            with Python alongside it. I have delivered a real-time digital payments platform sustaining
            300 transactions a second across 7 European markets, modernised monoliths into domain
            microservices on Kafka, and put a RAG pipeline into production. I work in PCI-scoped,
            regulated environments and own features end to end.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-card border border-border p-6 rounded-lg text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:border-primary/50 transition-colors">
                <CardContent className="pt-6">
                  <div className="mb-4 bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center">
                    {service.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
