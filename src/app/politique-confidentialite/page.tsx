"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  Shield,
  ChevronDown
} from "lucide-react";

export default function PolitiqueConfidentialite() {
  const [expandedSection, setExpandedSection] = useState<number | null>(null);

  const faqs = [
    {
      question: "Collecte des données",
      answer: "Nous collectons uniquement les données nécessaires au fonctionnement de nos services. Données d'identification : nom, prénom, email, téléphone. Données professionnelles : société, poste, secteur d'activité. Données techniques : adresse IP, navigateur, système d'exploitation. Données de navigation : pages visitées, durée de session."
    },
    {
      question: "Finalités du traitement",
      answer: "Fournir nos services de gestion de bris de glace. Communiquer avec vous concernant nos services. Améliorer notre site web et nos services. Respecter nos obligations légales et réglementaires. Prévenir la fraude et assurer la sécurité."
    },
    {
      question: "Base légale du traitement",
      answer: "Exécution d'un contrat : traitement nécessaire à la fourniture de nos services. Intérêt légitime : amélioration de nos services et communication commerciale. Consentement : pour l'envoi de newsletters et communications marketing. Obligation légale : conservation de données pour des raisons fiscales ou juridiques."
    },
    {
      question: "Durée de conservation",
      answer: "Données clients : 5 ans après la fin de la relation contractuelle. Données comptables : 10 ans selon les obligations légales. Données de prospection : 3 ans à compter du dernier contact. Données techniques : 13 mois maximum. Cookies : selon leur finalité (session ou persistant)."
    },
    {
      question: "Sécurité des données",
      answer: "Chiffrement des données en transit (HTTPS/TLS). Stockage sécurisé avec accès contrôlé. Sauvegardes régulières et tests de restauration. Contrôles d'accès stricts (principe du moindre privilège). Surveillance continue des systèmes et détection d'intrusion."
    },
    {
      question: "Partage des données",
      answer: "Sous-traitants : uniquement avec des partenaires certifiés et contractuellement liés. Autorités légales : sur réquisition judiciaire uniquement. Jamais de vente de données à des tiers commerciaux. Transferts hors UE : uniquement avec garanties appropriées (Privacy Shield ou clauses contractuelles)."
    },
    {
      question: "Vos droits",
      answer: "Droit d'accès : connaître les données vous concernant. Droit de rectification : corriger des données inexactes. Droit à l'effacement : supprimer vos données dans certains cas. Droit à la portabilité : récupérer vos données dans un format structuré. Droit d'opposition : refuser certains traitements. Droit à la limitation : bloquer temporairement l'utilisation de vos données."
    },
    {
      question: "Cookies et traceurs",
      answer: "Cookies techniques : essentiels au fonctionnement du site. Cookies analytiques : mesure d'audience (Google Analytics). Cookies de préférences : mémorisation de vos choix. Gestion des cookies : via les paramètres de votre navigateur. Refus des cookies : impact possible sur l'expérience utilisateur."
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
                <Shield className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-medium">Politique de confidentialité</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Protection de vos{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500">
                  données
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                La confidentialité de vos données est notre priorité. Découvrez comment nous
                collectons, utilisons et protégeons vos informations personnelles.
              </motion.p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Reveal key={index}>
                <motion.div
                  className="bg-gray-50 p-6 rounded-2xl border border-gray-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <motion.button
                    className="w-full text-left flex items-center justify-between"
                    onClick={() => setExpandedSection(expandedSection === index ? null : index)}
                  >
                    <h3 className="text-lg font-semibold text-gray-900">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: expandedSection === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-500" />
                    </motion.div>
                  </motion.button>
                  {expandedSection === index && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gray-200"
                    >
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </motion.div>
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
