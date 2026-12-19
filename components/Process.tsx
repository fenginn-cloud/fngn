"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { childVariants, StaggerGroup } from "./Reveal";
import { useLanguage } from "./LanguageProvider";

export function Process() {
  const { t } = useLanguage();
  const processSteps = t.process.items;
  return (
    <section id="process" className="relative py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title={t.process.title}
          description={t.process.description}
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step) => (
            <motion.div
              key={step.step}
              variants={childVariants}
              className="group border-t border-foreground pt-6 dark:border-control"
            >
              <span className="text-sm italic text-subtle transition-colors duration-300 group-hover:text-accent-text">
                {step.step}
              </span>
              <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
