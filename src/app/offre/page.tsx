"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  CheckCircle,
  Star,
  Zap,
  Shield,
  Users,
  BarChart3,
  Calendar,
  FileText,
  CreditCard,
  Phone,
  Mail,
  Clock,
  Award,
  Sparkles,
  ArrowRight,
  Play,
  ChevronDown,
  ChevronUp
} from "lucide-react";

export default function Offre() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const router = useRouter();

  const features = [
    {
      icon: FileText,
      title: "Gestion des dossiers",
      description: "Créez et gérez vos dossiers bris de glace en quelques clics. Suivez l'état de chaque dossier en temps réel.",
      benefits: ["Création rapide", "Suivi automatique", "Historique complet"]
    },
    {
      icon: Users,
      title: "Gestion clients",
      description: "Centralisez toutes les informations clients. Historique des interventions et préférences sauvegardées.",
      benefits: ["Base centralisée", "Historique détaillé", "Communication facilitée"]
    },
    {
      icon: CreditCard,
      title: "Devis & facturation",
      description: "Générez des devis professionnels et factures automatiquement. Intégration comptable simplifiée.",
      benefits: ["Modèles personnalisés", "Calcul automatique", "Export comptable"]
    },
    {
      icon: Calendar,
      title: "Planification",
      description: "Organisez vos interventions avec un calendrier intelligent. Notifications automatiques.",
      benefits: ["Vue calendrier", "Rappels automatiques", "Optimisation des tournées"]
    },
    {
      icon: BarChart3,
      title: "Rapports & statistiques",
      description: "Analysez votre activité avec des rapports détaillés. KPI et tableaux de bord personnalisables.",
      benefits: ["Rapports automatiques", "Tableaux de bord", "Export de données"]
    },
    {
      icon: Shield,
      title: "Archivage sécurisé",
      description: "Stockage sécurisé de tous vos documents. Sauvegarde automatique et accès contrôlé.",
      benefits: ["Stockage cloud", "Sauvegarde automatique", "Accès sécurisé"]
    }
  ];

  const plans = [
    {
      name: "GRATUIT",
      price: "0 €",
      period: "HT/dossier",
      description: "30 jours d'essai",
      features: [
        "Gestion des stocks",
        "Création de devis et de factures",
        "Gestion des rendez-vous poseurs (calendrier)",
        "Gestion des dépenses, des produits ainsi que des fournisseurs",
        "Génération de la cession de créance et génération du dossier signé"
      ],
      popular: false,
      cta: "Je m'inscris"
    },
    {
      name: "FORMULE DE GESTION",
      price: "29.90 €",
      period: "HT/dossier",
      description: "1 JETON",
      features: [
        "Génération de la cession de créance",
        "Gestion du sinistre auprès de l'assurance jusqu'au remboursement",
        "Signature électronique du contrat ainsi que téléchargement du dossier signé",
        "Envoi du dossier par lettre recommandée auprès de l'assurance",
        "Envoi de SMS à votre client",
        "Gestion des stocks",
        "Gestion des devis et factures",
        "Gestion des dépenses, des produits et des fournisseurs",
        "Statistiques CA / dépenses / dossiers payés"
      ],
      popular: true,
      cta: "Je m'inscris"
    },
    {
      name: "FORMULE DE RECOUVREMENT",
      price: "89.70 €",
      period: "HT/dossier",
      description: "3 JETONS",
      features: [
        "Audit du dossier via nos juristes expérimentés",
        "Prise en charge contentieuse (mise en demeure)",
        "Prise en charge de la procédure de recouvrement",
        "Création et envoi de l'injonction de payer au tribunal de commerce concerné (Frais en sus)",
        "Mise en place de tous les moyens légaux afin de solder le dossier recouvrement dans les meilleurs délais"
      ],
      popular: false,
      cta: "Je m'inscris"
    }
  ];

  const faqs = [
    {
      question: "Puis-je essayer GS Auto gratuitement ?",
      answer: "Oui ! Nous proposons un essai gratuit de 30 jours sans engagement. Toutes les fonctionnalités sont disponibles pendant cette période."
    },
    {
      question: "Mes données sont-elles sécurisées ?",
      answer: "Absolument. Nous utilisons le chiffrement SSL, des sauvegardes quotidiennes et respectons le RGPD. Vos données restent confidentielles."
    },
    {
      question: "Puis-je annuler à tout moment ?",
      answer: "Oui, vous pouvez résilier votre abonnement à tout moment sans frais. Pas de période d'engagement minimum."
    },
    {
      question: "Le support est-il inclus ?",
      answer: "Oui, selon votre formule. L'Essentiel bénéficie du support email, le Professionnel du support prioritaire, et l'Entreprise du support téléphonique."
    },
    {
      question: "Puis-je changer de formule ?",
      answer: "Bien sûr ! Vous pouvez passer à une formule supérieure à tout moment. La facturation sera ajustée prorata."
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
                <Sparkles className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-medium">Découvrez nos offres</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                La solution{" "}
                <span className="text-orange-500">
                  parfaite
                </span>{" "}
                pour votre activité
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed mb-12"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Choisissez la formule qui correspond à vos besoins. De l'essentiel au complet,
                nous avons la solution idéale pour digitaliser votre gestion de bris de glace.
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <motion.button
                  className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/contact')}
                >
                  Commencer l'essai gratuit
                </motion.button>
                <motion.button
                  className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full font-semibold text-lg hover:border-orange-500 hover:text-orange-500 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/demo')}
                >
                  Voir une démo
                </motion.button>
              </motion.div>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* Features Section */}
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
              Fonctionnalités{" "}
              <span className="text-orange-500">
                puissantes
              </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Découvrez les outils qui révolutionnent la gestion de votre activité de bris de glace.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Reveal key={index}>
                <motion.div
                  className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <motion.div
                    className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.benefits.map((benefit, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center gap-3 text-gray-700"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 + idx * 0.1 }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        {benefit}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Choisissez votre{" "}
              <span className="text-orange-500">
                formule
              </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Des tarifs transparents adaptés à la taille de votre entreprise.
              </p>
            </motion.div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <Reveal key={index}>
                <motion.div
                  className={`relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${
                    plan.popular ? 'border-orange-500 scale-105' : 'border-gray-200'
                  }`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                >
                  {plan.popular && (
                    <motion.div
                      className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-6 py-2 rounded-full font-semibold text-sm"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.5 }}
                    >
                      Le plus populaire
                    </motion.div>
                  )}
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-gray-600 mb-4">{plan.description}</p>
                    <div className="flex items-baseline justify-center">
                      <span className="text-5xl font-black text-gray-900">{plan.price}</span>
                      <span className="text-gray-600 ml-2">/{plan.period}</span>
                    </div>
                  </div>
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-center gap-3 text-gray-700"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.2 + idx * 0.1 }}
                      >
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                        {feature}
                      </motion.li>
                    ))}
                  </ul>
                  <motion.button
                    className={`w-full py-4 rounded-full font-semibold text-lg transition-all duration-300 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg hover:shadow-xl'
                        : 'border-2 border-gray-300 text-gray-700 hover:border-orange-500 hover:text-orange-500'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => router.push('/contact')}
                  >
                    {plan.cta}
                  </motion.button>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Questions{" "}
              <span className="text-orange-500">
                fréquentes
              </span>
              </h2>
              <p className="text-xl text-gray-600">
                Tout ce que vous devez savoir sur GS Auto.
              </p>
            </motion.div>
          </Reveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Reveal key={index}>
                <motion.div
                  className="bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.button
                    className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    whileHover={{ scale: 1.01 }}
                  >
                    <span className="text-lg font-semibold text-gray-900">{faq.question}</span>
                    <motion.div
                      animate={{ rotate: expandedFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-6 h-6 text-gray-500" />
                    </motion.div>
                  </motion.button>
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedFaq === index ? "auto" : 0,
                      opacity: expandedFaq === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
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
