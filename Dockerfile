# Dockerfile pour ALUFANI ERP - Optimisé pour NAS TERRANAS
FROM node:20-alpine AS base

# Installation des dépendances système nécessaires
RUN apk add --no-cache libc6-compat curl

# Définir le répertoire de travail
WORKDIR /app

# Définir les variables d'environnement pour la production
ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Étape de construction des dépendances
FROM base AS deps
# Copier les fichiers de configuration des dépendances
COPY package.json package-lock.json* ./

# Installer les dépendances avec npm ci pour un build reproductible
RUN npm ci --only=production && npm cache clean --force

# Étape de construction de l'application
FROM base AS builder
WORKDIR /app

# Copier les dépendances depuis l'étape précédente
COPY --from=deps /app/node_modules ./node_modules

# Copier tout le code source
COPY . .

# Installer toutes les dépendances (dev incluses) pour le build
RUN npm ci

# Construire l'application Next.js
RUN npm run build

# Étape finale - Image de production
FROM base AS runner
WORKDIR /app

# Créer un utilisateur non-root pour la sécurité
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copier les fichiers publics
COPY --from=builder /app/public ./public

# Copier les fichiers de build avec les bonnes permissions
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Créer le répertoire pour les logs
RUN mkdir -p /app/logs && chown nextjs:nodejs /app/logs

# Passer à l'utilisateur non-root
USER nextjs

# Exposer le port 3000
EXPOSE 3000

# Variables d'environnement pour l'exécution
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

# Healthcheck pour vérifier que l'application fonctionne
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/api/health || exit 1

# Commande de démarrage
CMD ["node", "server.js"]