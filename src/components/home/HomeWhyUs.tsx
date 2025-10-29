"use client";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { Clock, AlertTriangle, Database, Smartphone } from "lucide-react";
import { motion } from "framer-motion";

const points = [
  {
    icon: Clock,
    title: "Gagnez du temps",
    text: "Automatisez les tâches répétitives et concentrez-vous sur votre cœur de métier. Chaque heure économisée est une heure gagnée pour vos clients.",
    gradient: "from-emerald-400 to-teal-500",
    bgColor: "bg-emerald-50",
    iconColor: "text-emerald-600"
  },
  {
    icon: AlertTriangle,
    title: "Réduisez les erreurs",
    text: "Minimisez les risques d'erreurs humaines grâce à des processus standardisés. Une précision qui protège votre réputation.",
    gradient: "from-amber-400 to-orange-500",
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600"
  },
  {
    icon: Database,
    title: "Centralisez vos données",
    text: "Tous vos dossiers, clients et interventions dans une base de données unique. Une vision 360° pour des décisions éclairées.",
    gradient: "from-blue-400 to-indigo-500",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    icon: Smartphone,
    title: "Interface intuitive & responsive",
    text: "Utilisez l'application sur tous vos appareils, partout et à tout moment. Une expérience utilisateur exceptionnelle.",
    gradient: "from-purple-400 to-pink-500",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600"
  },
];

export default function HomeWhyUs() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
      {/* Background elements */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-10 right-20 w-64 h-64 bg-gradient-to-r from-emerald-100/30 to-teal-100/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 left-20 w-80 h-80 bg-gradient-to-r from-purple-100/30 to-pink-100/30 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 15, repeat: Infinity, delay: 3 }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-orange-600">
              Ils nous font confiance
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez comment GS Auto transforme votre façon de travailler et booste votre productivité
            </p>
          </motion.div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <motion.div
                className={`group relative rounded-3xl ${p.bgColor} border border-gray-200/50 p-8 hover:shadow-xl transition-all duration-500 overflow-hidden`}
                whileHover={{ y: -10, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated gradient border */}
                <motion.div
                  className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${p.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                  initial={{ scale: 0.9 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon with gradient background */}
                <motion.div
                  className="relative z-10 mb-6"
                  whileHover={{ scale: 1.15, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${p.gradient} shadow-lg`}>
                    <p.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                <motion.h3
                  className={`text-2xl font-bold ${p.iconColor} mb-4`}
                  initial={{ opacity: 0.9 }}
                  whileHover={{ opacity: 1 }}
                >
                  {p.title}
                </motion.h3>

                <motion.p
                  className="text-gray-700 leading-relaxed"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {p.text}
                </motion.p>

                {/* Animated underline */}
                <motion.div
                  className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${p.gradient} rounded-b-3xl`}
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4 }}
                />

                {/* Floating elements */}
                <motion.div
                  className="absolute top-6 right-6 w-3 h-3 bg-current rounded-full opacity-20"
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-6 left-6 w-2 h-2 bg-current rounded-full opacity-20"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.6}>
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button href="/demo" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl">
                Commencer ma transformation digitale
              </Button>
            </motion.div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
