/**
 * Utilitaires pour l'affichage des montants et devises
 * Norme : Le sigle "€" doit toujours être placé APRÈS le montant
 */

/**
 * Formate un montant avec le symbole € placé après le chiffre
 * @param amount - Le montant à formater
 * @param locale - La locale à utiliser (par défaut 'fr-FR')
 * @returns Le montant formaté avec € à la fin
 */
export function formatCurrency(
  amount: number,
  locale: string = "fr-FR"
): string {
  return `${amount.toLocaleString(locale)} €`;
}

/**
 * Formate un montant en milliers avec le symbole € placé après
 * @param amount - Le montant à formater
 * @param locale - La locale à utiliser (par défaut 'fr-FR')
 * @returns Le montant formaté en K€ avec € à la fin
 */
export function formatCurrencyK(
  amount: number,
  locale: string = "fr-FR"
): string {
  return `${(amount / 1000).toFixed(0)}K €`;
}

/**
 * Formate un montant avec décimales et le symbole € placé après
 * @param amount - Le montant à formater
 * @param decimals - Nombre de décimales (par défaut 2)
 * @param locale - La locale à utiliser (par défaut 'fr-FR')
 * @returns Le montant formaté avec décimales et € à la fin
 */
export function formatCurrencyWithDecimals(
  amount: number,
  decimals: number = 2,
  locale: string = "fr-FR"
): string {
  return `${amount.toFixed(decimals)} €`;
}

/**
 * Parse un string formaté avec € et retourne le montant numérique
 * @param formattedAmount - Le montant formaté (ex: "1,250 €")
 * @returns Le montant numérique
 */
export function parseCurrency(formattedAmount: string): number {
  return parseFloat(formattedAmount.replace(/[€\s,]/g, "").replace(",", "."));
}

/**
 * Constantes pour l'affichage cohérent des devises
 */
export const CURRENCY_SYMBOL = "€";
export const CURRENCY_POSITION = "after"; // Position du symbole € : toujours après le montant

/**
 * Exemples d'utilisation :
 *
 * formatCurrency(1234.56)           → "1,234.56 €"
 * formatCurrencyK(358000)           → "358K €"
 * formatCurrencyWithDecimals(99.9)  → "99.90 €"
 *
 * ❌ Incorrect : "€1,234"
 * ✅ Correct   : "1,234 €"
 */
