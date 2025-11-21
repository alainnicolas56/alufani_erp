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
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
  Search,
  Filter,
  Eye,
  Check,
  X,
  Clock,
  Euro,
  Building,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  FileText,
} from "lucide-react";

// Données d'exemple des commandes
const sampleOrders = [
  {
    id: "CMD-001",
    date: "2025-08-18",
    companyName: "Tech Solutions SARL",
    contactName: "Marie Dupont",
    email: "marie@techsolutions.fr",
    phone: "+33 1 23 45 67 89",
    serviceName: "Maintenance Mensuelle",
    serviceType: "mensuel",
    price: 890,
    status: "pending",
    urgency: "normale",
    projectDescription:
      "Maintenance de notre site e-commerce et ajout de nouvelles fonctionnalités.",
    paymentMethod: "invoice",
  },
  {
    id: "CMD-002",
    date: "2025-08-17",
    companyName: "StartUp Innovante",
    contactName: "Jean Martin",
    email: "jean@startup.com",
    phone: "+33 6 78 90 12 34",
    serviceName: "Partenariat Annuel",
    serviceType: "abonnement",
    price: 8900,
    status: "accepted",
    urgency: "haute",
    projectDescription:
      "Développement d'une plateforme SaaS complète avec architecture microservices.",
    paymentMethod: "card",
    cardLast4: "1234",
  },
  {
    id: "CMD-003",
    date: "2025-08-16",
    companyName: "PME Commerce",
    contactName: "Sophie Bernard",
    email: "sophie@pmecommerce.fr",
    phone: "+33 2 34 56 78 90",
    serviceName: "Développement Ponctuel",
    serviceType: "ponctuel",
    price: 75,
    status: "completed",
    urgency: "critique",
    projectDescription:
      "Correction urgente de bugs sur le système de paiement.",
    paymentMethod: "invoice",
  },
];

