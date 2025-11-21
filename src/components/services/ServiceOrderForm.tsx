"use client";

import React, { useState } from "react";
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
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  CreditCard,
  Check,
  X,
  Clock,
  Calendar,
  Building,
  Mail,
  Phone,
  Euro,
} from "lucide-react";
import { StripePayment } from "@/components/payment/StripePayment";
import { toast } from "react-hot-toast";

interface ServiceOrder {
  serviceId: string;
  serviceName: string;
  serviceType: "ponctuel" | "mensuel" | "abonnement";
  price: number;
  unit: string;
}

interface ServiceOrderFormProps {
  service: ServiceOrder;
  onClose: () => void;
  onSubmit: (orderData: any) => void;
}

export function ServiceOrderForm({
  service,
  onClose,
  onSubmit,
}: ServiceOrderFormProps) {
  const [formData, setFormData] = useState({
    // Informations entreprise
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    address: "",

    // Détails du projet
    projectDescription: "",
    urgency: "normale",
    startDate: "",

    // Conditions
    acceptTerms: false,
    acceptProcessing: false,
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  const totalSteps = service.serviceType === "abonnement" ? 4 : 3;

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const orderData = {
      ...formData,
      service: service,
      orderDate: new Date().toISOString(),
      status: "pending",
      paymentCompleted: paymentCompleted,
    };

    onSubmit(orderData);
    toast.success("Commande créée avec succès !");
  };

  const handlePaymentSuccess = () => {
    setPaymentCompleted(true);
    toast.success("Paiement effectué avec succès !");
    nextStep(); // Passer à l'étape de confirmation
  };

  const handlePaymentError = (error: string) => {
    setPaymentCompleted(false);
    toast.error(`Erreur de paiement : ${error}`);
  };

  const getStepTitle = (step: number) => {
    switch (step) {
      case 1:
        return "Informations Entreprise";
      case 2:
        return "Détails du Projet";
      case 3:
        return service.serviceType === "abonnement"
          ? "Paiement par Carte"
          : "Confirmation";
      case 4:
        return "Confirmation";
      default:
        return "";
    }
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className="flex items-center"
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              i + 1 <= currentStep
                ? "bg-orange-500 text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {i + 1 <= currentStep ? <Check className="w-4 h-4" /> : i + 1}
          </div>
          {i < totalSteps - 1 && (
            <div
              className={`w-12 h-1 mx-2 ${
                i + 1 < currentStep ? "bg-orange-500" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <Card className="w-full max-w-2xl m-4 max-h-[90vh] overflow-y-auto">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Commande de Service
              </CardTitle>
              <CardDescription>
                {service.serviceName} - {service.price}€
                {service.unit.replace("€", "")}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              onClick={onClose}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          {renderStepIndicator()}

          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">
              {getStepTitle(currentStep)}
            </h3>
          </div>

          {/* Étape 1: Informations Entreprise */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="companyName">Nom de l'entreprise *</Label>
                  <Input
                    id="companyName"
                    value={formData.companyName}
                    onChange={(e) =>
                      handleInputChange("companyName", e.target.value)
                    }
                    placeholder="ALUFANI"
                  />
                </div>
                <div>
                  <Label htmlFor="contactName">Nom du contact *</Label>
                  <Input
                    id="contactName"
                    value={formData.contactName}
                    onChange={(e) =>
                      handleInputChange("contactName", e.target.value)
                    }
                    placeholder="Jean Dupont"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="contact@entreprise.com"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Téléphone *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+33 1 23 45 67 89"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Adresse</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="123 Rue de la Paix, 75001 Paris"
                  rows={2}
                />
              </div>
            </div>
          )}

          {/* Étape 2: Détails du Projet */}
          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="projectDescription">
                  Description du projet *
                </Label>
                <Textarea
                  id="projectDescription"
                  value={formData.projectDescription}
                  onChange={(e) =>
                    handleInputChange("projectDescription", e.target.value)
                  }
                  placeholder="Décrivez vos besoins, objectifs et contraintes..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="urgency">Urgence du projet</Label>
                  <Select
                    value={formData.urgency}
                    onValueChange={(value) =>
                      handleInputChange("urgency", value)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="basse">
                        Basse - Pas de deadline
                      </SelectItem>
                      <SelectItem value="normale">
                        Normale - Dans les délais standards
                      </SelectItem>
                      <SelectItem value="haute">
                        Haute - Priorité élevée
                      </SelectItem>
                      <SelectItem value="critique">
                        Critique - Urgent
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="startDate">Date de début souhaitée</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) =>
                      handleInputChange("startDate", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="bg-orange-50 p-4 rounded-lg">
                <h4 className="font-semibold text-orange-900 mb-2">
                  Service sélectionné :
                </h4>
                <div className="text-orange-800">
                  <p>
                    <strong>{service.serviceName}</strong>
                  </p>
                  <p>Type: {service.serviceType}</p>
                  <p>
                    Prix: {service.price}€{service.unit.replace("€", "")}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Étape 3: Paiement (seulement pour abonnements) */}
          {currentStep === 3 && service.serviceType === "abonnement" && (
            <div className="space-y-4">
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-blue-900">
                    Paiement par Carte de Crédit Obligatoire
                  </h4>
                </div>
                <p className="text-blue-800 text-sm">
                  Les abonnements annuels nécessitent un paiement par carte de
                  crédit avec prélèvement mensuel automatique.
                </p>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                <p className="text-yellow-800 text-sm">
                  <strong>Montant mensuel :</strong>{" "}
                  {Math.round(service.price / 12)} €/mois
                  <br />
                  <strong>Total annuel :</strong> {service.price} €<br />
                  <strong>Premier prélèvement :</strong> Immédiatement après
                  validation
                </p>
              </div>

              <StripePayment
                serviceId={service.serviceId}
                serviceName={service.serviceName}
                serviceType={service.serviceType}
                amount={service.price * 100} // Stripe utilise les centimes
                customerData={{
                  name: formData.contactName,
                  email: formData.email,
                  companyName: formData.companyName,
                }}
                onSuccess={handlePaymentSuccess}
                onCancel={() => {
                  toast.error("Paiement annulé");
                  prevStep();
                }}
              />
            </div>
          )}

          {/* Étape de Confirmation */}
          {(currentStep === 3 && service.serviceType !== "abonnement") ||
            (currentStep === 4 && service.serviceType === "abonnement" && (
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-3">
                    Récapitulatif de votre commande
                  </h4>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p>
                        <strong>Entreprise :</strong> {formData.companyName}
                      </p>
                      <p>
                        <strong>Contact :</strong> {formData.contactName}
                      </p>
                      <p>
                        <strong>Email :</strong> {formData.email}
                      </p>
                      <p>
                        <strong>Téléphone :</strong> {formData.phone}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Service :</strong> {service.serviceName}
                      </p>
                      <p>
                        <strong>Type :</strong> {service.serviceType}
                      </p>
                      <p>
                        <strong>Prix :</strong> {service.price}€
                        {service.unit.replace("€", "")}
                      </p>
                      <p>
                        <strong>Urgence :</strong> {formData.urgency}
                      </p>
                    </div>
                  </div>

                  {service.serviceType === "abonnement" && paymentCompleted && (
                    <div className="mt-3 pt-3 border-t border-green-300">
                      <p className="text-green-800">
                        <strong>✓ Paiement effectué avec succès</strong>
                      </p>
                      <p className="text-green-700 text-sm">
                        Montant mensuel : {Math.round(service.price / 12)} €
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.acceptTerms}
                      onChange={(e) =>
                        handleInputChange("acceptTerms", e.target.checked)
                      }
                      className="w-4 h-4 text-orange-500"
                    />
                    <span className="text-sm">
                      J'accepte les conditions générales de vente *
                    </span>
                  </label>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.acceptProcessing}
                      onChange={(e) =>
                        handleInputChange("acceptProcessing", e.target.checked)
                      }
                      className="w-4 h-4 text-orange-500"
                    />
                    <span className="text-sm">
                      J'accepte le traitement de mes données personnelles *
                    </span>
                  </label>
                </div>

                {/* Section de paiement pour les services ponctuels et mensuels */}
                {service.serviceType !== "abonnement" && (
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-3">
                      Finaliser le paiement
                    </h4>
                    <p className="text-blue-800 text-sm mb-4">
                      {service.serviceType === "ponctuel"
                        ? "Paiement unique requis pour confirmer votre commande."
                        : "Configuration de l'abonnement mensuel."}
                    </p>

                    <StripePayment
                      serviceId={service.serviceId}
                      serviceName={service.serviceName}
                      serviceType={service.serviceType}
                      amount={service.price * 100}
                      customerData={{
                        name: formData.contactName,
                        email: formData.email,
                        companyName: formData.companyName,
                      }}
                      onSuccess={() => {
                        setPaymentCompleted(true);
                        toast.success("Paiement effectué avec succès !");
                      }}
                      onCancel={() => {
                        toast.error("Paiement annulé");
                      }}
                    />
                  </div>
                )}
              </div>
            ))}

          {/* Boutons de navigation */}
          <div className="flex justify-between mt-8 pt-4 border-t">
            <Button
              variant="outline"
              onClick={currentStep === 1 ? onClose : prevStep}
            >
              {currentStep === 1 ? "Annuler" : "Précédent"}
            </Button>

            <div className="flex gap-2">
              {currentStep < totalSteps ? (
                <Button
                  onClick={nextStep}
                  className="bg-orange-500 hover:bg-orange-600"
                  disabled={
                    (currentStep === 1 &&
                      (!formData.companyName ||
                        !formData.contactName ||
                        !formData.email ||
                        !formData.phone)) ||
                    (currentStep === 2 && !formData.projectDescription) ||
                    (currentStep === 3 &&
                      service.serviceType === "abonnement" &&
                      !paymentCompleted)
                  }
                >
                  Suivant
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={
                    !formData.acceptTerms ||
                    !formData.acceptProcessing ||
                    (service.serviceType !== "abonnement" && !paymentCompleted)
                  }
                  className="bg-green-600 hover:bg-green-700"
                >
                  <Check className="w-4 h-4 mr-2" />
                  {service.serviceType === "abonnement"
                    ? "Confirmer l'abonnement"
                    : "Confirmer la commande"}
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ServiceOrderForm;
