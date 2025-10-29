"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  Users,
  Target,
  Award,
  Heart,
  TrendingUp,
  Shield,
  Lightbulb,
  Globe,
  Star,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Building,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Clock,
  FileText
} from "lucide-react";

export default function QuiSommesNous() {
  const [activeValue, setActiveValue] = useState(0);

  const values = [
    {
      icon: Shield,
      title: "Fiabilité",
      description: "Nous garantissons la sécurité et la confidentialité de vos données avec des standards élevés.",
      details: "Chiffrement SSL, sauvegardes quotidiennes, conformité RGPD"
    },
    {
      icon: Heart,
      title: "Proximité",
      description: "Un accompagnement personnalisé et un support réactif pour tous nos clients.",
      details: "Support technique dédié, formation équipe, assistance 24/7"
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Nous investissons constamment dans la recherche et le développement de nouvelles technologies.",
      details: "IA intégrée, automatisation intelligente, mises à jour régulières"
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Nous travaillons main dans la main avec nos clients pour comprendre leurs besoins.",
      details: "Écoute active, co-construction, partenariats stratégiques"
    }
  ];

  const team = [
    {
      name: "Jean Dupont",
      role: "CEO & Fondateur",
      bio: "Expert en transformation digitale avec 15 ans d'expérience dans le secteur automobile.",
      image: "/team/jean.jpg",
      linkedin: "#"
    },
    {
      name: "Marie Martin",
      role: "CTO",
      bio: "Ingénieure en informatique spécialisée dans les solutions SaaS et l'IA.",
      image: "/team/marie.jpg",
      linkedin: "#"
    },
    {
      name: "Pierre Durand",
      role: "Directeur Commercial",
      bio: "Spécialiste du développement commercial dans le secteur des services automobiles.",
      image: "/team/pierre.jpg",
      linkedin: "#"
    },
    {
      name: "Sophie Leroy",
      role: "Responsable Support",
      bio: "Experte en relation client avec une passion pour l'accompagnement utilisateur.",
      image: "/team/sophie.jpg",
      linkedin: "#"
    }
  ];

  const achievements = [
    { number: "500+", label: "Clients satisfaits", icon: Users },
    { number: "50K+", label: "Dossiers traités", icon: FileText },
    { number: "99.9%", label: "Taux de disponibilité", icon: Shield },
    { number: "24/7", label: "Support client", icon: Clock }
  ];

  const milestones = [
    {
      year: "2018",
      title: "Création de GS Auto",
      description: "Naissance du projet avec une vision claire : digitaliser l'industrie du bris de glace."
    },
    {
      year: "2019",
      title: "Premiers clients",
      description: "Lancement de la plateforme avec nos premiers partenaires ateliers."
    },
    {
      year: "2020",
      title: "Expansion nationale",
      description: "Déploiement dans toute la France avec plus de 100 clients actifs."
    },
    {
      year: "2021",
      title: "Innovation technologique",
      description: "Intégration de l'IA et automatisation des processus administratifs."
    },
    {
      year: "2022",
      title: "Internationalisation",
      description: "Ouverture vers l'Europe avec nos premiers clients belges et suisses."
    },
    {
      year: "2023",
      title: "Nouvelles fonctionnalités",
      description: "Lancement du module recouvrement et optimisation de l'expérience utilisateur."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white text-neutral-900">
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
            className="absolute bottom-20 right-20 w-80 h-80 bg-orange-200/20 rounded-full blur-3xl"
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
                <Building className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-medium">À propos de nous</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                L&apos;histoire{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                  derrière
                </span>
                GS Auto
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Depuis 2018, nous révolutionnons la gestion des bris de glace en France et en Europe.
                Découvrez notre parcours, nos valeurs et l&apos;équipe passionnée qui fait de GS Auto une référence.
              </motion.p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                  Notre{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                    mission
                  </span>
                </h2>
                <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                  Simplifier et optimiser la gestion des bris de glace pour les professionnels du secteur automobile.
                  Nous croyons que la technologie doit servir l&apos;excellence du service client.
                </p>
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Digitalisation complète des processus</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Accompagnement personnalisé</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Innovation technologique continue</span>
                  </motion.div>
                </div>
              </motion.div>
            </Reveal>

            <Reveal>
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 text-white">
                  <Target className="w-16 h-16 mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Notre objectif</h3>
                  <p className="text-orange-100 leading-relaxed">
                    Devenir la référence en Europe pour la gestion digitale des bris de glace,
                    en combinant innovation technologique et proximité avec nos clients.
                  </p>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Nos{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                  réalisations
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Des chiffres qui témoignent de notre engagement et de notre croissance.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <Reveal key={index}>
                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                >
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-r from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <achievement.icon className="w-10 h-10 text-white" />
                  </motion.div>
                  <motion.h3
                    className="text-4xl font-black text-gray-900 mb-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
                  >
                    {achievement.number}
                  </motion.h3>
                  <p className="text-gray-600 font-medium">{achievement.label}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision Section */}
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
                Notre{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                  vision
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                L&apos;avenir que nous construisons ensemble pour l&apos;industrie du bris de glace.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Innover pour simplifier</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Nous croyons que la technologie doit être au service de l&apos;excellence opérationnelle.
                  Notre vision est de créer des solutions intuitives qui permettent aux professionnels
                  de se concentrer sur leur cœur de métier.
                </p>
                <div className="space-y-4">
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Automatisation intelligente des processus</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Interface utilisateur moderne et accessible</span>
                  </motion.div>
                  <motion.div
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                  >
                    <CheckCircle className="w-6 h-6 text-orange-500 flex-shrink-0" />
                    <span className="text-gray-700">Support et accompagnement personnalisé</span>
                  </motion.div>
                </div>
              </motion.div>
            </Reveal>

            <Reveal>
              <motion.div
                className="relative"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl p-8 text-white">
                  <Target className="w-16 h-16 mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Notre objectif</h3>
                  <p className="text-orange-100 leading-relaxed">
                    Devenir la référence en Europe pour la gestion digitale des bris de glace,
                    en combinant innovation technologique et proximité avec nos clients.
                  </p>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
                Nos{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600">
                  valeurs
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Les principes qui guident nos actions au quotidien.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Reveal key={index}>
                <motion.div
                  className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeValue === index
                      ? 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-xl scale-105'
                      : 'bg-white text-gray-900 shadow-lg hover:shadow-xl border border-gray-100'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  onClick={() => setActiveValue(index)}
                  whileHover={{ scale: activeValue === index ? 1.05 : 1.02 }}
                >
                  <motion.div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                      activeValue === index ? 'bg-white/20' : 'bg-gradient-to-r from-orange-500 to-orange-600'
                    }`}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <value.icon className={`w-8 h-8 ${
                      activeValue === index ? 'text-white' : 'text-white'
                    }`} />
                  </motion.div>
                  <h3 className={`text-xl font-bold mb-4 ${
                    activeValue === index ? 'text-white' : 'text-gray-900'
                  }`}>
                    {value.title}
                  </h3>
                  <p className={`leading-relaxed ${
                    activeValue === index ? 'text-orange-100' : 'text-gray-600'
                  }`}>
                    {value.description}
                  </p>
                  {activeValue === index && (
                    <motion.p
                      className="text-orange-200 font-medium mt-4 pt-4 border-t border-white/20"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {value.details}
                    </motion.p>
                  )}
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
