"use client";

import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";
import {
  ArrowLeft,
  Save,
  Users,
  Camera,
  Upload,
  Building,
  User,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Clock,
  Briefcase,
  Hash,
  MapPin,
} from "lucide-react";
import { toast } from "sonner";

export default function NouveauClientForm() {
  const [typeClient, setTypeClient] = useState<string>("");
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [formData, setFormData] = useState({
    type_client: "",
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    site_web: "",
    numero_tva: "",
    secteur_activite: "",
    mode_paiement: "",
    delai_paiement: "",
    statut: "actif",
    adresse: "",
    ville: "",
    code_postal: "",
    pays: "Belgique",
    notes: "",
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (field === "type_client") {
      setTypeClient(value);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Vérifier la taille du fichier (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        toast.error("Le fichier est trop volumineux (max 2MB)");
        return;
      }

      // Créer un aperçu
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation basique
    if (!formData.nom || !formData.email) {
      toast.error("Veuillez remplir tous les champs obligatoires");
      return;
    }

    try {
      toast.loading("Enregistrement en cours...");

      // Simuler l'enregistrement
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast.success("Client enregistré avec succès !");

      // Rediriger vers la liste des clients
      window.location.href = "/dashboard/clients";
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      toast.error("Erreur lors de l'enregistrement");
    }
  };

  const getPhotoLabel = () => {
    switch (typeClient) {
      case "particulier":
        return "Photo du client";
      case "entreprise":
      case "association":
      case "administration":
        return "Logo de l'organisation";
      default:
        return "Photo/Logo";
    }
  };

  const getPhotoDescription = () => {
    switch (typeClient) {
      case "particulier":
        return "Ajoutez une photo du client (facultatif)";
      case "entreprise":
      case "association":
      case "administration":
        return "Ajoutez le logo de l'organisation (facultatif)";
      default:
        return "Ajoutez une photo ou un logo selon le type de client";
    }
  };

  const getPhotoIcon = () => {
    switch (typeClient) {
      case "particulier":
        return <User className="h-8 w-8 text-orange-500" />;
      case "entreprise":
      case "association":
      case "administration":
        return <Building className="h-8 w-8 text-orange-500" />;
      default:
        return <Camera className="h-8 w-8 text-orange-500" />;
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            className="border-orange-200 text-orange-700 hover:bg-orange-50"
            asChild
          >
            <Link href="/dashboard/clients">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
              Nouveau Client
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Ajouter un nouveau client à votre base
            </p>
          </div>
        </div>
        <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center shadow-lg">
          <Users className="h-6 w-6 text-white" />
        </div>
      </div>

      {/* Formulaire */}
      <Card className="max-w-4xl">
        <CardHeader>
          <CardTitle className="text-orange-900 dark:text-orange-100">
            Informations du client
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Type de client */}
            <div className="space-y-2">
              <Label htmlFor="type_client">Type de client *</Label>
              <Select
                value={formData.type_client}
                onValueChange={(value) =>
                  handleInputChange("type_client", value)
                }
              >
                <SelectTrigger className="border-orange-200 focus:border-orange-500">
                  <SelectValue placeholder="Sélectionner le type" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                  <SelectItem value="particulier">👤 Particulier</SelectItem>
                  <SelectItem value="entreprise">🏢 Entreprise</SelectItem>
                  <SelectItem value="association">🤝 Association</SelectItem>
                  <SelectItem value="administration">
                    🏛️ Administration
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Section Photo/Logo - Conditionnelle */}
            {typeClient && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {getPhotoLabel()}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {getPhotoDescription()}
                </p>
                <div className="flex items-center space-x-6">
                  <div className="shrink-0">
                    <div className="h-24 w-24 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900 dark:to-amber-900 border-2 border-orange-200 dark:border-orange-700 flex items-center justify-center overflow-hidden">
                      {photoPreview ? (
                        <img
                          src={photoPreview}
                          alt="Aperçu"
                          className="w-full h-full object-cover rounded-lg"
                        />
                      ) : (
                        getPhotoIcon()
                      )}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="photo"
                      className="cursor-pointer"
                    >
                      <div className="flex items-center space-x-2 text-sm text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100 px-3 py-2 rounded-md border border-orange-200">
                        <Upload className="h-4 w-4" />
                        <span>
                          {photoPreview ? "Changer" : "Choisir"}{" "}
                          {typeClient === "particulier"
                            ? "la photo"
                            : "le logo"}
                        </span>
                      </div>
                    </Label>
                    <Input
                      id="photo"
                      name="photo"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <p className="text-xs text-gray-500">
                      JPG, PNG ou GIF (max. 2MB)
                    </p>
                    {photoPreview && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setPhotoPreview("")}
                        className="text-red-600 border-red-200 hover:bg-red-50"
                      >
                        Supprimer
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Informations personnelles */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Informations de contact
                </h3>

                <div className="space-y-2">
                  <Label htmlFor="nom">
                    {typeClient === "particulier"
                      ? "Nom *"
                      : "Raison sociale *"}
                  </Label>
                  <Input
                    id="nom"
                    name="nom"
                    type="text"
                    required
                    value={formData.nom}
                    onChange={(e) => handleInputChange("nom", e.target.value)}
                    className="border-orange-200 focus:border-orange-500"
                    placeholder={
                      typeClient === "particulier"
                        ? "Nom de famille"
                        : "Nom de l'entreprise"
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prenom">
                    {typeClient === "particulier"
                      ? "Prénom"
                      : "Personne de contact"}
                  </Label>
                  <Input
                    id="prenom"
                    name="prenom"
                    type="text"
                    value={formData.prenom}
                    onChange={(e) =>
                      handleInputChange("prenom", e.target.value)
                    }
                    className="border-orange-200 focus:border-orange-500"
                    placeholder={
                      typeClient === "particulier"
                        ? "Prénom"
                        : "Nom du contact principal"
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-orange-200 focus:border-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telephone">Téléphone</Label>
                  <Input
                    id="telephone"
                    name="telephone"
                    type="tel"
                    value={formData.telephone}
                    onChange={(e) =>
                      handleInputChange("telephone", e.target.value)
                    }
                    className="border-orange-200 focus:border-orange-500"
                    placeholder="+32 XXX XX XX XX"
                  />
                </div>

                {typeClient !== "particulier" && (
                  <div className="space-y-2">
                    <Label htmlFor="site_web">Site web</Label>
                    <Input
                      id="site_web"
                      name="site_web"
                      type="url"
                      value={formData.site_web}
                      onChange={(e) =>
                        handleInputChange("site_web", e.target.value)
                      }
                      placeholder="https://www.example.com"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>
                )}
              </div>

              {/* Informations commerciales */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Informations commerciales
                </h3>

                {typeClient !== "particulier" && (
                  <div className="space-y-2">
                    <Label htmlFor="numero_tva">Numéro TVA</Label>
                    <Input
                      id="numero_tva"
                      name="numero_tva"
                      type="text"
                      value={formData.numero_tva}
                      onChange={(e) =>
                        handleInputChange("numero_tva", e.target.value)
                      }
                      placeholder="BE0123456789"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>
                )}

                {typeClient !== "particulier" && (
                  <div className="space-y-2">
                    <Label htmlFor="secteur_activite">Secteur d'activité</Label>
                    <Select
                      value={formData.secteur_activite}
                      onValueChange={(value) =>
                        handleInputChange("secteur_activite", value)
                      }
                    >
                      <SelectTrigger className="border-orange-200 focus:border-orange-500">
                        <SelectValue placeholder="Sélectionner un secteur" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                        <SelectItem value="agriculture">Agriculture</SelectItem>
                        <SelectItem value="industrie">Industrie</SelectItem>
                        <SelectItem value="construction">
                          Construction
                        </SelectItem>
                        <SelectItem value="commerce">Commerce</SelectItem>
                        <SelectItem value="services">Services</SelectItem>
                        <SelectItem value="transport">Transport</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="immobilier">Immobilier</SelectItem>
                        <SelectItem value="sante">Santé</SelectItem>
                        <SelectItem value="education">Éducation</SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="mode_paiement">
                    Mode de paiement préféré
                  </Label>
                  <Select
                    value={formData.mode_paiement}
                    onValueChange={(value) =>
                      handleInputChange("mode_paiement", value)
                    }
                  >
                    <SelectTrigger className="border-orange-200 focus:border-orange-500">
                      <SelectValue placeholder="Sélectionner un mode" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                      <SelectItem value="virement">
                        Virement bancaire
                      </SelectItem>
                      <SelectItem value="cheque">Chèque</SelectItem>
                      <SelectItem value="carte">Carte bancaire</SelectItem>
                      <SelectItem value="especes">Espèces</SelectItem>
                      <SelectItem value="prelevement">
                        Prélèvement automatique
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="delai_paiement">
                    Délai de paiement (jours)
                  </Label>
                  <Select
                    value={formData.delai_paiement}
                    onValueChange={(value) =>
                      handleInputChange("delai_paiement", value)
                    }
                  >
                    <SelectTrigger className="border-orange-200 focus:border-orange-500">
                      <SelectValue placeholder="Sélectionner un délai" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                      <SelectItem value="0">Comptant</SelectItem>
                      <SelectItem value="15">15 jours</SelectItem>
                      <SelectItem value="30">30 jours</SelectItem>
                      <SelectItem value="45">45 jours</SelectItem>
                      <SelectItem value="60">60 jours</SelectItem>
                      <SelectItem value="90">90 jours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="statut">Statut</Label>
                  <Select
                    value={formData.statut}
                    onValueChange={(value) =>
                      handleInputChange("statut", value)
                    }
                  >
                    <SelectTrigger className="border-orange-200 focus:border-orange-500">
                      <SelectValue placeholder="Sélectionner un statut" />
                    </SelectTrigger>
                    <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                      <SelectItem value="actif">Actif</SelectItem>
                      <SelectItem value="prospect">Prospect</SelectItem>
                      <SelectItem value="inactif">Inactif</SelectItem>
                      <SelectItem value="suspendu">Suspendu</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Adresse */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Adresse
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="adresse">Rue et numéro</Label>
                  <Input
                    id="adresse"
                    name="adresse"
                    type="text"
                    value={formData.adresse}
                    onChange={(e) =>
                      handleInputChange("adresse", e.target.value)
                    }
                    className="border-orange-200 focus:border-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="ville">Ville</Label>
                  <Input
                    id="ville"
                    name="ville"
                    type="text"
                    value={formData.ville}
                    onChange={(e) => handleInputChange("ville", e.target.value)}
                    className="border-orange-200 focus:border-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="code_postal">Code postal</Label>
                  <Input
                    id="code_postal"
                    name="code_postal"
                    type="text"
                    value={formData.code_postal}
                    onChange={(e) =>
                      handleInputChange("code_postal", e.target.value)
                    }
                    className="border-orange-200 focus:border-orange-500"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pays">Pays</Label>
                  <Input
                    id="pays"
                    name="pays"
                    type="text"
                    value={formData.pays}
                    onChange={(e) => handleInputChange("pays", e.target.value)}
                    className="border-orange-200 focus:border-orange-500"
                  />
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="notes">Notes et commentaires</Label>
              <Textarea
                id="notes"
                name="notes"
                rows={4}
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                className="border-orange-200 focus:border-orange-500"
                placeholder="Informations complémentaires sur le client..."
              />
            </div>

            {/* Boutons d'action */}
            <div className="flex items-center space-x-4 pt-6">
              <Button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white"
              >
                <Save className="h-4 w-4 mr-2" />
                Enregistrer le client
              </Button>

              <Button
                type="button"
                variant="outline"
                className="border-orange-200 text-orange-700 hover:bg-orange-50"
                asChild
              >
                <Link href="/dashboard/clients">Annuler</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
