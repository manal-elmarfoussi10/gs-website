"use client";
import { useState } from "react";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { motion } from "framer-motion";
import {
  Scale,
  ChevronDown
} from "lucide-react";

export default function MentionsLegales() {
  const [expandedSection, setExpandedSection] = useState<number | null>(null);

  const faqs = [
    {
      question: "Éditeur du site",
      answer: "GS Auto — Gestion Services Auto, Société par actions simplifiée (SAS), Capital social : 50 000 €, RCS Paris : 123 456 789, SIRET : 123 456 789 00012, Code APE : 6201Z, TVA intracommunautaire : FR 12 345 678 901"
    },
    {
      question: "Directeur de la publication",
      answer: "M. Jean Dupont, Président Directeur Général, Contact : contact@gsauto.fr"
    },
    {
      question: "Hébergement",
      answer: "Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis"
    },
    {
      question: "Propriété intellectuelle",
      answer: "L'ensemble du contenu de ce site (textes, images, graphismes, logos, icônes, sons, logiciels) est protégé par le droit d'auteur. Toute reproduction, distribution, modification ou exploitation, même partielle, est interdite sans autorisation préalable écrite de GS Auto. Les marques citées appartiennent à leurs propriétaires respectifs."
    },
    {
      question: "Données personnelles",
      answer: "Conformément à la loi Informatique et Libertés du 6 janvier 1978 modifiée et au RGPD, vous disposez d'un droit d'accès, de rectification, de suppression et d'opposition aux données vous concernant. Pour exercer ces droits, contactez-nous à l'adresse : dpo@gsauto.fr. Consultez notre politique de confidentialité pour plus de détails."
    },
    {
      question: "Cookies",
      answer: "Ce site utilise des cookies techniques nécessaires au fonctionnement du site. Aucun cookie de tracking n'est utilisé sans votre consentement. Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur."
    },
    {
      question: "Responsabilité",
      answer: "GS Auto s'efforce d'assurer l'exactitude des informations diffusées sur ce site, mais ne peut garantir leur exhaustivité ou leur actualité. GS Auto ne saurait être tenue responsable des dommages directs ou indirects résultant de l'utilisation de ce site. Les liens vers d'autres sites ne constituent pas une approbation de leur contenu."
    },
    {
      question: "Droit applicable",
      answer: "Le présent site est soumis au droit français. En cas de litige, les tribunaux français seront seuls compétents."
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
                <Scale className="w-5 h-5 text-orange-600" />
                <span className="text-orange-700 font-medium">Mentions légales</span>
              </motion.div>

              <motion.h1
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Informations{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-blue-500">
                  légales
                </span>
              </motion.h1>

              <motion.p
                className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Conformément à la loi, voici les informations légales relatives à GS Auto
                et à l&apos;utilisation de ce site internet.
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
