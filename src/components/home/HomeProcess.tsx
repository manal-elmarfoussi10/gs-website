"use client";
import { Reveal } from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Play, Monitor, BarChart3, Users, FolderOpen, Calendar } from "lucide-react";

export default function HomeProcess() {
  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-gray-900 via-slate-800 to-gray-900 relative overflow-hidden">
      {/* Animated background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 12, repeat: Infinity, delay: 2 }}
        />
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3csvg%20width%3d%2260%22%20height%3d%2260%22%20viewBox%3d%220%200%2060%2060%22%20xmlns%3d%22http%3a//www.w3.org/2000/svg%22%3e%3cg%20fill%3d%22none%22%20fill-rule%3d%22evenodd%22%3e%3cg%20fill%3d%22%23ffffff%22%20fill-opacity%3d%220.03%22%3e%3ccircle%20cx%3d%2230%22%20cy%3d%2230%22%20r%3d%221%22/%3e%3c/g%3e%3c/g%3e%3c/svg%3e')] opacity-20"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Découvrez GS Auto en <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-400">action</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Plongez dans l&apos;interface révolutionnaire qui transforme la gestion des dossiers bris de glace
            </p>
          </motion.div>
        </Reveal>

        <div className="grid lg:grid-cols-1 gap-12">
          <Reveal>
            <motion.div
              className="relative rounded-3xl border border-gray-700/50 bg-gray-800/50 backdrop-blur-xl p-8 shadow-2xl overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {/* Main dashboard mockup */}
              <motion.div
                className="aspect-[16/9] w-full rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 relative border border-gray-600/50"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {/* Header */}
                <div className="h-16 bg-gray-800 border-b border-gray-700 flex items-center justify-between px-6">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                      <Monitor className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-white font-semibold">GS Auto Dashboard</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span className="text-gray-300 text-sm">Connecté</span>
                  </div>
                </div>

                {/* Content area */}
                <div className="flex h-full">
                  {/* Sidebar */}
                  <div className="w-64 bg-gray-800/50 border-r border-gray-700 p-4">
                    <div className="space-y-3">
                      <div className="h-10 bg-gray-700/50 rounded-lg flex items-center px-3">
                        <FolderOpen className="w-4 h-4 text-orange-400 mr-3" />
                        <span className="text-gray-300 text-sm">Dossiers</span>
                      </div>
                      <div className="h-10 bg-orange-500/20 border border-orange-500/30 rounded-lg flex items-center px-3">
                        <Users className="w-4 h-4 text-orange-400 mr-3" />
                        <span className="text-orange-300 text-sm font-medium">Clients</span>
                      </div>
                      <div className="h-10 bg-gray-700/50 rounded-lg flex items-center px-3">
                        <Calendar className="w-4 h-4 text-orange-400 mr-3" />
                        <span className="text-gray-300 text-sm">Planning</span>
                      </div>
                      <div className="h-10 bg-gray-700/50 rounded-lg flex items-center px-3">
                        <BarChart3 className="w-4 h-4 text-orange-400 mr-3" />
                        <span className="text-gray-300 text-sm">Rapports</span>
                      </div>
                    </div>
                  </div>

                  {/* Main content */}
                  <div className="flex-1 p-6">
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <motion.div
                        className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-xl p-4"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 3, repeat: Infinity }}
                      >
                        <div className="text-blue-300 text-sm">Dossiers actifs</div>
                        <div className="text-blue-100 text-2xl font-bold">247</div>
                      </motion.div>
                      <motion.div
                        className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl p-4"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                      >
                        <div className="text-green-300 text-sm">Interventions ce mois</div>
                        <div className="text-green-100 text-2xl font-bold">89</div>
                      </motion.div>
                      <motion.div
                        className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-xl p-4"
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 3, repeat: Infinity, delay: 2 }}
                      >
                        <div className="text-purple-300 text-sm">Taux de satisfaction</div>
                        <div className="text-purple-100 text-2xl font-bold">98%</div>
                      </motion.div>
                    </div>

                    <div className="bg-gray-800/30 border border-gray-600/50 rounded-xl p-4">
                      <h3 className="text-white text-lg font-semibold mb-3">Dossiers récents</h3>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                          <div>
                            <div className="text-white font-medium">Dossier #2024-001</div>
                            <div className="text-gray-400 text-sm">Client: Dupont SARL</div>
                          </div>
                          <div className="text-right">
                            <div className="text-green-400 text-sm">En cours</div>
                            <div className="text-gray-400 text-xs">Intervention demain</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                          <div>
                            <div className="text-white font-medium">Dossier #2024-002</div>
                            <div className="text-gray-400 text-sm">Client: Martin Auto</div>
                          </div>
                          <div className="text-right">
                            <div className="text-blue-400 text-sm">Terminé</div>
                            <div className="text-gray-400 text-xs">Facturé</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  className="absolute top-20 right-20 w-4 h-4 bg-orange-400 rounded-full opacity-60"
                  animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute bottom-16 left-16 w-3 h-3 bg-blue-400 rounded-full opacity-60"
                  animate={{ y: [0, 15, 0], opacity: [0.6, 1, 0.6] }}
                  transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
                />
              </motion.div>

              <motion.div
                className="mt-8 text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button href="#contact" className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white px-8 py-4 text-lg font-semibold shadow-2xl hover:shadow-orange-500/25">
                    <Play className="w-5 h-5 mr-2" />
                    Voir la démo complète
                  </Button>
                </motion.div>
                <p className="text-gray-400 mt-3 text-sm">
                  Découvrez toutes les fonctionnalités en action • Pas d&apos;engagement
                </p>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
