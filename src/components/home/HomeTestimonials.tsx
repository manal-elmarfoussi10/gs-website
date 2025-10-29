"use client";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import { TrendingUp, Users, Star, Award } from "lucide-react";

const stats = [
  {
    number: "+1200",
    label: "dossiers traités / mois",
    icon: TrendingUp,
    color: "from-green-500 to-emerald-500",
    description: "Une croissance constante grâce à notre efficacité"
  },
  {
    number: "98%",
    label: "de satisfaction utilisateurs",
    icon: Star,
    color: "from-yellow-500 to-orange-500",
    description: "Nos clients nous recommandent"
  },
  {
    number: "500+",
    label: "professionnels actifs",
    icon: Users,
    color: "from-blue-500 to-indigo-500",
    description: "Réparateurs et assureurs nous font confiance"
  },
  {
    number: "24/7",
    label: "support disponible",
    icon: Award,
    color: "from-purple-500 to-pink-500",
    description: "Une équipe dédiée à votre succès"
  },
];

export default function HomeTestimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-indigo-50 via-white to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-10 left-10 w-80 h-80 bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-r from-cyan-200/20 to-teal-200/20 rounded-full blur-3xl"
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 15, repeat: Infinity, delay: 3 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full blur-3xl"
          animate={{ scale: [0.9, 1.4, 0.9], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 18, repeat: Infinity, delay: 6 }}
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
            <h2 className="text-4xl sm:text-5xl font-bold text-orange-600 mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Découvrez les chiffres qui parlent d'eux-mêmes et les témoignages de nos utilisateurs satisfaits
            </p>
          </motion.div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.15}>
              <motion.div
                className="group relative rounded-3xl border border-gray-200/50 bg-white/80 backdrop-blur-sm p-8 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                whileHover={{ y: -12, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated gradient background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-3xl`}
                  initial={{ scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Icon with gradient */}
                <motion.div
                  className="relative z-10 mb-6"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${stat.color} shadow-lg`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                </motion.div>

                {/* Animated number */}
                <motion.div
                  className={`text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-3`}
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.3, type: "spring", stiffness: 200 }}
                >
                  {stat.number}
                </motion.div>

                <motion.h3
                  className="text-xl font-bold text-gray-900 mb-2"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.5 }}
                >
                  {stat.label}
                </motion.h3>

                <motion.p
                  className="text-gray-600 text-sm leading-relaxed"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + 0.7 }}
                >
                  {stat.description}
                </motion.p>

                {/* Floating particles */}
                <motion.div
                  className="absolute top-4 right-4 w-3 h-3 bg-current rounded-full opacity-10"
                  animate={{ y: [0, -20, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-2 h-2 bg-current rounded-full opacity-10"
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
                />
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Testimonials section */}
        <Reveal delay={0.8}>
          <motion.div
            className="bg-white/60 backdrop-blur-sm rounded-3xl p-8 border border-gray-200/50"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Témoignages clients</h3>
              <p className="text-gray-600">Ce que disent nos utilisateurs</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-100"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    M
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Marie Dubois</div>
                    <div className="text-sm text-gray-600">Réparatrice indépendante</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "GS Auto a révolutionné ma façon de travailler. Je traite maintenant 3 fois plus de dossiers par jour avec une précision parfaite."
                </p>
                <div className="flex text-yellow-400 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-100"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    P
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-900">Pierre Martin</div>
                    <div className="text-sm text-gray-600">Responsable assurance</div>
                  </div>
                </div>
                <p className="text-gray-700 italic">
                  "L'interface intuitive et le suivi en temps réel nous permettent de mieux accompagner nos assurés. Un gain de temps considérable."
                </p>
                <div className="flex text-yellow-400 mt-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
