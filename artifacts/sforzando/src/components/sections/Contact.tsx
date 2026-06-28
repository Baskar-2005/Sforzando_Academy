import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import {
  Form, FormControl, FormField, FormItem, FormLabel, FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { useState } from "react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  age: z.string().min(1, "Age is required"),
  instrument: z.string().min(1, "Please select an instrument"),
  experience: z.string().min(1, "Please select your experience level"),
  timing: z.string().min(1, "Please select a preferred timing"),
  message: z.string().optional(),
});
type FormData = z.infer<typeof schema>;

const contactItems = [
  {
    icon: MapPin, label: "Our Academy",
    value: "1, Balakrishnan Road, Valmiki Nagar,\nThiruvanmiyur, Chennai 600041",
    href: null,
  },
  { icon: Phone, label: "Call Us", value: "+91 98848 28646", href: "tel:+919884828646" },
  { icon: Mail,  label: "Email Us", value: "info@sforzando.in", href: "mailto:info@sforzando.in" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", phone: "", age: "", instrument: "", experience: "", timing: "", message: "" },
  });

  const onSubmit = (data: FormData) => {
    console.log("Form submitted:", data);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden" style={{ background: "#080401" }}>
      {/* Decorative huge treble clef */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none select-none font-black leading-none"
        style={{ fontSize: "clamp(200px,30vw,360px)", color: "rgba(193,127,42,0.04)", lineHeight: 1, transform: "translateY(-50%) translateX(-10%)" }}>
        𝄞
      </div>

      {/* Ambient glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(193,127,42,0.07) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(79,70,229,0.06) 0%, transparent 70%)" }} />

      {/* Staff lines */}
      {[20, 32, 44, 56, 68].map((pct, i) => (
        <div key={i} className="absolute left-0 right-0 pointer-events-none"
          style={{ top: `${pct}%`, height: 1, background: "rgba(193,127,42,0.05)" }} />
      ))}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold mb-5"
            style={{ background: "rgba(193,127,42,0.15)", color: "#E8A845", border: "1px solid rgba(193,127,42,0.28)" }}>
            Get Started
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-5 leading-tight" style={{ color: "#FDF0D5" }}>
            Begin Your{" "}
            <span style={{
              background: "linear-gradient(135deg,#C17F2A,#E8A845,#D4AF37)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text"
            }}>
              Musical Journey
            </span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: "#8B6A52" }}>
            Book your free trial class today — no commitment, just music.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-extrabold mb-8" style={{ color: "#FDF0D5" }}>Visit Us</h3>

            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="group flex items-start gap-4 p-4 rounded-2xl transition-all duration-300 cursor-default"
                  style={{ background: "rgba(255,248,238,0.04)", border: "1px solid rgba(193,127,42,0.12)" }}
                  whileHover={{ borderColor: "rgba(193,127,42,0.35)", transition: { duration: 0.2 } }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "linear-gradient(135deg,rgba(193,127,42,0.3),rgba(232,168,69,0.2))", border: "1px solid rgba(193,127,42,0.3)" }}>
                    <Icon className="w-5 h-5" style={{ color: "#E8A845" }} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1 text-sm" style={{ color: "#E8A845" }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} className="transition-colors font-medium" style={{ color: "#FDF0D5" }}
                        onMouseEnter={e => (e.currentTarget.style.color = "#E8A845")}
                        onMouseLeave={e => (e.currentTarget.style.color = "#FDF0D5")}>
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-sm leading-relaxed whitespace-pre-line" style={{ color: "#A0836A" }}>{item.value}</div>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* CTA buttons */}
            <div className="flex gap-3 pt-2">
              <motion.a
                data-testid="button-whatsapp"
                href="https://wa.me/919884828646" target="_blank" rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 font-semibold px-6 py-3 rounded-xl shadow-lg transition-colors"
                style={{ background: "linear-gradient(135deg,#25D366,#128C7E)", color: "white", boxShadow: "0 4px 20px rgba(37,211,102,0.3)" }}
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </motion.a>
              <motion.a
                data-testid="button-call"
                href="tel:+919884828646"
                whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-all"
                style={{ background: "linear-gradient(135deg,#C17F2A,#E8A845)", color: "white", boxShadow: "0 4px 20px rgba(193,127,42,0.35)" }}
              >
                <Phone className="w-5 h-5" />
                Call Now
              </motion.a>
            </div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
              style={{ border: "1px solid rgba(193,127,42,0.2)", height: 220 }}
            >
              <iframe
                title="Sforzando Music Academy Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.5!2d80.2615!3d12.9832!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d9a3c80b5b9%3A0x1234!2sThiruvanmiyur%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative rounded-3xl p-8 lg:p-10 overflow-hidden"
              style={{
                background: "rgba(255,248,238,0.05)",
                border: "1px solid rgba(193,127,42,0.2)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
              }}>
              {/* Inner glow */}
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(90deg, transparent, rgba(193,127,42,0.4), transparent)" }} />

              <h3 className="text-2xl font-extrabold mb-7" style={{ color: "#FDF0D5" }}>
                Book Your Free Trial
              </h3>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-14"
                >
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5 shadow-2xl"
                    style={{ background: "linear-gradient(135deg,#C17F2A,#E8A845)" }}
                  >
                    <span className="text-4xl">♪</span>
                  </motion.div>
                  <h4 className="text-2xl font-extrabold mb-3" style={{ color: "#FDF0D5" }}>We'll be in touch!</h4>
                  <p style={{ color: "#8B6A52" }}>
                    Thank you for your interest. Our team will contact you within 24 hours to schedule your free trial.
                  </p>
                </motion.div>
              ) : (
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="name" render={({ field }) => (
                        <FormItem className="col-span-2 sm:col-span-1">
                          <FormLabel style={{ color: "#A0836A" }}>Your Name</FormLabel>
                          <FormControl>
                            <Input data-testid="input-name" placeholder="Arjun Sharma"
                              className="rounded-xl"
                              style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}
                              {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="phone" render={({ field }) => (
                        <FormItem className="col-span-2 sm:col-span-1">
                          <FormLabel style={{ color: "#A0836A" }}>Phone Number</FormLabel>
                          <FormControl>
                            <Input data-testid="input-phone" placeholder="+91 98765 43210"
                              className="rounded-xl"
                              style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}
                              {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="age" render={({ field }) => (
                        <FormItem>
                          <FormLabel style={{ color: "#A0836A" }}>Age</FormLabel>
                          <FormControl>
                            <Input data-testid="input-age" type="number" placeholder="12"
                              className="rounded-xl"
                              style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}
                              {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="instrument" render={({ field }) => (
                        <FormItem>
                          <FormLabel style={{ color: "#A0836A" }}>Instrument</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-instrument" className="rounded-xl"
                                style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}>
                                <SelectValue placeholder="Choose..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="piano">Piano</SelectItem>
                              <SelectItem value="keyboard">Keyboard</SelectItem>
                              <SelectItem value="guitar">Guitar</SelectItem>
                              <SelectItem value="violin">Violin</SelectItem>
                              <SelectItem value="vocals">Vocals</SelectItem>
                              <SelectItem value="drums">Drums</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <FormField control={form.control} name="experience" render={({ field }) => (
                        <FormItem>
                          <FormLabel style={{ color: "#A0836A" }}>Experience</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-experience" className="rounded-xl"
                                style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}>
                                <SelectValue placeholder="Level..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="beginner">Beginner</SelectItem>
                              <SelectItem value="intermediate">Intermediate</SelectItem>
                              <SelectItem value="advanced">Advanced</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                      <FormField control={form.control} name="timing" render={({ field }) => (
                        <FormItem>
                          <FormLabel style={{ color: "#A0836A" }}>Preferred Timing</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-timing" className="rounded-xl"
                                style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}>
                                <SelectValue placeholder="Time..." />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="morning">Morning</SelectItem>
                              <SelectItem value="afternoon">Afternoon</SelectItem>
                              <SelectItem value="evening">Evening</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )} />
                    </div>
                    <FormField control={form.control} name="message" render={({ field }) => (
                      <FormItem>
                        <FormLabel style={{ color: "#A0836A" }}>Message (optional)</FormLabel>
                        <FormControl>
                          <Textarea data-testid="input-message"
                            placeholder="Tell us a bit about your musical goals..."
                            className="resize-none rounded-xl"
                            style={{ background: "rgba(255,248,238,0.06)", borderColor: "rgba(193,127,42,0.25)", color: "#FDF0D5" }}
                            rows={3} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                    <motion.button
                      data-testid="button-submit"
                      type="submit"
                      whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                      className="w-full font-bold py-4 rounded-xl text-white text-base mt-2"
                      style={{
                        background: "linear-gradient(135deg,#C17F2A,#E8A845)",
                        boxShadow: "0 8px 32px rgba(193,127,42,0.4)",
                      }}
                    >
                      Book Trial Class ♪
                    </motion.button>
                  </form>
                </Form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
