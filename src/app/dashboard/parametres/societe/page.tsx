"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import {
  ArrowLeft,
  Building,
  Save,
  Download,
  Edit,
  Eye,
  MapPin,
  Phone,
  Mail,
  Globe,
  CreditCard,
  Hash,
  Image,
  Copy,
  Check,
} from "lucide-react";
import { HiReceiptTax } from "react-icons/hi";
import { FaServicestack } from "react-icons/fa";
import Link from "next/link";

export default function SocietePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState("");

  const [companyData, setCompanyData] = useState({
    nom: "ALUFANI",
    adresse: "Rue de Bouttignies, 19A",
    codePostal: "6560",
    ville: "ERQUELINNES",
    pays: "Belgique",
    bce: "0613930222",
    tva: "BE0613930222",
    telephone: "+32 497 25 69 53",
    email: "contact@alufani.com",
    website: "https://www.alufani.be",
    iban: "BE68 5390 0754 7034",
    logo: "/svg/alufani.svg",
  });

  const handleInputChange = (field: string, value: string) => {
    setCompanyData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setIsLoading(true);
      toast.loading("Sauvegarde des informations société...");

      // Simuler la sauvegarde
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast.success("Informations société mises à jour avec succès");
      setIsEditing(false);
    } catch (error) {
      console.error("Erreur:", error);
      toast.error("Erreur lors de la sauvegarde");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(field);
      toast.success(`${field} copié dans le presse-papier`);
      setTimeout(() => setCopied(""), 2000);
    } catch (error) {
      toast.error("Erreur lors de la copie");
    }
  };

  const handleDownloadVCard = () => {
    const vCard = `BEGIN:VCARD
VERSION:3.0
FN:${companyData.nom}
ORG:${companyData.nom}
ADR:;;${companyData.adresse};${companyData.ville};;${companyData.codePostal};${companyData.pays}
TEL;TYPE=WORK:${companyData.telephone}
EMAIL;TYPE=WORK:${companyData.email}
URL:${companyData.website}
NOTE:BCE: ${companyData.bce} - TVA: ${companyData.tva}
END:VCARD`;

    const blob = new Blob([vCard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${companyData.nom.toLowerCase()}_contact.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    toast.success("Carte de visite numérique téléchargée");
  };

  const formatAddress = () => {
    return `${companyData.adresse}\n${companyData.codePostal} ${companyData.ville}\n${companyData.pays}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white p-6 shadow-xl">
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
                <Building className="h-8 w-8" />
                <div>
                  <h1 className="text-2xl font-bold">Informations Société</h1>
                  <p className="text-emerald-100">
                    Coordonnées et données légales d'ALUFANI
                  </p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDownloadVCard}
                className="text-white hover:bg-white/20"
              >
                <Download className="h-4 w-4 mr-2" />
                vCard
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Informations de base */}
          <Card className="border-emerald-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-50">
              <CardTitle className="text-emerald-800 flex items-center">
                <Building className="h-5 w-5 mr-2" />
                Informations générales
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              {isEditing ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom de la société</Label>
                    <Input
                      id="nom"
                      value={companyData.nom}
                      onChange={(e) => handleInputChange("nom", e.target.value)}
                      className="border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="adresse">Adresse</Label>
                    <Input
                      id="adresse"
                      value={companyData.adresse}
                      onChange={(e) =>
                        handleInputChange("adresse", e.target.value)
                      }
                      className="border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="codePostal">Code postal</Label>
                      <Input
                        id="codePostal"
                        value={companyData.codePostal}
                        onChange={(e) =>
                          handleInputChange("codePostal", e.target.value)
                        }
                        className="border-emerald-200 focus:border-emerald-500"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ville">Ville</Label>
                      <Input
                        id="ville"
                        value={companyData.ville}
                        onChange={(e) =>
                          handleInputChange("ville", e.target.value)
                        }
                        className="border-emerald-200 focus:border-emerald-500"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pays">Pays</Label>
                    <Input
                      id="pays"
                      value={companyData.pays}
                      onChange={(e) =>
                        handleInputChange("pays", e.target.value)
                      }
                      className="border-emerald-200 focus:border-emerald-500"
                    />
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Building className="h-5 w-5 text-emerald-600" />
                      <div>
                        <h3 className="text-xl font-bold text-emerald-800">
                          {companyData.nom}
                        </h3>
                        <p className="text-sm text-gray-600">Société</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-emerald-600 mt-0.5" />
                      <div>
                        <pre className="text-sm text-gray-700 whitespace-pre-line">
                          {formatAddress()}
                        </pre>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(formatAddress(), "Adresse")}
                      className="text-emerald-600 hover:bg-emerald-50"
                    >
                      {copied === "Adresse" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Logo */}
          <Card className="border-emerald-200 shadow-lg">
            <CardHeader className="bg-gradient-to-r from-emerald-100 to-teal-50">
              <CardTitle className="text-emerald-800 flex items-center">
                <Image className="h-5 w-5 mr-2" />
                Logo de la société
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="flex items-center justify-center h-40 bg-white border-2 border-gray-200 rounded-lg shadow-inner">
                {companyData.logo ? (
                  <img
                    src={companyData.logo}
                    alt="Logo ALUFANI"
                    className="max-h-32 max-w-full object-contain"
                  />
                ) : (
                  <div className="text-center">
                    <Building className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500">Logo ALUFANI</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {isEditing
                        ? "Modifiez le chemin ci-dessous"
                        : "Aucun logo configuré"}
                    </p>
                  </div>
                )}
              </div>
              {isEditing && (
                <div className="mt-4">
                  <Label htmlFor="logo">Chemin du logo</Label>
                  <Input
                    id="logo"
                    value={companyData.logo}
                    onChange={(e) => handleInputChange("logo", e.target.value)}
                    placeholder="/svg/alufani.svg"
                    className="border-emerald-200 focus:border-emerald-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Le logo se trouve dans : /svg/alufani.svg
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact */}
        <Card className="border-teal-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-teal-100 to-cyan-50">
            <CardTitle className="text-teal-800 flex items-center">
              <Phone className="h-5 w-5 mr-2" />
              Coordonnées de contact
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="telephone">Téléphone</Label>
                  <Input
                    id="telephone"
                    value={companyData.telephone}
                    onChange={(e) =>
                      handleInputChange("telephone", e.target.value)
                    }
                    className="border-teal-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={companyData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="border-teal-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="website">Site web</Label>
                  <Input
                    id="website"
                    value={companyData.website}
                    onChange={(e) =>
                      handleInputChange("website", e.target.value)
                    }
                    className="border-teal-200 focus:border-teal-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="iban">IBAN</Label>
                  <Input
                    id="iban"
                    value={companyData.iban}
                    onChange={(e) => handleInputChange("iban", e.target.value)}
                    className="border-teal-200 focus:border-teal-500"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="font-medium">{companyData.telephone}</p>
                        <p className="text-sm text-gray-600">Téléphone</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        handleCopy(companyData.telephone, "Téléphone")
                      }
                      className="text-teal-600 hover:bg-teal-50"
                    >
                      {copied === "Téléphone" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="font-medium">{companyData.email}</p>
                        <p className="text-sm text-gray-600">Email</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(companyData.email, "Email")}
                      className="text-teal-600 hover:bg-teal-50"
                    >
                      {copied === "Email" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Globe className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="font-medium">{companyData.website}</p>
                        <p className="text-sm text-gray-600">Site web</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        handleCopy(companyData.website, "Site web")
                      }
                      className="text-teal-600 hover:bg-teal-50"
                    >
                      {copied === "Site web" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-5 w-5 text-teal-600" />
                      <div>
                        <p className="font-medium">{companyData.iban}</p>
                        <p className="text-sm text-gray-600">IBAN</p>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopy(companyData.iban, "IBAN")}
                      className="text-teal-600 hover:bg-teal-50"
                    >
                      {copied === "IBAN" ? (
                        <Check className="h-4 w-4" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Informations légales */}
        <Card className="border-cyan-200 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-cyan-100 to-blue-50">
            <CardTitle className="text-cyan-800 flex items-center">
              <Hash className="h-5 w-5 mr-2" />
              Informations légales
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {isEditing ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="bce">Numéro BCE</Label>
                  <Input
                    id="bce"
                    value={companyData.bce}
                    onChange={(e) => handleInputChange("bce", e.target.value)}
                    className="border-cyan-200 focus:border-cyan-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="tva">Numéro de TVA</Label>
                  <Input
                    id="tva"
                    value={companyData.tva}
                    onChange={(e) => handleInputChange("tva", e.target.value)}
                    className="border-cyan-200 focus:border-cyan-500"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FaServicestack className="h-5 w-5 text-cyan-600" />
                    <div>
                      <p className="font-medium">{companyData.bce}</p>
                      <p className="text-sm text-gray-600">Numéro BCE</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(companyData.bce, "BCE")}
                    className="text-cyan-600 hover:bg-cyan-50"
                  >
                    {copied === "BCE" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <HiReceiptTax className="h-5 w-5 text-cyan-600" />
                    <div>
                      <p className="font-medium">{companyData.tva}</p>
                      <p className="text-sm text-gray-600">Numéro de TVA</p>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleCopy(companyData.tva, "TVA")}
                    className="text-cyan-600 hover:bg-cyan-50"
                  >
                    {copied === "TVA" ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Actions */}
        {isEditing && (
          <Card className="border-emerald-200 shadow-lg">
            <CardContent className="p-6">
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
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isLoading ? "Sauvegarde..." : "Sauvegarder"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
