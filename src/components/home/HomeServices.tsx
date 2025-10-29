"use client";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { FolderOpen, Receipt, Calendar, Archive } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: FolderOpen,
    title: "Gestion des dossiers & clients",
    text: "Centralisez tous vos dossiers bris de glace et informations clients en un seul endroit. Une vue d'ensemble complète pour une gestion optimale.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Receipt,
    title: "Devis, factures et paiements automatisés",
    text: "Générez devis et factures automatiquement, suivez les paiements en temps réel. Économisez des heures de travail administratif.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Calendar,
    title: "Suivi des interventions & calendrier poseur",
    text: "Planifiez et suivez les interventions des poseurs avec un calendrier intégré. Coordination parfaite entre tous les intervenants.",
    color: "from-purple-500 to-violet-500",
  },
  {
    icon: Archive,
    title: "Archivage, documents & photos",
    text: "Stockez et organisez tous vos documents, photos et rapports de manière sécurisée. Accès instantané à tout moment.",
    color: "from-orange-500 to-red-500",
  },
];

export default function HomeServices() {
  return (
    <section id="features" className="py-24 bg-gradient-to-b from-slate-50 via-white to-orange-50/30 relative overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-200/20 to-cyan-200/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-orange-200/20 to-red-200/20 rounded-full blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 10, repeat: Infinity, delay: 2 }}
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
            <h2 className="text-4xl sm:text-5xl font-bold text-orange-500">
              Fonctionnalités puissantes
            </h2>
            <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez les outils qui révolutionnent la gestion de vos dossiers bris de glace
            </p>
          </motion.div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.1}>
              <motion.div
                className="group relative rounded-3xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-8 shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden"
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${it.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon with animated background */}
                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${it.color} shadow-lg`}>
                    <it.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                <motion.h3
                  className="mt-6 text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors"
                  initial={{ opacity: 0.9 }}
                  whileHover={{ opacity: 1 }}
                >
                  {it.title}
                </motion.h3>

                <motion.p
                  className="mt-3 text-gray-600 leading-relaxed"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1 }}
                >
                  {it.text}
                </motion.p>

                <motion.div
                  className="mt-6"
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <Button href="/demo" variant="ghost" className="text-orange-600 hover:text-orange-700 p-0 font-semibold">
                    Découvrir →
                  </Button>
                </motion.div>

                {/* Floating particles */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-orange-400 rounded-full opacity-0 group-hover:opacity-60"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-1.5 h-1.5 bg-blue-400 rounded-full opacity-0 group-hover:opacity-60"
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.5}>
          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Button href="/demo" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 text-lg font-semibold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all">
              Voir toutes les fonctionnalités
            </Button>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
