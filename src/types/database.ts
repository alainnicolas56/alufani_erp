// Types pour la base de données MySQL
export interface Client {
  id: number;
  nom: string;
  prenom?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  ville?: string;
  code_postal?: string;
  pays?: string;
  numero_tva?: string;
  date_creation: Date;
  date_modification: Date;
  actif: boolean;
}

export interface Article {
  id: number;
  designation: string;
  description?: string;
  prix_unitaire: number;
  unite?: string;
  taux_tva: number;
  code_article?: string;
  stock_quantite?: number;
  stock_minimum?: number;
  categorie?: string;
  actif: boolean;
  date_creation: Date;
  date_modification: Date;
}

export interface Facture {
  id: number;
  numero_facture: string;
  client_id: number;
  date_facture: Date;
  date_echeance?: Date;
  statut: "brouillon" | "envoyee" | "payee" | "annulee";
  sous_total: number;
  montant_tva: number;
  montant_total: number;
  devise: string;
  notes?: string;
  conditions_paiement?: string;
  methode_paiement?: string;
  reference_paiement?: string;
  date_paiement?: Date;
  date_creation: Date;
  date_modification: Date;

  // Relations
  client?: Client;
  lignes?: LigneFacture[];
  paiements?: Paiement[];
}

export interface LigneFacture {
  id: number;
  facture_id: number;
  article_id?: number;
  designation: string;
  description?: string;
  quantite: number;
  prix_unitaire: number;
  montant_ligne: number;
  taux_tva: number;
  montant_tva: number;
  ordre_ligne: number;
  date_creation: Date;

  // Relations
  article?: Article;
}

export interface Devis {
  id: number;
  numero_devis: string;
  client_id: number;
  date_devis: Date;
  date_validite?: Date;
  statut: "brouillon" | "envoye" | "accepte" | "refuse" | "expire";
  sous_total: number;
  montant_tva: number;
  montant_total: number;
  devise: string;
  notes?: string;
  conditions?: string;
  facture_id?: number;
  date_creation: Date;
  date_modification: Date;

  // Relations
  client?: Client;
  lignes?: LigneDevis[];
  facture?: Facture;
}

export interface LigneDevis {
  id: number;
  devis_id: number;
  article_id?: number;
  designation: string;
  description?: string;
  quantite: number;
  prix_unitaire: number;
  montant_ligne: number;
  taux_tva: number;
  montant_tva: number;
  ordre_ligne: number;
  date_creation: Date;

  // Relations
  article?: Article;
}

export interface Paiement {
  id: number;
  facture_id: number;
  montant: number;
  date_paiement: Date;
  methode_paiement: string;
  reference_paiement?: string;
  stripe_payment_intent_id?: string;
  statut: "en_attente" | "reussi" | "echec" | "rembourse";
  notes?: string;
  date_creation: Date;
}

// Types pour les formulaires et l'interface
export interface NouvelleFactureData {
  client_id: number;
  date_facture: string;
  date_echeance?: string;
  notes?: string;
  conditions_paiement?: string;
  lignes: NouveauLigneFacture[];
}

export interface NouveauLigneFacture {
  article_id?: number;
  designation: string;
  description?: string;
  quantite: number;
  prix_unitaire: number;
  taux_tva: number;
}

export interface Commande {
  id: number;
  numero_commande: string;
  client_id: number;
  date_commande: Date;
  date_livraison_prevue?: Date;
  statut:
    | "brouillon"
    | "confirmee"
    | "en_preparation"
    | "expediee"
    | "livree"
    | "annulee";
  sous_total: number;
  montant_tva: number;
  montant_total: number;
  devise: string;
  notes?: string;
  adresse_livraison?: string;
  transporteur?: string;
  numero_suivi?: string;
  date_creation: Date;
  date_modification: Date;

  // Relations
  client?: Client;
  lignes?: LigneCommande[];
}

export interface LigneCommande {
  id: number;
  commande_id: number;
  article_id?: number;
  designation: string;
  description?: string;
  quantite: number;
  prix_unitaire: number;
  taux_tva: number;
  montant_ht: number;
  montant_tva: number;
  montant_ttc: number;

  // Relations
  article?: Article;
}

export interface NouveauDevisData {
  client_id: number;
  date_devis: string;
  date_validite?: string;
  notes?: string;
  conditions?: string;
  lignes: NouveauLigneDevis[];
}

export interface NouveauLigneDevis {
  article_id?: number;
  designation: string;
  description?: string;
  quantite: number;
  prix_unitaire: number;
  taux_tva: number;
}

// Types pour les filtres et recherches
export interface FactureFilters {
  statut?: string;
  client_id?: number;
  date_debut?: string;
  date_fin?: string;
  numero_facture?: string;
}

export interface ClientFilters {
  nom?: string;
  email?: string;
  ville?: string;
  actif?: boolean;
}

export interface ArticleFilters {
  designation?: string;
  categorie?: string;
  actif?: boolean;
}

// Type pour les statistiques
export interface StatistiquesDashboard {
  factures_total: number;
  factures_en_attente: number;
  factures_payees: number;
  chiffre_affaires_mois: number;
  chiffre_affaires_annee: number;
  clients_actifs: number;
  articles_en_stock: number;
}
