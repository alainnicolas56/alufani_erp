"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FileText, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

interface Client {
  id: number;
  nom: string;
  prenom: string;
}

interface Session {
  id: number;
  projet_nom: string;
  client_nom: string;
  date_debut: string;
  duree_heures: number;
  montant: number;
}

interface CreateInvoiceDialogProps {
  sessions: Session[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CreateInvoiceDialog({
  sessions,
  open,
  onOpenChange,
  onSuccess,
}: CreateInvoiceDialogProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>("");
  const [dateFacture, setDateFacture] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [dateEcheance, setDateEcheance] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (open) {
      loadClients();
      // Calculer la date d'échéance à 30 jours
      const echeance = new Date();
      echeance.setDate(echeance.getDate() + 30);
      setDateEcheance(echeance.toISOString().split("T")[0]);
    }
  }, [open]);

  const loadClients = async () => {
    try {
      const response = await fetch("/api/clients");
      if (response.ok) {
        const data = await response.json();
        setClients(data);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des clients:", error);
    }
  };

  const getTotalAmount = (): number => {
    return sessions.reduce((sum, s) => sum + Number(s.montant || 0), 0);
  };

  const getTotalHours = (): number => {
    return sessions.reduce((sum, s) => sum + Number(s.duree_heures || 0), 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedClientId) {
      alert("Veuillez sélectionner un client");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/sessions/create-invoice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          session_ids: sessions.map((s) => s.id),
          client_id: parseInt(selectedClientId),
          date_facture: dateFacture,
          date_echeance: dateEcheance,
          notes,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        onOpenChange(false);
        onSuccess?.();
        // Rediriger vers la facture créée
        router.push(`/dashboard/factures/${data.facture_id}`);
      } else {
        const error = await response.json();
        alert("Erreur: " + (error.error || "Erreur inconnue"));
      }
    } catch (error) {
      console.error("Erreur lors de la création de la facture:", error);
      alert("Erreur lors de la création de la facture");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Créer une facture
          </DialogTitle>
          <DialogDescription>
            Générer une facture à partir de {sessions.length} session(s) de
            travail
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Résumé des sessions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Résumé</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-600">Sessions sélectionnées</p>
                <p className="font-semibold text-lg">{sessions.length}</p>
              </div>
              <div>
                <p className="text-gray-600">Heures totales</p>
                <p className="font-semibold text-lg">
                  {getTotalHours().toFixed(2)}h
                </p>
              </div>
              <div>
                <p className="text-gray-600">Montant HT</p>
                <p className="font-semibold text-lg">
                  {getTotalAmount().toFixed(2)}€
                </p>
              </div>
              <div>
                <p className="text-gray-600">Montant TTC (TVA 20%)</p>
                <p className="font-semibold text-lg text-green-600">
                  {(getTotalAmount() * 1.2).toFixed(2)}€
                </p>
              </div>
            </div>
          </div>

          {/* Liste des sessions */}
          <div>
            <Label className="mb-2 block">Sessions à facturer</Label>
            <div className="border rounded-lg divide-y max-h-48 overflow-y-auto">
              {sessions.map((session) => (
                <div
                  key={session.id}
                  className="p-3 text-sm"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold">{session.projet_nom}</p>
                      <p className="text-gray-600 text-xs">
                        {new Date(session.date_debut).toLocaleDateString(
                          "fr-FR"
                        )}{" "}
                        - {Number(session.duree_heures).toFixed(2)}h
                      </p>
                    </div>
                    <p className="font-semibold text-green-600">
                      {Number(session.montant).toFixed(2)}€
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sélection du client */}
          <div>
            <Label htmlFor="client">Client *</Label>
            <Select
              value={selectedClientId}
              onValueChange={setSelectedClientId}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionnez un client" />
              </SelectTrigger>
              <SelectContent>
                {clients.map((client) => (
                  <SelectItem
                    key={client.id}
                    value={client.id.toString()}
                  >
                    {client.nom} {client.prenom}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="date_facture">Date de facture</Label>
              <Input
                id="date_facture"
                type="date"
                value={dateFacture}
                onChange={(e) => setDateFacture(e.target.value)}
                required
              />
            </div>
            <div>
              <Label htmlFor="date_echeance">Date d'échéance</Label>
              <Input
                id="date_echeance"
                type="date"
                value={dateEcheance}
                onChange={(e) => setDateEcheance(e.target.value)}
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <Label htmlFor="notes">Notes (optionnel)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ajoutez des notes pour cette facture..."
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Création en cours...
                </>
              ) : (
                <>
                  <FileText className="h-4 w-4" />
                  Créer la facture
                </>
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
