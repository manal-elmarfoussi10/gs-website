"use client";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import Link from "next/link";
import { PlayCircle, LogIn, FileText, Users, Receipt } from "lucide-react";
import { useMemo } from "react";

export default function HomeHero() {
  const floatingCards = useMemo(() => [
    { icon: FileText, label: "Dossier #1247", color: "from-blue-500 to-blue-600", x: 10, y: 20 },
    { icon: Users, label: "Client Dupont", color: "from-green-500 to-green-600", x: 80, y: 15 },
    { icon: Receipt, label: "Facture #892", color: "from-purple-500 to-purple-600", x: 20, y: 70 },
    { icon: FileText, label: "Dossier #1248", color: "from-orange-500 to-orange-600", x: 70, y: 60 },
    { icon: Users, label: "Client Martin", color: "from-pink-500 to-pink-600", x: 5, y: 80 },
    { icon: Receipt, label: "Facture #893", color: "from-cyan-500 to-cyan-600", x: 85, y: 40 },
    { icon: FileText, label: "Dossier #1249", color: "from-indigo-500 to-indigo-600", x: 45, y: 10 },
    { icon: Users, label: "Client Leroy", color: "from-teal-500 to-teal-600", x: 30, y: 85 },
  ], []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-orange-500 to-orange-600 min-h-screen flex items-center">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Rotating gradient mesh */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-red-500/20 to-pink-500/20"
          animate={{
            background: [
              "linear-gradient(45deg, rgba(251,146,60,0.2), rgba(239,68,68,0.2), rgba(236,72,153,0.2))",
              "linear-gradient(135deg, rgba(236,72,153,0.2), rgba(251,146,60,0.2), rgba(239,68,68,0.2))",
              "linear-gradient(225deg, rgba(239,68,68,0.2), rgba(236,72,153,0.2), rgba(251,146,60,0.2))",
              "linear-gradient(315deg, rgba(251,146,60,0.2), rgba(239,68,68,0.2), rgba(236,72,153,0.2))"
            ]
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />

        {/* Floating orbs */}
        <motion.div
          className="absolute -top-32 -right-32 w-96 h-96 bg-gradient-to-r from-white/10 to-teal-100/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-24 -left-24 w-80 h-80 bg-gradient-to-r from-purple-100/30 to-pink-100/30 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.4, 0.7, 0.4],
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-200/10 to-red-200/10 rounded-full blur-2xl"
          animate={{
            scale: [0.8, 1.3, 0.8],
            opacity: [0.2, 0.5, 0.2],
            rotate: [0, 360]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />

        {/* Floating business cards */}
        {floatingCards.map((card, i) => (
          <motion.div
            key={i}
            className={`absolute w-24 h-16 bg-gradient-to-r ${card.color} rounded-lg shadow-lg flex items-center justify-center gap-1 text-white text-xs font-medium`}
            style={{
              top: `${card.y}%`,
              left: `${card.x}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, -5, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 4 + (i * 0.5),
              repeat: Infinity,
              delay: i * 0.8,
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.2, rotate: 0 }}
          >
            <card.icon className="w-4 h-4" />
            <span className="truncate">{card.label}</span>
          </motion.div>
        ))}

        {/* Animated particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              top: `${20 + (i * 5)}%`,
              left: `${10 + (i * 6)}%`,
            }}
            animate={{
              y: [0, -60, 0],
              opacity: [0, 1, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 3 + (i * 0.2),
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut"
            }}
          />
        ))}

        {/* Morphing shapes */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-xl"
          animate={{
            borderRadius: ["50%", "0%", "50%"],
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-full blur-xl"
          animate={{
            borderRadius: ["50%", "0%", "50%"],
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center text-white">
        <Reveal>
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl leading-tight text-white">
              <span className="font-medium">Simplifiez la </span>
              <motion.span
                className="font-black bg-gradient-to-r from-yellow-300 via-orange-300 to-red-300 bg-clip-text text-transparent"
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{
                  backgroundSize: "200% 200%"
                }}
              >
                gestion de vos dossiers
              </motion.span>
              <span className="block font-medium text-white drop-shadow-lg">bris de glace.</span>
            </h1>

            <p className="mt-6 text-xl text-white/95 max-w-xl leading-relaxed">
              De la déclaration à la facturation, tout est centralisé dans une application simple, rapide et sécurisée.
              Découvrez comment GS Auto transforme votre quotidien.
            </p>

            {/* ⭐️ New, refined buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              {/* Primary (white) */}
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  boxShadow: [
                    "0 10px 30px rgba(0,0,0,0.15)",
                    "0 15px 40px rgba(0,0,0,0.25)",
                    "0 10px 30px rgba(0,0,0,0.15)"
                  ]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Link
                  href="#demo"
                  className="inline-flex items-center gap-2 rounded-2xl bg-white text-neutral-900 px-6 py-3.5 text-base font-semibold shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_12px_36px_rgba(0,0,0,0.2)] transition focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40"
                >
                  <PlayCircle className="w-5 h-5" />
                  Demander une démo
                </Link>
              </motion.div>

              {/* Secondary (glass / bordered) */}
              <motion.div
                whileHover={{ y: -2, scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
                animate={{
                  background: [
                    "rgba(255,255,255,0.1)",
                    "rgba(255,255,255,0.2)",
                    "rgba(255,255,255,0.1)"
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <Link
                  href="https://app.gservicesauto.com/login"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/60 bg-white/10 backdrop-blur px-6 py-3.5 text-base font-semibold text-white/95 hover:bg-white/15 transition focus:outline-none focus-visible:ring-4 focus-visible:ring-white/30"
                >
                  <LogIn className="w-5 h-5" />
                  Se connecter
                </Link>
              </motion.div>
            </div>

            {/* badges */}
            <motion.div
              className="mt-8 flex flex-wrap items-center gap-6 text-white/90"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-400 rounded-full animate-pulse" />
                <span className="text-sm">Application 100% sécurisée</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                <span className="text-sm">Support 24/7</span>
              </div>
            </motion.div>
          </motion.div>
        </Reveal>

        {/* Right visual card - Animated Dashboard */}
        <Reveal delay={0.3}>
          <motion.div className="relative" whileHover={{ scale: 1.02 }} transition={{ type: "spring", stiffness: 300 }}>
            <div className="relative rounded-3xl border border-white/30 shadow-2xl bg-white/15 backdrop-blur-xl p-8 overflow-hidden">
              <motion.div
                className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-white/20 via-white/10 to-white/5 relative"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Dashboard Header */}
                <motion.div
                  className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-r from-gray-800 to-gray-900 flex items-center px-4 gap-2"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <motion.div
                    className="w-3 h-3 bg-red-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <motion.div
                    className="w-3 h-3 bg-yellow-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}
                  />
                  <motion.div
                    className="w-3 h-3 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.6 }}
                  />
                  <span className="text-white text-sm ml-2">GS Auto Dashboard</span>
                </motion.div>

                {/* Main Dashboard Content */}
                <div className="pt-16 px-6 h-full flex flex-col">
                  {/* Stats Row */}
                  <motion.div
                    className="grid grid-cols-3 gap-3 mb-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                  >
                    <motion.div
                      className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-3 text-center text-white"
                      whileHover={{ scale: 1.05 }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                    >
                      <motion.div
                        className="text-2xl font-bold"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
                      >
                        247
                      </motion.div>
                      <div className="text-xs opacity-90">Dossiers actifs</div>
                    </motion.div>
                    <motion.div
                      className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-3 text-center text-white"
                      whileHover={{ scale: 1.05 }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                    >
                      <motion.div
                        className="text-2xl font-bold"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                      >
                        89
                      </motion.div>
                      <div className="text-xs opacity-90">Interventions</div>
                    </motion.div>
                    <motion.div
                      className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-3 text-center text-white"
                      whileHover={{ scale: 1.05 }}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                    >
                      <motion.div
                        className="text-2xl font-bold"
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 2.5 }}
                      >
                        12
                      </motion.div>
                      <div className="text-xs opacity-90">Nouveaux clients</div>
                    </motion.div>
                  </motion.div>

                  {/* Recent Activity */}
                  <motion.div
                    className="flex-1 bg-gray-800/50 rounded-lg p-4"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.2 }}
                  >
                    <motion.h3
                      className="text-white text-sm font-semibold mb-3"
                      animate={{ opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 3 }}
                    >
                      Activité récente
                    </motion.h3>
                    <div className="space-y-2">
                      <motion.div
                        className="flex items-center gap-2 text-xs text-gray-300"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1.5 }}
                      >
                        <motion.div
                          className="w-2 h-2 bg-green-400 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 4 }}
                        />
                        Nouveau dossier #1247 créé
                      </motion.div>
                      <motion.div
                        className="flex items-center gap-2 text-xs text-gray-300"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 1.8 }}
                      >
                        <motion.div
                          className="w-2 h-2 bg-blue-400 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 4.5 }}
                        />
                        Intervention programmée
                      </motion.div>
                      <motion.div
                        className="flex items-center gap-2 text-xs text-gray-300"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 2.1 }}
                      >
                        <motion.div
                          className="w-2 h-2 bg-orange-400 rounded-full"
                          animate={{ scale: [1, 1.5, 1] }}
                          transition={{ duration: 1, repeat: Infinity, delay: 5 }}
                        />
                        Facture générée
                      </motion.div>
                    </div>
                  </motion.div>
                </div>

                {/* Floating elements */}
                <motion.div
                  className="absolute top-4 right-4 w-3 h-3 bg-emerald-400 rounded-full"
                  animate={{
                    y: [0, -15, 0],
                    scale: [1, 1.2, 1],
                    opacity: [0.7, 1, 0.7]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-4 left-4 w-2 h-2 bg-sky-400 rounded-full"
                  animate={{
                    y: [0, 12, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.8, 1, 0.8]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                />
                <motion.div
                  className="absolute top-1/2 right-6 w-1 h-1 bg-purple-400 rounded-full"
                  animate={{
                    x: [0, 10, 0],
                    scale: [1, 1.5, 1],
                    opacity: [0.6, 1, 0.6]
                  }}
                  transition={{ duration: 2, repeat: Infinity, delay: 2 }}
                />
              </motion.div>

              {/* Enhanced glossy highlights */}
              <motion.div
                className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/40 blur-3xl"
                animate={{
                  scale: [1, 1.3, 1],
                  opacity: [0.3, 0.7, 0.3],
                  rotate: [0, 180, 360]
                }}
                transition={{ duration: 8, repeat: Infinity }}
              />
              <motion.div
                className="pointer-events-none absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-orange-300/30 blur-2xl"
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.4, 0.8, 0.4],
                  rotate: [360, 180, 0]
                }}
                transition={{ duration: 6, repeat: Infinity, delay: 1 }}
              />
              <motion.div
                className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-blue-300/20 blur-xl"
                animate={{
                  scale: [0.8, 1.4, 0.8],
                  opacity: [0.2, 0.6, 0.2]
                }}
                transition={{ duration: 10, repeat: Infinity, delay: 2 }}
              />
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
