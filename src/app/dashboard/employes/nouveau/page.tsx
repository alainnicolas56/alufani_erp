import React from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { ArrowLeft, Save, User, Camera, Upload } from "lucide-react";

export default async function NouvelEmployePage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  return (
    <DashboardLayout>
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
              <Link href="/dashboard/employes">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Retour
              </Link>
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                Nouvel Employé
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Ajouter un nouvel employé à votre équipe
              </p>
            </div>
          </div>
          <div className="h-12 w-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center shadow-lg">
            <User className="h-6 w-6 text-white" />
          </div>
        </div>

        {/* Formulaire */}
        <Card className="max-w-4xl">
          <CardHeader>
            <CardTitle className="text-orange-900 dark:text-orange-100">
              Informations de l'employé
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              {/* Section Photo */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Photo de profil
                </h3>
                <div className="flex items-center space-x-6">
                  <div className="shrink-0">
                    <div className="h-24 w-24 rounded-full bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900 dark:to-amber-900 border-2 border-orange-200 dark:border-orange-700 flex items-center justify-center overflow-hidden">
                      <Camera className="h-8 w-8 text-orange-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="photo"
                      className="cursor-pointer"
                    >
                      <div className="flex items-center space-x-2 text-sm text-orange-600 hover:text-orange-700">
                        <Upload className="h-4 w-4" />
                        <span>Choisir une photo</span>
                      </div>
                    </Label>
                    <Input
                      id="photo"
                      name="photo"
                      type="file"
                      accept="image/*"
                      className="hidden"
                    />
                    <p className="text-xs text-gray-500">
                      JPG, PNG ou GIF (max. 2MB)
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Informations personnelles */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Informations personnelles
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="prenom">Prénom *</Label>
                    <Input
                      id="prenom"
                      name="prenom"
                      type="text"
                      required
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="nom">Nom *</Label>
                    <Input
                      id="nom"
                      name="nom"
                      type="text"
                      required
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="telephone">Téléphone</Label>
                    <Input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="numero_national">
                      Numéro National (NN) *
                    </Label>
                    <Input
                      id="numero_national"
                      name="numero_national"
                      type="text"
                      required
                      placeholder="00.00.00-000.00"
                      pattern="[0-9]{2}\.[0-9]{2}\.[0-9]{2}-[0-9]{3}\.[0-9]{2}"
                      className="border-orange-200 focus:border-orange-500"
                    />
                    <p className="text-xs text-gray-500">
                      Format: 00.00.00-000.00
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date_naissance">Date de naissance</Label>
                    <Input
                      id="date_naissance"
                      name="date_naissance"
                      type="date"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mutuelle">Mutuelle</Label>
                    <Select>
                      <SelectTrigger className="border-orange-200 focus:border-orange-500">
                        <SelectValue placeholder="Sélectionner une mutuelle" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-gray-900 border border-orange-200 dark:border-orange-700 shadow-lg">
                        <SelectItem value="cm">
                          CM (Christelijke Mutualiteit)
                        </SelectItem>
                        <SelectItem value="mc">
                          MC (Mutualités Chrétiennes)
                        </SelectItem>
                        <SelectItem value="cm-limburg">CM Limburg</SelectItem>
                        <SelectItem value="cm-antwerpen">
                          CM Antwerpen
                        </SelectItem>
                        <SelectItem value="cm-oost-vlaanderen">
                          CM Oost-Vlaanderen
                        </SelectItem>
                        <SelectItem value="cm-west-vlaanderen">
                          CM West-Vlaanderen
                        </SelectItem>
                        <SelectItem value="cm-vlaams-brabant">
                          CM Vlaams-Brabant
                        </SelectItem>
                        <SelectItem value="solidaris">Solidaris</SelectItem>
                        <SelectItem value="solidaris-brabant">
                          Solidaris Brabant
                        </SelectItem>
                        <SelectItem value="solidaris-liege">
                          Solidaris Liège
                        </SelectItem>
                        <SelectItem value="solidaris-hainaut">
                          Solidaris Hainaut
                        </SelectItem>
                        <SelectItem value="solidaris-namur">
                          Solidaris Namur
                        </SelectItem>
                        <SelectItem value="solidaris-luxembourg">
                          Solidaris Luxembourg
                        </SelectItem>
                        <SelectItem value="mloz">
                          MLOZ (Onafhankelijke Ziekenfondsen)
                        </SelectItem>
                        <SelectItem value="vlas">
                          VLAS (Liberale Mutualiteit)
                        </SelectItem>
                        <SelectItem value="freie-krankenkasse">
                          Freie Krankenkasse
                        </SelectItem>
                        <SelectItem value="neutre">
                          Caisse Auxiliaire d'Assurance Maladie-Invalidité
                        </SelectItem>
                        <SelectItem value="autre">Autre</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Informations professionnelles */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                    Informations professionnelles
                  </h3>

                  <div className="space-y-2">
                    <Label htmlFor="poste">Poste *</Label>
                    <Input
                      id="poste"
                      name="poste"
                      type="text"
                      required
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="departement">Département</Label>
                    <Select>
                      <SelectTrigger className="border-orange-200 focus:border-orange-500">
                        <SelectValue placeholder="Sélectionner un département" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="direction">Direction</SelectItem>
                        <SelectItem value="rh">Ressources Humaines</SelectItem>
                        <SelectItem value="finance">Finance</SelectItem>
                        <SelectItem value="marketing">Marketing</SelectItem>
                        <SelectItem value="ventes">Ventes</SelectItem>
                        <SelectItem value="production">Production</SelectItem>
                        <SelectItem value="it">Informatique</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="salaire">Salaire mensuel (€)</Label>
                    <Input
                      id="salaire"
                      name="salaire"
                      type="number"
                      step="0.01"
                      min="0"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date_embauche">Date d'embauche *</Label>
                    <Input
                      id="date_embauche"
                      name="date_embauche"
                      type="date"
                      required
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="statut">Statut</Label>
                    <Select>
                      <SelectTrigger className="border-orange-200 focus:border-orange-500">
                        <SelectValue placeholder="Sélectionner un statut" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="actif">Actif</SelectItem>
                        <SelectItem value="inactif">Inactif</SelectItem>
                        <SelectItem value="conge">En congé</SelectItem>
                        <SelectItem value="suspension">Suspendu</SelectItem>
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
                  <div className="space-y-2">
                    <Label htmlFor="adresse">Rue et numéro</Label>
                    <Input
                      id="adresse"
                      name="adresse"
                      type="text"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ville">Ville</Label>
                    <Input
                      id="ville"
                      name="ville"
                      type="text"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="code_postal">Code postal</Label>
                    <Input
                      id="code_postal"
                      name="code_postal"
                      type="text"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="pays">Pays</Label>
                    <Input
                      id="pays"
                      name="pays"
                      type="text"
                      defaultValue="Belgique"
                      className="border-orange-200 focus:border-orange-500"
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  name="notes"
                  rows={4}
                  className="border-orange-200 focus:border-orange-500"
                  placeholder="Informations complémentaires..."
                />
              </div>

              {/* Boutons d'action */}
              <div className="flex items-center space-x-4 pt-6">
                <Button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Enregistrer l'employé
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  className="border-orange-200 text-orange-700 hover:bg-orange-50"
                  asChild
                >
                  <Link href="/dashboard/employes">Annuler</Link>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
