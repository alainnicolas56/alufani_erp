"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  Save,
  User,
  MapPin,
  Building,
  Camera,
  Upload,
  Mail,
  Phone,
  Globe,
  CreditCard,
  Clock,
  Briefcase,
  Hash,
} from "lucide-react";
import { toast } from "sonner";
import { Client } from "@/types/database";

interface ClientEditProps {
  clientId: string;
}

interface ExtendedFormData {
  type_client: string;
  prenom: string;
  nom: string;
  email: string;
  telephone: string;
  site_web: string;
  numero_tva: string;
  secteur_activite: string;
  mode_paiement: string;
  delai_paiement: string;
  statut: string;
  adresse: string;
  ville: string;
  code_postal: string;
  pays: string;
  notes: string;
  actif: boolean;
  photo_url: string;
}

export default function ClientEdit({ clientId }: ClientEditProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string>("");

  const [formData, setFormData] = useState<ExtendedFormData>({
    type_client: "particulier",
    prenom: "",
    nom: "",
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
    actif: true,
    photo_url: "",
  });

  useEffect(() => {
    const loadClient = async () => {
      try {
        // Simuler un client pour démonstration
        const demoClient = {
          type_client: "particulier",
          prenom: "Jean",
          nom: "Dupont",
          email: "jean.dupont@example.com",
          telephone: "+32 478 12 34 56",
          site_web: "",
          numero_tva: "",
          secteur_activite: "",
          mode_paiement: "virement",
          delai_paiement: "30",
          statut: "actif",
          adresse: "Avenue Louise 123",
          ville: "Bruxelles",
          code_postal: "1050",
          pays: "Belgique",
          notes: "Client fidèle depuis 2024",
          actif: true,
          photo_url: "",
        };

        setFormData(demoClient);
        setPhotoPreview(demoClient.photo_url);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement du client:", error);
        toast.error("Erreur lors du chargement des données");
        setLoading(false);
      }
    };

    loadClient();
  }, [clientId]);

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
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
        const result = e.target?.result as string;
        setPhotoPreview(result);
        setFormData((prev) => ({ ...prev, photo_url: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setPhotoPreview("");
    setFormData((prev) => ({ ...prev, photo_url: "" }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      // Validation basique
      if (!formData.nom || !formData.prenom || !formData.email) {
        toast.error("Veuillez remplir tous les champs obligatoires");
        setSaving(false);
        return;
      }

      // Simuler la sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Client modifié avec succès !");
      router.push("/dashboard/clients");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setSaving(false);
    }
  };

  const getPhotoLabel = () => {
    switch (formData.type_client) {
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

  const getPhotoIcon = () => {
    switch (formData.type_client) {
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

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-2 text-gray-600">Chargement...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 bg-gradient-to-br from-orange-50 to-amber-50 min-h-screen p-6">
      {/* En-tête avec dégradé */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-xl p-6 text-white shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => router.push("/dashboard/clients")}
              variant="outline"
              size="sm"
              className="bg-white/20 border-white/30 text-white hover:bg-white/30"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour
            </Button>
            <div>
              <h1 className="text-3xl font-bold">Modifier le client</h1>
              <p className="text-orange-100">
                Modifiez les informations de {formData.prenom} {formData.nom}
              </p>
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Type de client et Photo/Logo */}
        <Card className="border-orange-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-orange-100 to-amber-100">
            <CardTitle className="flex items-center text-orange-800">
              <Camera className="h-5 w-5 mr-2" />
              Type et {getPhotoLabel()}
            </CardTitle>
            <CardDescription>
              Définissez le type de client et ajoutez une photo ou un logo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 p-6">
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
                <SelectContent>
                  <SelectItem value="particulier">👤 Particulier</SelectItem>
                  <SelectItem value="entreprise">🏢 Entreprise</SelectItem>
                  <SelectItem value="association">🤝 Association</SelectItem>
                  <SelectItem value="administration">
                    🏛️ Administration
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Photo/Logo */}
            <div className="space-y-4">
              <Label>{getPhotoLabel()}</Label>
              <div className="flex items-center space-x-6">
                <div className="shrink-0">
                  <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 border-2 border-orange-200 flex items-center justify-center overflow-hidden">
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
                        {formData.type_client === "particulier"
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
                      onClick={removePhoto}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      Supprimer
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations personnelles */}
          <Card className="border-blue-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-blue-100 to-blue-50">
              <CardTitle className="flex items-center text-blue-800">
                <User className="h-5 w-5 mr-2" />
                Informations personnelles
              </CardTitle>
              <CardDescription>Informations de base du client</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="nom">
                    {formData.type_client === "particulier"
                      ? "Nom *"
                      : "Raison sociale *"}
                  </Label>
                  <Input
                    id="nom"
                    value={formData.nom}
                    onChange={(e) => handleInputChange("nom", e.target.value)}
                    placeholder={
                      formData.type_client === "particulier"
                        ? "Nom de famille"
                        : "Nom de l'entreprise"
                    }
                    className="border-blue-200 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="prenom">
                    {formData.type_client === "particulier"
                      ? "Prénom *"
                      : "Personne de contact"}
                  </Label>
                  <Input
                    id="prenom"
                    value={formData.prenom}
                    onChange={(e) =>
                      handleInputChange("prenom", e.target.value)
                    }
                    placeholder={
                      formData.type_client === "particulier"
                        ? "Prénom"
                        : "Nom du contact principal"
                    }
                    className="border-blue-200 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-blue-500" />
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      className="pl-10 border-blue-200 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="telephone">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4 w-4 text-green-500" />
                    <Input
                      id="telephone"
                      value={formData.telephone}
                      onChange={(e) =>
                        handleInputChange("telephone", e.target.value)
                      }
                      placeholder="+32 XXX XX XX XX"
                      className="pl-10 border-blue-200 focus:border-blue-500"
                    />
                  </div>
                </div>

                {formData.type_client !== "particulier" && (
                  <div className="space-y-2">
                    <Label htmlFor="site_web">Site web</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-3 h-4 w-4 text-purple-500" />
                      <Input
                        id="site_web"
                        type="url"
                        value={formData.site_web}
                        onChange={(e) =>
                          handleInputChange("site_web", e.target.value)
                        }
                        placeholder="https://www.example.com"
                        className="pl-10 border-blue-200 focus:border-blue-500"
                      />
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Informations commerciales */}
          <Card className="border-purple-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-100 to-purple-50">
              <CardTitle className="flex items-center text-purple-800">
                <CreditCard className="h-5 w-5 mr-2" />
                Informations commerciales
              </CardTitle>
              <CardDescription>
                Paramètres commerciaux et facturation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-6">
              {formData.type_client !== "particulier" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="numero_tva">Numéro TVA</Label>
                    <div className="relative">
                      <Hash className="absolute left-3 top-3 h-4 w-4 text-amber-500" />
                      <Input
                        id="numero_tva"
                        value={formData.numero_tva}
                        onChange={(e) =>
                          handleInputChange("numero_tva", e.target.value)
                        }
                        placeholder="BE0123456789"
                        className="pl-10 border-purple-200 focus:border-purple-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="secteur_activite">Secteur d'activité</Label>
                    <Select
                      value={formData.secteur_activite}
                      onValueChange={(value) =>
                        handleInputChange("secteur_activite", value)
                      }
                    >
                      <SelectTrigger className="border-purple-200 focus:border-purple-500">
                        <SelectValue placeholder="Sélectionner un secteur" />
                      </SelectTrigger>
                      <SelectContent>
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
                </>
              )}

              <div className="space-y-2">
                <Label htmlFor="mode_paiement">Mode de paiement préféré</Label>
                <Select
                  value={formData.mode_paiement}
                  onValueChange={(value) =>
                    handleInputChange("mode_paiement", value)
                  }
                >
                  <SelectTrigger className="border-purple-200 focus:border-purple-500">
                    <SelectValue placeholder="Sélectionner un mode" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="virement">Virement bancaire</SelectItem>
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
                <div className="relative">
                  <Clock className="absolute left-3 top-3 h-4 w-4 text-amber-500" />
                  <Select
                    value={formData.delai_paiement}
                    onValueChange={(value) =>
                      handleInputChange("delai_paiement", value)
                    }
                  >
                    <SelectTrigger className="pl-10 border-purple-200 focus:border-purple-500">
                      <SelectValue placeholder="Sélectionner un délai" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Comptant</SelectItem>
                      <SelectItem value="15">15 jours</SelectItem>
                      <SelectItem value="30">30 jours</SelectItem>
                      <SelectItem value="45">45 jours</SelectItem>
                      <SelectItem value="60">60 jours</SelectItem>
                      <SelectItem value="90">90 jours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Adresse */}
        <Card className="border-green-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-green-100 to-green-50">
            <CardTitle className="flex items-center text-green-800">
              <MapPin className="h-5 w-5 mr-2" />
              Adresse
            </CardTitle>
            <CardDescription>Adresse du client</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="adresse">Rue et numéro</Label>
              <Input
                id="adresse"
                value={formData.adresse}
                onChange={(e) => handleInputChange("adresse", e.target.value)}
                placeholder="Rue, numéro, appartement..."
                className="border-green-200 focus:border-green-500"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="code_postal">Code postal</Label>
                <Input
                  id="code_postal"
                  value={formData.code_postal}
                  onChange={(e) =>
                    handleInputChange("code_postal", e.target.value)
                  }
                  placeholder="1000"
                  className="border-green-200 focus:border-green-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ville">Ville</Label>
                <Input
                  id="ville"
                  value={formData.ville}
                  onChange={(e) => handleInputChange("ville", e.target.value)}
                  placeholder="Bruxelles"
                  className="border-green-200 focus:border-green-500"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pays">Pays</Label>
                <Select
                  value={formData.pays}
                  onValueChange={(value) => handleInputChange("pays", value)}
                >
                  <SelectTrigger className="border-green-200 focus:border-green-500">
                    <SelectValue placeholder="Sélectionnez le pays" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Belgique">Belgique</SelectItem>
                    <SelectItem value="France">France</SelectItem>
                    <SelectItem value="Luxembourg">Luxembourg</SelectItem>
                    <SelectItem value="Pays-Bas">Pays-Bas</SelectItem>
                    <SelectItem value="Allemagne">Allemagne</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notes et statut */}
        <Card className="border-amber-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-amber-100 to-amber-50">
            <CardTitle className="flex items-center text-amber-800">
              <Briefcase className="h-5 w-5 mr-2" />
              Notes et statut
            </CardTitle>
            <CardDescription>
              Informations complémentaires et statut du client
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-6">
            <div className="space-y-2">
              <Label htmlFor="notes">Notes et commentaires</Label>
              <Textarea
                id="notes"
                value={formData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                rows={4}
                className="border-amber-200 focus:border-amber-500"
                placeholder="Informations complémentaires sur le client..."
              />
            </div>

            <div className="flex items-center space-x-2">
              <Switch
                id="actif"
                checked={formData.actif}
                onCheckedChange={(checked) =>
                  handleInputChange("actif", checked)
                }
              />
              <Label htmlFor="actif">
                Client {formData.actif ? "actif" : "inactif"}
              </Label>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end space-x-4 pt-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard/clients")}
            className="border-gray-200 text-gray-700 hover:bg-gray-50"
          >
            Annuler
          </Button>
          <Button
            type="submit"
            disabled={saving}
            className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white"
          >
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Sauvegarde...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2" />
                Sauvegarder
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
