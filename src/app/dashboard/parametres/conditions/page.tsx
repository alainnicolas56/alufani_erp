"use client";

import React, { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import {
  ArrowLeft,
  FileText,
  Save,
  Download,
  Eye,
  Edit,
  Scale,
  Shield,
  Clock,
  AlertTriangle,
  Hash,
  Building,
  CreditCard,
  Truck,
  RefreshCw,
  Users,
} from "lucide-react";
import Link from "next/link";

export default function ConditionsGeneralesPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Sections disponibles pour la navigation
  const sections = [
    { id: "1", title: "Identification", icon: Building },
    { id: "2", title: "Champ d'application", icon: Scale },
    { id: "3", title: "Commandes", icon: FileText },
    { id: "4", title: "Prix et facturation", icon: CreditCard },
    { id: "5", title: "Paiement", icon: CreditCard },
    { id: "6", title: "Livraison", icon: Truck },
    { id: "7", title: "Réserve de propriété", icon: Shield },
    { id: "8", title: "Garanties", icon: Shield },
    { id: "9", title: "Retours", icon: RefreshCw },
    { id: "10", title: "Rétractation", icon: RefreshCw },
    { id: "11", title: "Données personnelles", icon: Users },
    { id: "12", title: "Force majeure", icon: AlertTriangle },
    { id: "13", title: "Litiges", icon: Scale },
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);

    if (contentRef.current) {
      // Chercher le texte correspondant à la section
      const sectionText = `${sectionId}.`;
      const element = contentRef.current;
      const text = element.textContent || "";
      const index = text.indexOf(sectionText);

      if (index !== -1) {
        // Calculer approximativement la position basée sur le pourcentage
        const scrollPercentage = index / text.length;
        const scrollPosition = scrollPercentage * element.scrollHeight;

        element.scrollTo({
          top: scrollPosition,
          behavior: "smooth",
        });

        toast.success(`Navigation vers la section ${sectionId}`);
      }
    }
  };

  const [conditions, setConditions] = useState(`CONDITIONS GÉNÉRALES DE VENTE
ALUFANI

1. IDENTIFICATION DE L'ENTREPRISE
Dénomination sociale : ALUFANI
Siège social : Rue de Bouttignies, 19A - 6560 ERQUELINNES - Belgique
Numéro d'entreprise BCE : 0613930222
Numéro de TVA : BE0613930222
Téléphone : +32 497 25 69 53
Email : contact@alufani.com
Site web : https://www.alufani.be

2. CHAMP D'APPLICATION
Les présentes conditions générales s'appliquent à toutes les ventes de biens et/ou services effectuées par ALUFANI, ci-après dénommée "le Vendeur", à ses clients, ci-après dénommés "l'Acheteur".

3. COMMANDES ET ACCEPTATION
3.1. Toute commande implique l'acceptation pleine et entière des présentes conditions générales.
3.2. Les commandes ne sont définitives qu'après confirmation écrite du Vendeur.
3.3. Le Vendeur se réserve le droit de refuser toute commande pour un motif légitime.

4. PRIX ET FACTURATION
4.1. Les prix sont exprimés en euros, TVA comprise sauf mention contraire.
4.2. Les prix appliqués sont ceux en vigueur au jour de la confirmation de commande.
4.3. Le Vendeur se réserve le droit de modifier ses prix à tout moment, moyennant préavis d'un mois.
4.4. Toute prestation supplémentaire non prévue au contrat initial fera l'objet d'une facturation complémentaire.

5. CONDITIONS DE PAIEMENT
5.1. Le paiement est exigible conformément aux conditions mentionnées sur la facture.
5.2. Les modalités de paiement acceptées sont :
   - Virement bancaire
   - Carte bancaire
   - Chèque
   - Espèces (dans les limites légales)
   - PayPal
   - Stripe
5.3. En cas de retard de paiement, des intérêts de retard au taux légal belge seront automatiquement dus.
5.4. Après mise en demeure restée sans effet, le Vendeur pourra suspendre toute livraison en cours.

6. LIVRAISON ET TRANSFERT DE RISQUES
6.1. Les délais de livraison sont donnés à titre indicatif et ne sont pas garantis.
6.2. La livraison est réputée effectuée dès remise des marchandises au transporteur.
6.3. Les risques sont transférés à l'Acheteur lors de la livraison.
6.4. L'Acheteur doit vérifier l'état des marchandises à la réception et formuler ses réserves auprès du transporteur.

7. RÉSERVE DE PROPRIÉTÉ
7.1. Le Vendeur conserve la propriété des biens vendus jusqu'au paiement intégral du prix.
7.2. En cas de non-paiement, le Vendeur pourra reprendre possession des marchandises.

8. GARANTIES ET RESPONSABILITÉ
8.1. Le Vendeur garantit ses produits contre les vices cachés conformément à la législation belge.
8.2. La garantie est limitée au remplacement ou à la réparation des produits défectueux.
8.3. Les défauts apparents doivent être signalés dans les 8 jours suivant la livraison.
8.4. La responsabilité du Vendeur est limitée au montant de la facture concernée.

9. RETOURS ET ÉCHANGES
9.1. Aucun retour ne sera accepté sans accord préalable écrit du Vendeur.
9.2. Les produits retournés doivent être dans leur état d'origine et dans leur emballage.
9.3. Les frais de retour sont à la charge de l'Acheteur sauf produit défectueux.

10. DROIT DE RÉTRACTATION (VENTE À DISTANCE)
10.1. Pour les ventes à distance, l'Acheteur dispose d'un délai de 14 jours pour exercer son droit de rétractation.
10.2. Ce délai court à compter de la réception des marchandises.
10.3. Les frais de retour sont à la charge de l'Acheteur.

11. PROTECTION DES DONNÉES PERSONNELLES
11.1. ALUFANI s'engage à respecter la réglementation RGPD en vigueur.
11.2. Les données collectées sont nécessaires au traitement des commandes.
11.3. L'Acheteur dispose d'un droit d'accès, de rectification et de suppression de ses données.

12. FORCE MAJEURE
Aucune des parties ne pourra être tenue responsable d'un retard ou d'une inexécution lorsque la cause de ce retard ou de cette inexécution est liée à un cas de force majeure.

13. LITIGES ET DROIT APPLICABLE
13.1. Le droit belge est seul applicable aux présentes conditions générales.
13.2. En cas de litige, les tribunaux de Charleroi seront seuls compétents.
13.3. Les parties s'efforceront de résoudre à l'amiable tout différend avant toute action judiciaire.

14. DISPOSITIONS DIVERSES
14.1. Si une clause des présentes conditions générales était déclarée nulle, les autres clauses resteraient applicables.
14.2. Le fait pour le Vendeur de ne pas se prévaloir d'une clause ne vaut pas renonciation à s'en prévaloir ultérieurement.

15. MODIFICATION DES CONDITIONS
Le Vendeur se réserve le droit de modifier les présentes conditions générales à tout moment. Les nouvelles conditions seront applicables dès leur publication.

Date de dernière mise à jour : ${new Date().toLocaleDateString("fr-BE")}

ALUFANI
Rue de Bouttignies, 19A
6560 ERQUELINNES
Belgique

Pour toute question relative aux présentes conditions générales, vous pouvez nous contacter :
Email : contact@alufani.com
Téléphone : +32 497 25 69 53`);

  const handleSave = async () => {
    try {
      setIsLoading(true);
      toast.loading("Sauvegarde des conditions générales...");

      // Simuler la sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Conditions générales mises à jour avec succès");
      setIsEditing(false);
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([conditions], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `conditions_generales_alufani_${
      new Date().toISOString().split("T")[0]
    }.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Conditions générales téléchargées");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-6 shadow-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
                asChild
              >
                <Link href="/dashboard/parametres">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Retour aux paramètres
                </Link>
              </Button>
              <div className="flex items-center space-x-3">
                <Scale className="h-8 w-8" />
                <div>
                  <h1 className="text-2xl font-bold">
                    Conditions Générales de Vente
                  </h1>
                  <p className="text-blue-100">
                    Gestion des conditions légales et commerciales
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownload}
                className="text-white hover:bg-white/20"
              >
                <Download className="h-4 w-4 mr-2" />
                Télécharger
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="text-white hover:bg-white/20"
              >
                {isEditing ? (
                  <>
                    <Eye className="h-4 w-4 mr-2" />
                    Aperçu
                  </>
                ) : (
                  <>
                    <Edit className="h-4 w-4 mr-2" />
                    Modifier
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Navigation par sections */}
        <Card className="border-indigo-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-50">
            <CardTitle className="text-indigo-800 flex items-center">
              <Hash className="h-5 w-5 mr-2" />
              Navigation par sections
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {sections.map((section) => {
                const IconComponent = section.icon;
                return (
                  <Button
                    key={section.id}
                    variant={
                      activeSection === section.id ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() => scrollToSection(section.id)}
                    className={`flex items-center space-x-2 text-xs ${
                      activeSection === section.id
                        ? "bg-indigo-600 text-white"
                        : "border-indigo-200 text-indigo-700 hover:bg-indigo-50"
                    }`}
                  >
                    <IconComponent className="h-3 w-3" />
                    <span className="hidden sm:inline">{section.title}</span>
                    <span className="sm:hidden">{section.id}</span>
                  </Button>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Cliquez sur une section pour y naviguer rapidement
            </p>
          </CardContent>
        </Card>

        {/* Informations importantes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="border-green-200 bg-green-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Shield className="h-8 w-8 text-green-600" />
                <div>
                  <h3 className="font-semibold text-green-800">
                    Conformité légale
                  </h3>
                  <p className="text-sm text-green-600">
                    Respect du droit belge
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Clock className="h-8 w-8 text-amber-600" />
                <div>
                  <h3 className="font-semibold text-amber-800">Mise à jour</h3>
                  <p className="text-sm text-amber-600">
                    {new Date().toLocaleDateString("fr-BE")}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-200 bg-blue-50">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-8 w-8 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-blue-800">Statut</h3>
                  <p className="text-sm text-blue-600">En vigueur</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Contenu principal */}
        <Card className="border-indigo-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-indigo-100 to-purple-50">
            <CardTitle className="text-indigo-800 flex items-center">
              <FileText className="h-5 w-5 mr-2" />
              {isEditing
                ? "Modification des conditions générales"
                : "Conditions générales de vente"}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {isEditing ? (
              <div className="space-y-4">
                <Textarea
                  value={conditions}
                  onChange={(e) => setConditions(e.target.value)}
                  className="min-h-[600px] font-mono text-sm border-indigo-200 focus:border-indigo-500"
                  placeholder="Saisissez vos conditions générales de vente..."
                />
                <div className="flex justify-end space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                    className="border-gray-200 text-gray-700 hover:bg-gray-50"
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={handleSave}
                    disabled={isLoading}
                    className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    {isLoading ? "Sauvegarde..." : "Sauvegarder"}
                  </Button>
                </div>
              </div>
            ) : (
              <div className="prose max-w-none">
                <div
                  ref={contentRef}
                  className="max-h-96 overflow-y-auto border border-gray-200 rounded-lg p-4 bg-gray-50"
                >
                  <pre className="whitespace-pre-wrap text-sm text-gray-700 leading-relaxed">
                    {conditions}
                  </pre>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Note d'information */}
        <Card className="border-amber-200 bg-amber-50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amber-800">
                  Information importante
                </h4>
                <p className="text-sm text-amber-700 mt-1">
                  Ces conditions générales sont automatiquement incluses dans
                  tous les envois de factures. Il est recommandé de faire
                  valider les modifications par un juriste avant leur mise en
                  application.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
