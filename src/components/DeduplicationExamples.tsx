import React from 'react';
import { Filter, AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';
import CodeBlock from './CodeBlock';

const DeduplicationExamples = () => {
  const distinctExample = `-- Méthode 1 : DISTINCT simple
-- Attention : ne fonctionne que si TOUTES les colonnes sont identiques
SELECT DISTINCT 
  nom_client,
  email,
  ville
FROM clients
WHERE date_creation >= '2024-01-01';

-- Problème : si d'autres colonnes diffèrent, les lignes ne seront pas considérées comme doublons
SELECT DISTINCT 
  nom_client,
  email,
  ville,
  date_creation  -- Cette colonne peut créer des "faux" doublons
FROM clients;`;

  const windowFunctionExample = `-- Méthode 2 : ROW_NUMBER() avec PARTITION BY (RECOMMANDÉE)
WITH clients_dedupliques AS (
  SELECT 
    id_client,
    nom_client,
    email,
    ville,
    date_creation,
    -- Numéroter les doublons par email (critère de déduplication)
    ROW_NUMBER() OVER (
      PARTITION BY email 
      ORDER BY date_creation DESC  -- Garder le plus récent
    ) as rn
  FROM clients
)
SELECT 
  id_client,
  nom_client,
  email,
  ville,
  date_creation
FROM clients_dedupliques
WHERE rn = 1  -- Ne garder que la première occurrence
ORDER BY nom_client;`;

  const complexDeduplicationExample = `-- Méthode 3 : Déduplication complexe avec plusieurs critères
WITH analyse_doublons AS (
  SELECT 
    id_commande,
    id_client,
    date_commande,
    montant,
    statut,
    -- Identifier les doublons potentiels
    ROW_NUMBER() OVER (
      PARTITION BY id_client, DATE(date_commande), montant 
      ORDER BY 
        CASE WHEN statut = 'confirmee' THEN 1 ELSE 2 END,  -- Priorité aux confirmées
        date_commande DESC  -- Puis la plus récente
    ) as rang_doublon,
    -- Compter les doublons
    COUNT(*) OVER (
      PARTITION BY id_client, DATE(date_commande), montant
    ) as nb_doublons
  FROM commandes
  WHERE date_commande >= '2024-01-01'
),
commandes_nettoyees AS (
  SELECT 
    id_commande,
    id_client,
    date_commande,
    montant,
    statut,
    nb_doublons
  FROM analyse_doublons
  WHERE rang_doublon = 1  -- Garder seulement la meilleure occurrence
)
SELECT 
  c.*,
  CASE 
    WHEN nb_doublons > 1 THEN 'Doublon détecté et nettoyé'
    ELSE 'Commande unique'
  END as statut_nettoyage
FROM commandes_nettoyees c
ORDER BY id_client, date_commande;`;

  const existsExample = `-- Méthode 4 : EXISTS pour éviter les doublons lors d'INSERT
-- Insérer seulement les nouveaux clients
INSERT INTO clients_master (nom, email, ville)
SELECT DISTINCT 
  nom,
  email,
  ville
FROM clients_import ci
WHERE NOT EXISTS (
  SELECT 1 
  FROM clients_master cm 
  WHERE cm.email = ci.email
);

-- Ou avec LEFT JOIN (alternative)
INSERT INTO clients_master (nom, email, ville)
SELECT DISTINCT 
  ci.nom,
  ci.email,
  ci.ville
FROM clients_import ci
LEFT JOIN clients_master cm ON cm.email = ci.email
WHERE cm.email IS NULL;`;

  const groupByExample = `-- Méthode 5 : GROUP BY avec agrégations
-- Utile quand on veut consolider les doublons
SELECT 
  email,
  -- Prendre le nom le plus récent
  MAX(nom_client) as nom_client,
  -- Prendre la ville la plus fréquente
  MODE() WITHIN GROUP (ORDER BY ville) as ville_principale,
  -- Compter les occurrences
  COUNT(*) as nb_occurrences,
  -- Première et dernière création
  MIN(date_creation) as premiere_creation,
  MAX(date_creation) as derniere_creation,
  -- Lister tous les IDs
  STRING_AGG(id_client::text, ', ' ORDER BY date_creation) as tous_les_ids
FROM clients
GROUP BY email
HAVING COUNT(*) > 1  -- Seulement les emails en doublon
ORDER BY nb_occurrences DESC;`;

  const preventDuplicatesExample = `-- Prévenir les doublons avec des contraintes
-- 1. Contrainte UNIQUE
ALTER TABLE clients 
ADD CONSTRAINT uk_clients_email UNIQUE (email);

-- 2. Contrainte UNIQUE composite
ALTER TABLE commandes 
ADD CONSTRAINT uk_commandes_client_date_montant 
UNIQUE (id_client, date_commande, montant);

-- 3. Index unique partiel (PostgreSQL)
CREATE UNIQUE INDEX uk_clients_email_actifs 
ON clients (email) 
WHERE statut = 'actif';

-- 4. Utiliser UPSERT (INSERT ... ON CONFLICT)
INSERT INTO clients (nom, email, ville)
VALUES ('Jean Dupont', 'jean@email.com', 'Paris')
ON CONFLICT (email) 
DO UPDATE SET 
  nom = EXCLUDED.nom,
  ville = EXCLUDED.ville,
  date_modification = CURRENT_TIMESTAMP;`;

  return (
    <div className="space-y-8">
      <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <AlertTriangle className="w-5 h-5 text-red-600 mr-2" />
          <h3 className="text-lg font-semibold text-red-800">
            Pourquoi les Doublons sont Problématiques ?
          </h3>
        </div>
        <p className="text-red-700">
          Les doublons faussent les analyses, gonflent les métriques, créent des incohérences 
          dans les rapports et peuvent causer des erreurs dans les processus métier. 
          Il est crucial de les identifier et les traiter correctement.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">DISTINCT - Méthode Simple</h3>
          </div>
          <p className="text-gray-600 mb-4">
            DISTINCT fonctionne bien pour des cas simples, mais attention aux colonnes supplémentaires 
            qui peuvent créer de "faux" doublons.
          </p>
          <CodeBlock code={distinctExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">ROW_NUMBER() - Méthode Recommandée</h3>
          </div>
          <p className="text-gray-600 mb-4">
            La méthode la plus flexible : vous contrôlez les critères de déduplication et 
            quelle occurrence garder.
          </p>
          <CodeBlock code={windowFunctionExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Déduplication Complexe</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Pour des cas avancés avec plusieurs critères et priorités personnalisées.
          </p>
          <CodeBlock code={complexDeduplicationExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-indigo-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">EXISTS - Éviter les Doublons à l'Insertion</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Prévenez les doublons dès l'insertion avec EXISTS ou LEFT JOIN.
          </p>
          <CodeBlock code={existsExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Filter className="w-5 h-5 text-orange-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">GROUP BY - Consolidation</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Quand vous voulez consolider les doublons plutôt que les supprimer.
          </p>
          <CodeBlock code={groupByExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <CheckCircle className="w-5 h-5 text-teal-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Prévention - Contraintes</h3>
          </div>
          <p className="text-gray-600 mb-4">
            La meilleure approche : empêcher les doublons dès la conception avec des contraintes.
          </p>
          <CodeBlock code={preventDuplicatesExample} />
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-yellow-800">Stratégie Recommandée</h3>
        </div>
        <ul className="text-yellow-700 space-y-1">
          <li>• <strong>Prévention</strong> : Utilisez des contraintes UNIQUE dès la conception</li>
          <li>• <strong>Détection</strong> : ROW_NUMBER() avec PARTITION BY pour identifier les doublons</li>
          <li>• <strong>Nettoyage</strong> : Définissez des règles claires pour choisir quelle occurrence garder</li>
          <li>• <strong>Monitoring</strong> : Surveillez régulièrement l'apparition de nouveaux doublons</li>
          <li>• Évitez DISTINCT sur de gros volumes sans critères précis</li>
        </ul>
      </div>
    </div>
  );
};

export default DeduplicationExamples;