import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@assets/generated_images/ajay-sharma-portrait.webp";

const facts = ["16+ years overall experience", "Java & cloud", "Distributed systems", "Applied AI"];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: "easeOut" as const },
        };

  return (
    <section id="hero" className="relative pt-28 pb-12 md:pt-32 lg:min-h-[100svh] lg:flex lg:items-center">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-0">
          <div className="flex flex-col justify-between gap-12 lg:min-h-[34rem] lg:pr-16 lg:border-r lg:border-border">
            <div>
              <motion.h1
                {...rise(0)}
                className="text-[clamp(3.5rem,10vw,8rem)] leading-[0.92] text-foreground"
              >
                Systems that
                <br />
                hold up <em className="text-primary">at scale.</em>
              </motion.h1>
              <motion.p
                {...rise(0.15)}
                className="mt-8 max-w-xl text-lg md:text-xl leading-relaxed text-muted-foreground"
              >
                Enterprise platforms across Java, cloud and distributed systems, with applied AI.
              </motion.p>
              <motion.div {...rise(0.25)} className="mt-8 flex flex-wrap gap-4">
                <Button size="lg" className="group" asChild>
                  <a href="#projects">
                    View projects
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="#contact">Get in touch</a>
                </Button>
              </motion.div>
            </div>

            <ul className="mono-label flex flex-wrap gap-x-8 gap-y-2 text-muted-foreground">
              {facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <motion.div {...rise(0.1)} className="lg:pl-12 flex flex-col justify-center">
            <img
              src={portrait}
              alt="Portrait of Ajay Sharma outdoors in a snowy park, wearing glasses and a black jacket"
              width={900}
              height={1200}
              fetchPriority="high"
              className="w-full max-w-xs lg:max-w-none aspect-[3/4] object-cover"
            />
            <p className="mono-label mt-4 flex items-start gap-2 text-foreground">
              <span aria-hidden="true" className="mt-[0.35em] h-2 w-2 shrink-0 rounded-full bg-primary" />
              Open to architecture opportunities
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
