"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  Play,
  PlayCircle,
  CheckCircle,
  Star,
  Users,
  FileText,
  CreditCard,
  Calendar,
  BarChart3,
  Shield,
  ArrowRight,
  Sparkles,
  Monitor,
  Smartphone,
  Tablet,
  Eye,
  MousePointer,
  Zap
} from "lucide-react";

export default function Demo() {
  const [activeDemo, setActiveDemo] = useState(0);

  const demoFeatures = [
    {
      icon: FileText,
      title: "Gestion des dossiers",
      description: "Créez et gérez vos dossiers bris de glace en quelques clics",
      demo: "Création d'un nouveau dossier avec toutes les informations nécessaires"
    },
    {
      icon: Users,
      title: "Gestion clients",
      description: "Centralisez toutes les informations clients",
      demo: "Base de données clients avec historique complet"
    },
    {
      icon: CreditCard,
      title: "Devis & facturation",
      description: "Générez des devis et factures automatiquement",
      demo: "Modèles personnalisables et génération instantanée"
    },
    {
      icon: Calendar,
      title: "Planification",
      description: "Organisez vos interventions avec un calendrier intelligent",
      demo: "Interface calendrier avec drag & drop"
    },
    {
      icon: BarChart3,
      title: "Rapports & statistiques",
      description: "Analysez votre activité avec des rapports détaillés",
      demo: "Tableaux de bord en temps réel"
    },
    {
      icon: Shield,
      title: "Archivage sécurisé",
      description: "Stockage sécurisé de tous vos documents",
      demo: "Archivage automatique et recherche avancée"
    }
  ];

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Gérante d'atelier",
      company: "Auto Plus",
      content: "La démo m'a convaincu ! L'interface est intuitive et les fonctionnalités correspondent parfaitement à nos besoins.",
      rating: 5
    },
    {
      name: "Pierre Martin",
      role: "Responsable technique",
      company: "Carrosserie Express",
      content: "Après la démo, nous avons gagné 2h par jour sur la gestion administrative. Excellent retour sur investissement.",
      rating: 5
    },
    {
      name: "Sophie Laurent",
      role: "Directrice",
      company: "Vitre Plus",
      content: "Le support pendant la démo était exceptionnel. Toutes nos questions ont trouvé réponse.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-orange-50">
      <Nav />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <motion.div
            className="absolute top-20 left-20 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-20 right-20 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
          />
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 bg-orange-100/80 border border-orange-200 rounded-full px-6 py-3 mb-8"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Monitor className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-medium">Découvrez la démo interactive</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Testez GS Auto{" "}
                <span className="text-orange-500">
                  gratuitement
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
              Découvrez toutes les fonctionnalités de notre plateforme en quelques minutes.
                Essayez GS Auto gratuitement pour 1 mois et découvrez comment notre plateforme peut transformer votre activité.
              </motion.p>


            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Découvrez nos{" "}
                <span className="text-orange-500">
                  fonctionnalités
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Explorez les outils qui révolutionnent la gestion de votre activité de bris de glace.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Demo Features List */}
            <div className="space-y-6">
              {demoFeatures.map((feature, index) => (
                <Reveal key={index}>
                  <motion.div
                    className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
                      activeDemo === index
                        ? 'border-orange-500 bg-orange-50 shadow-lg'
                        : 'border-gray-200 hover:border-orange-300 hover:bg-gray-50'
                    }`}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    onClick={() => setActiveDemo(index)}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center gap-4">
                      <motion.div
                        className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          activeDemo === index
                            ? 'bg-orange-500 text-white'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <feature.icon className="w-6 h-6" />
                      </motion.div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                        <p className="text-gray-600 mb-2">{feature.description}</p>
                        {activeDemo === index && (
                          <motion.p
                            className="text-orange-600 font-medium"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            {feature.demo}
                          </motion.p>
                        )}
                      </div>
                      <motion.div
                        animate={{ rotate: activeDemo === index ? 90 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                      <ArrowRight className={`w-6 h-6 ${
                        activeDemo === index ? 'text-orange-500' : 'text-gray-400'
                      }`} />
                      </motion.div>
                    </div>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            {/* Demo Screen Mockup */}
            <div className="relative">
              <Reveal>
                <motion.div
                  className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-8 shadow-2xl"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  {/* Browser Header */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    </div>
                    <div className="flex-1 bg-gray-700 rounded-lg px-4 py-2 text-center text-gray-300 text-sm">
                      gsauto.com/demo
                    </div>
                  </div>

                  {/* Demo Content */}
                  <motion.div
                    key={activeDemo}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    <div className="bg-gray-800 rounded-xl p-6">
                      <h4 className="text-white text-xl font-bold mb-4">
                        {demoFeatures[activeDemo].title}
                      </h4>
                      <div className="space-y-3">
                        <div className="bg-gray-700 h-4 rounded animate-pulse"></div>
                        <div className="bg-gray-700 h-4 rounded w-3/4 animate-pulse"></div>
                        <div className="bg-gray-700 h-4 rounded w-1/2 animate-pulse"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-600 text-white p-4 rounded-xl text-center">
                        <MousePointer className="w-8 h-8 mx-auto mb-2" />
                        <span className="text-sm font-medium">Clic interactif</span>
                      </div>
                      <div className="bg-purple-600 text-white p-4 rounded-xl text-center">
                        <Eye className="w-8 h-8 mx-auto mb-2" />
                        <span className="text-sm font-medium">Navigation</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Floating Elements */}
                  <motion.div
                    className="absolute top-4 right-4 w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center"
                    animate={{
                      scale: [1, 1.1, 1],
                      rotate: [0, 360]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>



      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Ils ont testé la{" "}
                <span className="text-orange-500">
                  démo
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Découvrez les retours de nos utilisateurs après leur première démo.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Reveal key={index}>
                <motion.div
                  className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-gray-600 text-sm">{testimonial.role}</p>
                    <p className="text-orange-600 text-sm font-medium">{testimonial.company}</p>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>



      <Footer />
    </div>
  );
}
