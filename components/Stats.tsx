"use client";

import { motion } from "framer-motion";

const stats = [
  { label: "Projects Built", value: "10+" },
  { label: "Years Learning", value: "3+" },
  { label: "Technologies", value: "15+" },
  { label: "Coffee Cups", value: "∞" },
];

export default function Stats() {
  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="glass p-8 text-center card-3d"
          >
            <div className="text-4xl font-bold text-cyberPrimary">{s.value}</div>
            <div className="mt-2 text-cyberMuted">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
