// Utilitaire pour initialiser les produits et prix Stripe
// Ce script doit être exécuté une seule fois pour configurer Stripe

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

interface ServiceProduct {
  name: string;
  description: string;
  price: number; // en centimes
  type: 'ponctuel' | 'mensuel' | 'abonnement';
  interval?: 'month' | 'year';
}

// Configuration des services ALUFANI
const ALUFANI_SERVICES: ServiceProduct[] = [
  // Services Ponctuels
  {
    name: 'Consultation Technique',
    description: 'Consultation technique ponctuelle pour votre projet',
    price: 15000, // 150€
    type: 'ponctuel'
  },
  {
    name: 'Audit de Sécurité',
    description: 'Audit complet de sécurité de votre infrastructure',
    price: 50000, // 500€
    type: 'ponctuel'
  },
  {
    name: 'Formation Équipe',
    description: 'Formation personnalisée pour votre équipe',
    price: 80000, // 800€
    type: 'ponctuel'
  },

  // Services Mensuels
  {
    name: 'Support Technique',
    description: 'Support technique mensuel avec assistance prioritaire',
    price: 20000, // 200€/mois
    type: 'mensuel',
    interval: 'month'
  },
  {
    name: 'Maintenance Préventive',
    description: 'Maintenance préventive mensuelle de vos systèmes',
    price: 35000, // 350€/mois
    type: 'mensuel',
    interval: 'month'
  },
  {
    name: 'Monitoring Avancé',
    description: 'Surveillance continue avec rapports mensuels',
    price: 25000, // 250€/mois
    type: 'mensuel',
    interval: 'month'
  },

  // Services Abonnement Annuel
  {
    name: 'Pack Entreprise',
    description: 'Solution complète pour entreprise avec support premium',
    price: 480000, // 4800€/an (400€/mois)
    type: 'abonnement',
    interval: 'year'
  },
  {
    name: 'Pack Startup',
    description: 'Solution adaptée aux startups et PME',
    price: 240000, // 2400€/an (200€/mois)
    type: 'abonnement',
    interval: 'year'
  },
  {
    name: 'Pack Premium',
    description: 'Solution premium avec tous les services inclus',
    price: 720000, // 7200€/an (600€/mois)
    type: 'abonnement',
    interval: 'year'
  }
];

export async function initializeStripeProducts() {
  console.log('🚀 Initialisation des produits Stripe pour ALUFANI...');
  
  const results = [];

  for (const service of ALUFANI_SERVICES) {
    try {
      console.log(`📦 Création du produit: ${service.name}`);

      // Créer le produit
      const product = await stripe.products.create({
        name: service.name,
        description: service.description,
        metadata: {
          serviceType: service.type,
          company: 'ALUFANI'
        }
      });

      console.log(`✅ Produit créé: ${product.id}`);

      // Créer le prix
      const priceData: Stripe.PriceCreateParams = {
        product: product.id,
        unit_amount: service.price,
        currency: 'eur',
        metadata: {
          serviceType: service.type,
          company: 'ALUFANI'
        }
      };

      // Ajouter la récurrence si nécessaire
      if (service.type !== 'ponctuel' && service.interval) {
        priceData.recurring = {
          interval: service.interval
        };
      }

      const price = await stripe.prices.create(priceData);

      console.log(`💰 Prix créé: ${price.id} - ${service.price / 100}€${service.interval ? `/${service.interval}` : ''}`);

      results.push({
        serviceType: service.type,
        name: service.name,
        productId: product.id,
        priceId: price.id,
        amount: service.price / 100,
        interval: service.interval || 'one_time'
      });

    } catch (error) {
      console.error(`❌ Erreur lors de la création de ${service.name}:`, error);
    }
  }

  console.log('\n📋 Résumé des produits créés:');
  console.table(results);

  return results;
}

export async function listStripeProducts() {
  console.log('📋 Liste des produits Stripe existants:');
  
  try {
    const products = await stripe.products.list({ limit: 100 });
    const prices = await stripe.prices.list({ limit: 100 });

    const productsWithPrices = products.data.map(product => {
      const productPrices = prices.data.filter(price => price.product === product.id);
      return {
        id: product.id,
        name: product.name,
        description: product.description,
        prices: productPrices.map(price => ({
          id: price.id,
          amount: price.unit_amount ? price.unit_amount / 100 : 0,
          currency: price.currency,
          recurring: price.recurring ? `${price.recurring.interval}` : 'one_time'
        }))
      };
    });

    console.table(productsWithPrices);
    return productsWithPrices;

  } catch (error) {
    console.error('❌ Erreur lors de la récupération des produits:', error);
    return [];
  }
}

export async function deleteAllStripeProducts() {
  console.log('🗑️  Suppression de tous les produits Stripe...');
  
  try {
    const products = await stripe.products.list({ limit: 100 });
    
    for (const product of products.data) {
      await stripe.products.update(product.id, { active: false });
      console.log(`❌ Produit désactivé: ${product.name}`);
    }

    console.log('✅ Tous les produits ont été désactivés');
    
  } catch (error) {
    console.error('❌ Erreur lors de la suppression des produits:', error);
  }
}

// Fonction pour mettre à jour le mapping des prix dans le code
export function generatePriceMappingCode(products: any[]) {
  console.log('\n📝 Code à copier dans src/lib/stripe.ts:');
  console.log('\n// Mapping des services vers les Price IDs Stripe');
  console.log('const PRICE_MAPPING: { [key: string]: string } = {');
  
  products.forEach(product => {
    if (product.prices.length > 0) {
      const serviceId = product.name.toLowerCase().replace(/[^a-z0-9]/g, '_');
      console.log(`  '${serviceId}': '${product.prices[0].id}', // ${product.name}`);
    }
  });
  
  console.log('};');
}

// Script principal d'initialisation
if (require.main === module) {
  async function main() {
    const args = process.argv.slice(2);
    const command = args[0];

    switch (command) {
      case 'init':
        const products = await initializeStripeProducts();
        generatePriceMappingCode(products);
        break;
        
      case 'list':
        await listStripeProducts();
        break;
        
      case 'clean':
        await deleteAllStripeProducts();
        break;
        
      default:
        console.log(`
🔧 Utilitaire de configuration Stripe pour ALUFANI

Usage:
  npm run stripe:init   - Initialiser les produits et prix
  npm run stripe:list   - Lister les produits existants  
  npm run stripe:clean  - Supprimer tous les produits

Examples:
  node scripts/stripe-setup.js init
  node scripts/stripe-setup.js list
  node scripts/stripe-setup.js clean
        `);
    }
  }

  main().catch(console.error);
}
