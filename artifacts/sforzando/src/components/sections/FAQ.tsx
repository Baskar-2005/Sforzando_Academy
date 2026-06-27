import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Do you offer free trial classes?",
    a: "Yes! We offer a complimentary trial class for all new students so you can experience our teaching style, meet your potential instructor, and get a feel for our environment — with zero commitment required.",
  },
  {
    q: "Can adults join Sforzando?",
    a: "Absolutely! We warmly welcome learners of all ages, from young children to adults. It's never too late to begin your musical journey. Many of our most dedicated students started as adults and now play beautifully.",
  },
  {
    q: "Do you prepare students for grade examinations?",
    a: "Yes. We prepare students for Trinity College London and ABRSM grade examinations across multiple instruments. Our instructors have an excellent track record of guiding students to successful results.",
  },
  {
    q: "How long is each class session?",
    a: "Classes are typically 45 to 60 minutes per session, depending on the student's age, level, and the instrument. Your instructor will recommend the optimal session length during the trial class.",
  },
  {
    q: "Do I need to own my own instrument?",
    a: "Not initially. We provide instruments for trial and early classes so you can start learning right away. Once you've committed to the journey, we'll guide you on choosing and purchasing the right instrument for your level and goals.",
  },
  {
    q: "Can complete beginners with no experience join?",
    a: "Definitely! We love beginners. Our curriculum is designed from the ground up for students with absolutely zero prior experience. Every expert was once a beginner — and every beginner is welcome here.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-muted/20 to-background">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary rounded-full px-4 py-1.5 text-sm font-semibold mb-4">
            Got Questions?
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Everything you need to know before you begin your musical journey with us.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                data-testid={`accordion-faq-${i}`}
                className="bg-white/90 backdrop-blur-sm border border-white/60 rounded-xl px-6 shadow-sm"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:text-primary transition-colors py-5 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-12 text-center bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 border border-primary/10"
        >
          <p className="text-foreground font-semibold text-lg mb-2">Still have questions?</p>
          <p className="text-muted-foreground text-sm mb-4">
            Reach out — we're always happy to help you find your musical path.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-accent transition-colors shadow-lg shadow-primary/20"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  );
}