export function ServiceOrdersManagement() {
  const [orders, setOrders] = useState(sampleOrders);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.contactName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.serviceName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || order.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return (
          <Badge
            variant="secondary"
            className="bg-yellow-100 text-yellow-800"
          >
            En attente
          </Badge>
        );
      case "accepted":
        return <Badge className="bg-blue-500 text-white">Acceptée</Badge>;
      case "in-progress":
        return <Badge className="bg-purple-500 text-white">En cours</Badge>;
      case "completed":
        return <Badge className="bg-green-500 text-white">Terminée</Badge>;
      case "rejected":
        return <Badge variant="destructive">Refusée</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case "critique":
        return <Badge variant="destructive">Critique</Badge>;
      case "haute":
        return <Badge className="bg-orange-500 text-white">Haute</Badge>;
      case "normale":
        return <Badge variant="secondary">Normale</Badge>;
      case "basse":
        return <Badge variant="outline">Basse</Badge>;
      default:
        return <Badge variant="secondary">{urgency}</Badge>;
    }
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
  };

  const getOrdersByStatus = (status: string) => {
    return orders.filter((order) => order.status === status).length;
  };

  return (
    <div className="space-y-6">
      {/* En-tête */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FileText className="w-6 h-6" />
          Gestion des Commandes de Services
        </h1>
        <p className="text-blue-100 mt-1">
          Administration et suivi des demandes clients
        </p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">En attente</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {getOrdersByStatus("pending")}
                </p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Acceptées</p>
                <p className="text-2xl font-bold text-blue-600">
                  {getOrdersByStatus("accepted")}
                </p>
              </div>
              <Check className="w-8 h-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">En cours</p>
                <p className="text-2xl font-bold text-purple-600">
                  {getOrdersByStatus("in-progress")}
                </p>
              </div>
              <Clock className="w-8 h-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Terminées</p>
                <p className="text-2xl font-bold text-green-600">
                  {getOrdersByStatus("completed")}
                </p>
              </div>
              <Check className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres et recherche */}
      <Card>
        <CardHeader>
          <CardTitle>Filtres</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-center">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Rechercher par entreprise, contact ou service..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <Tabs
              value={statusFilter}
              onValueChange={setStatusFilter}
            >
              <TabsList>
                <TabsTrigger value="all">Toutes</TabsTrigger>
                <TabsTrigger value="pending">En attente</TabsTrigger>
                <TabsTrigger value="accepted">Acceptées</TabsTrigger>
                <TabsTrigger value="in-progress">En cours</TabsTrigger>
                <TabsTrigger value="completed">Terminées</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardContent>
      </Card>

      {/* Liste des commandes */}
      <div className="grid gap-4">
        {filteredOrders.map((order) => (
          <Card
            key={order.id}
            className="cursor-pointer hover:shadow-md transition-shadow"
          >
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="font-semibold text-lg">
                      {order.companyName}
                    </h3>
                    {getStatusBadge(order.status)}
                    {getUrgencyBadge(order.urgency)}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      <span>{order.contactName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      <span>{order.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(order.date).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span className="font-medium">{order.serviceName}</span>
                    <span className="ml-2 text-gray-500">•</span>
                    <span className="ml-2 font-bold text-green-600">
                      {order.price} €{" "}
                      {order.serviceType === "ponctuel"
                        ? "/heure"
                        : order.serviceType === "mensuel"
                        ? "/mois"
                        : "/an"}
                    </span>
                  </div>

                  {order.serviceType === "abonnement" &&
                    order.paymentMethod === "card" && (
                      <div className="mt-2 flex items-center gap-2 text-sm text-blue-600">
                        <CreditCard className="w-4 h-4" />
                        <span>
                          Paiement mensuel par carte ****{order.cardLast4}
                        </span>
                      </div>
                    )}
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedOrder(order)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    Voir
                  </Button>

                  {order.status === "pending" && (
                    <>
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={() => handleStatusChange(order.id, "accepted")}
                      >
                        <Check className="w-4 h-4 mr-1" />
                        Accepter
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleStatusChange(order.id, "rejected")}
                      >
                        <X className="w-4 h-4 mr-1" />
                        Refuser
                      </Button>
                    </>
                  )}

                  {order.status === "accepted" && (
                    <Button
                      size="sm"
                      className="bg-purple-600 hover:bg-purple-700"
                      onClick={() =>
                        handleStatusChange(order.id, "in-progress")
                      }
                    >
                      Démarrer
                    </Button>
                  )}

                  {order.status === "in-progress" && (
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleStatusChange(order.id, "completed")}
                    >
                      Terminer
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de détails */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <Card className="w-full max-w-3xl m-4 max-h-[90vh] overflow-y-auto">
            <CardHeader className="border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    Détails de la commande {selectedOrder.id}
                  </CardTitle>
                  <CardDescription>{selectedOrder.companyName}</CardDescription>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedOrder(null)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Informations client */}
                <div>
                  <h3 className="font-semibold mb-3">Informations Client</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Entreprise :</strong> {selectedOrder.companyName}
                    </p>
                    <p>
                      <strong>Contact :</strong> {selectedOrder.contactName}
                    </p>
                    <p>
                      <strong>Email :</strong> {selectedOrder.email}
                    </p>
                    <p>
                      <strong>Téléphone :</strong> {selectedOrder.phone}
                    </p>
                    <p>
                      <strong>Date :</strong>{" "}
                      {new Date(selectedOrder.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Informations service */}
                <div>
                  <h3 className="font-semibold mb-3">Service Demandé</h3>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Service :</strong> {selectedOrder.serviceName}
                    </p>
                    <p>
                      <strong>Type :</strong> {selectedOrder.serviceType}
                    </p>
                    <p>
                      <strong>Prix :</strong> {selectedOrder.price} €
                    </p>
                    <p>
                      <strong>Urgence :</strong>{" "}
                      {getUrgencyBadge(selectedOrder.urgency)}
                    </p>
                    <p>
                      <strong>Statut :</strong>{" "}
                      {getStatusBadge(selectedOrder.status)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description du projet */}
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Description du Projet</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm">{selectedOrder.projectDescription}</p>
                </div>
              </div>

              {/* Informations de paiement */}
              <div className="mt-6">
                <h3 className="font-semibold mb-3">Paiement</h3>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2">
                    {selectedOrder.paymentMethod === "card" ? (
                      <CreditCard className="w-5 h-5 text-blue-600" />
                    ) : (
                      <FileText className="w-5 h-5 text-blue-600" />
                    )}
                    <span className="text-sm">
                      {selectedOrder.paymentMethod === "card"
                        ? `Paiement par carte ****${selectedOrder.cardLast4}`
                        : "Facturation après prestation"}
                    </span>
                  </div>
                  {selectedOrder.serviceType === "abonnement" && (
                    <p className="text-xs text-blue-700 mt-2">
                      Prélèvement mensuel de{" "}
                      {Math.round(selectedOrder.price / 12)} €
                    </p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default ServiceOrdersManagement;
