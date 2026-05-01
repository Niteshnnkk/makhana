"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Language = "fr" | "en";

interface Translations {
  [key: string]: { fr: string; en: string };
}

const translations: Translations = {
  // Nav
  "nav.about": { fr: "À Propos", en: "About" },
  "nav.origin": { fr: "Origine", en: "Origin" },
  "nav.products": { fr: "Produits", en: "Products" },
  "nav.apero": { fr: "L'Apéro", en: "Apéro" },
  "nav.nutrition": { fr: "Nutrition", en: "Nutrition" },
  "nav.contact": { fr: "Contact", en: "Contact" },

  // Hero
  "hero.headline": { fr: "Le Snack Premium\nqui Révolutionne\nl'Apéro", en: "The Premium Snack\nthat Revolutionizes\nApéritif" },
  "hero.sub": { fr: "Découvrez le makhana — un super-aliment ancestral d'Inde, réinventé pour le palais français.", en: "Discover makhana — an ancient Indian superfood, reimagined for the French palate." },
  "hero.cta": { fr: "Découvrir Nos Saveurs", en: "Discover Our Flavors" },

  // About
  "about.tag": { fr: "Qu'est-ce que le Makhana ?", en: "What is Makhana?" },
  "about.title": { fr: "Un Trésor Nutritionnel\nVenu d'Orient", en: "A Nutritional Treasure\nFrom the East" },
  "about.p1": { fr: "Le makhana, ou noix de lotus (fox nuts), est un super-aliment consommé depuis des millénaires en Asie. Ces graines de lotus éclatées sont naturellement légères, croquantes et délicieuses.", en: "Makhana, or lotus seeds (fox nuts), is a superfood consumed for millennia in Asia. These popped lotus seeds are naturally light, crunchy, and delicious." },
  "about.p2": { fr: "Riche en protéines, sans gluten, faible en calories et plein d'antioxydants — le makhana est l'alternative saine parfaite aux chips et aux snacks traditionnels.", en: "Rich in protein, gluten-free, low in calories, and full of antioxidants — makhana is the perfect healthy alternative to chips and traditional snacks." },
  "about.benefit1": { fr: "Sans Gluten", en: "Gluten Free" },
  "about.benefit2": { fr: "Riche en Protéines", en: "Protein Rich" },
  "about.benefit3": { fr: "Faible en Calories", en: "Low Calorie" },
  "about.benefit4": { fr: "100% Naturel", en: "100% Natural" },

  // Origin
  "origin.tag": { fr: "Notre Histoire", en: "Our Story" },
  "origin.title": { fr: "Du Bihar à Votre Table", en: "From Bihar to Your Table" },
  "origin.p1": { fr: "Nos makhanas sont récoltés avec soin dans les eaux pures du Bihar, en Inde — berceau mondial de cette graine de lotus précieuse. Chaque grain est sélectionné à la main par des artisans locaux qui perpétuent un savoir-faire ancestral.", en: "Our makhanas are carefully harvested from the pure waters of Bihar, India — the global cradle of this precious lotus seed. Each grain is hand-selected by local artisans who carry on ancestral craftsmanship." },
  "origin.p2": { fr: "Nous travaillons directement avec les producteurs, assurant une traçabilité complète et un commerce équitable qui soutient les communautés locales.", en: "We work directly with producers, ensuring complete traceability and fair trade that supports local communities." },

  // Products
  "products.tag": { fr: "Nos Saveurs", en: "Our Flavors" },
  "products.title": { fr: "Quatre Saveurs,\nUne Passion", en: "Four Flavors,\nOne Passion" },
  "products.sub": { fr: "Chaque saveur est une invitation au voyage, créée avec des ingrédients naturels et une touche française.", en: "Each flavor is an invitation to travel, crafted with natural ingredients and a French touch." },

  // Apero
  "apero.tag": { fr: "L'Art de l'Apéro", en: "The Art of Apéro" },
  "apero.title": { fr: "Réinventez Votre\nApéritif", en: "Reinvent Your\nApéritif" },
  "apero.p1": { fr: "L'apéro, c'est sacré en France. NUPY s'inscrit dans cette tradition avec un snack qui allie plaisir et bien-être. Léger, croquant et savoureux — parfait pour accompagner vos moments de partage.", en: "Apéro is sacred in France. NUPY fits into this tradition with a snack that combines pleasure and well-being. Light, crunchy, and flavorful — perfect for your shared moments." },
  "apero.p2": { fr: "Que ce soit avec un verre de vin, une bière artisanale ou un cocktail, le makhana NUPY sublime chaque instant.", en: "Whether with a glass of wine, a craft beer, or a cocktail, NUPY makhana elevates every moment." },

  // Nutrition
  "nutrition.tag": { fr: "Valeurs Nutritionnelles", en: "Nutritional Values" },
  "nutrition.title": { fr: "La Santé Dans\nChaque Bouchée", en: "Health In\nEvery Bite" },

  // Trust
  "trust.tag": { fr: "Confiance", en: "Trust" },
  "trust.title": { fr: "20+ Ans d'Expertise\nen Packaging", en: "20+ Years of Packaging\nExpertise" },
  "trust.p1": { fr: "Avec plus de 20 ans d'expérience dans l'industrie de l'emballage alimentaire, nous maîtrisons chaque aspect de la chaîne de qualité — de la source au consommateur.", en: "With over 20 years of experience in the food packaging industry, we master every aspect of the quality chain — from source to consumer." },
  "trust.stat1": { fr: "Années d'Expérience", en: "Years of Experience" },
  "trust.stat2": { fr: "Pays Desservis", en: "Countries Served" },
  "trust.stat3": { fr: "Produits Emballés", en: "Products Packaged" },
  "trust.stat4": { fr: "Satisfaction Client", en: "Client Satisfaction" },

  // B2B
  "b2b.tag": { fr: "Partenariat B2B", en: "B2B Partnership" },
  "b2b.title": { fr: "Travaillons Ensemble", en: "Let's Work Together" },
  "b2b.sub": { fr: "Vous êtes distributeur, grossiste ou détaillant ? Contactez-nous pour découvrir nos offres B2B.", en: "Are you a distributor, wholesaler, or retailer? Contact us to discover our B2B offers." },
  "b2b.name": { fr: "Nom complet", en: "Full name" },
  "b2b.email": { fr: "Email professionnel", en: "Business email" },
  "b2b.company": { fr: "Entreprise", en: "Company" },
  "b2b.country": { fr: "Pays", en: "Country" },
  "b2b.message": { fr: "Votre message", en: "Your message" },
  "b2b.submit": { fr: "Envoyer la Demande", en: "Send Inquiry" },

  // Benefits section
  "benefits.tag": { fr: "Bienfaits", en: "Benefits" },
  "benefits.title": { fr: "Pourquoi Choisir\nNUPY Makhana ?", en: "Why Choose\nNUPY Makhana?" },
  "benefits.card1.title": { fr: "Sans Gluten", en: "Gluten Free" },
  "benefits.card1.desc": { fr: "Naturellement sans gluten pour un plaisir accessible à tous.", en: "Naturally gluten-free for a pleasure accessible to all." },
  "benefits.card2.title": { fr: "Riche en Protéines", en: "Protein Rich" },
  "benefits.card2.desc": { fr: "9.7g de protéines par 100g pour soutenir votre corps.", en: "9.7g of protein per 100g to fuel your body." },
  "benefits.card3.title": { fr: "Faible en Calories", en: "Low Calorie" },
  "benefits.card3.desc": { fr: "Un encas léger sans compromis sur le goût.", en: "A light snack without compromising taste." },
  "benefits.card4.title": { fr: "100% Naturel", en: "100% Natural" },
  "benefits.card4.desc": { fr: "Aucun additif artificiel, que de la nature pure.", en: "No artificial additives, just pure nature." },

  // Ingredients section
  "ingredients.tag": { fr: "Nos Ingrédients", en: "Our Ingredients" },
  "ingredients.title": { fr: "Des Ingrédients\nSoigneusement Sélectionnés", en: "Carefully Selected\nIngredients" },
  "ingredients.sub": { fr: "Chaque ingrédient est choisi avec soin pour créer une expérience gustative unique.", en: "Each ingredient is carefully chosen to create a unique taste experience." },
  "ingredients.item1.name": { fr: "Graines de Lotus", en: "Lotus Seeds" },
  "ingredients.item1.desc": { fr: "Récoltées dans les eaux pures du Bihar, riches en nutriments essentiels.", en: "Harvested from the pure waters of Bihar, rich in essential nutrients." },
  "ingredients.item2.name": { fr: "Huile d'Olive", en: "Olive Oil" },
  "ingredients.item2.desc": { fr: "Huile d'olive extra vierge pour une cuisson saine et savoureuse.", en: "Extra virgin olive oil for healthy and flavorful cooking." },
  "ingredients.item3.name": { fr: "Sel de l'Himalaya", en: "Himalayan Salt" },
  "ingredients.item3.desc": { fr: "Minerais naturels pour un goût pur et authentique.", en: "Natural minerals for a pure and authentic taste." },
  "ingredients.item4.name": { fr: "Peri Peri", en: "Peri Peri" },
  "ingredients.item4.desc": { fr: "Épices africaines audacieuses pour les amateurs de sensations fortes.", en: "Bold African spices for thrill-seeking taste buds." },
  "ingredients.item5.name": { fr: "Fromage Premium", en: "Premium Cheese" },
  "ingredients.item5.desc": { fr: "Fromage artisanal français pour une saveur crémeuse irrésistible.", en: "French artisanal cheese for an irresistible creamy flavor." },
  "ingredients.item6.name": { fr: "Herbes de Provence", en: "Herbs de Provence" },
  "ingredients.item6.desc": { fr: "Un bouquet aromatique méditerranéen frais et léger.", en: "A fresh and light Mediterranean aromatic bouquet." },

  // Footer
  "footer.tagline": { fr: "Le snack premium qui réinvente l'apéro français avec un super-aliment ancestral d'Inde.", en: "The premium snack reinventing French apéro with an ancient Indian superfood." },
  "footer.links": { fr: "Liens Rapides", en: "Quick Links" },
  "footer.contact": { fr: "Contact", en: "Contact" },
  "footer.rights": { fr: "Tous droits réservés.", en: "All rights reserved." },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
