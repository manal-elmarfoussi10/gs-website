"use client";
import { useMemo } from "react";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Rocket, Sparkles } from "lucide-react";

function mulberry32(seed: number) {
  return function () {
    let t = (seed += 0x6D2B79F5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export default function HomeCTA() {
  // ⭐ Generate deterministic stars once (same on server & client)
  const stars = useMemo(() => {
    const rng = mulberry32(42); // any constant seed
    return Array.from({ length: 20 }, () => ({
      left: `${rng() * 100}%`,
      top: `${rng() * 100}%`,
      duration: 2 + rng() * 2,
      delay: rng() * 5,
    }));
  }, []);

  return (
    <section className="py-24 bg-gradient-to-br from-slate-900 via-gray-900 to-black relative overflow-hidden">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-orange-500/10 via-red-500/10 to-pink-500/10"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-orange-400/20 to-red-400/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-yellow-400/20 to-orange-400/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        />

        {/* ⭐ Stars effect (deterministic) */}
        <div className="absolute inset-0">
          {stars.map((s, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{ left: s.left, top: s.top }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: s.duration, repeat: Infinity, delay: s.delay }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-full px-6 py-3 mb-8"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Sparkles className="w-5 h-5 text-orange-400" />
              <span className="text-orange-300 font-medium">Prêt à transformer votre quotidien ?</span>
            </motion.div>

            <motion.h2
              className="text-5xl sm:text-6xl font-black text-white mb-6 leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Essayez GS Auto{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-400 to-pink-400">
                dès aujourd&apos;hui
              </span>
            </motion.h2>

            <motion.p
              className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Rejoignez des centaines de professionnels qui ont déjà révolutionné leur gestion de dossiers bris de glace.
              Commencez votre essai gratuit et découvrez la différence.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  href="https://app.gservicesauto.com/login"
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-10 py-5 text-xl font-bold shadow-2xl hover:shadow-orange-500/50 transform transition-all duration-300"
                >
                  <Rocket className="w-6 h-6 mr-3" />
                  Se connecter à l'application
                </Button>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  href="/demo"
                  variant="outline"
                  className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50 px-10 py-5 text-xl font-semibold backdrop-blur-sm"
                >
                  Voir la démo
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="flex flex-wrap justify-center items-center gap-8 text-gray-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Essai gratuit 30 jours</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Configuration en 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-sm">Support prioritaire inclus</span>
              </div>
            </motion.div>

            {/* Floating elements */}
            <motion.div
              className="absolute top-20 left-20 w-4 h-4 bg-orange-400 rounded-full opacity-30"
              animate={{ y: [0, -30, 0], opacity: [0.3, 0.8, 0.3] }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-20 right-20 w-3 h-3 bg-red-400 rounded-full opacity-30"
              animate={{ y: [0, 25, 0], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
            />
            <motion.div
              className="absolute top-1/2 left-10 w-2 h-2 bg-yellow-400 rounded-full opacity-30"
              animate={{ x: [0, 20, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{ duration: 7, repeat: Infinity, delay: 2 }}
            />
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}
