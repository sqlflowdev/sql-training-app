import React from 'react';
import { Users, AlertCircle, Link, Lightbulb } from 'lucide-react';
import CodeBlock from './CodeBlock';

const JoinExamples = () => {
  const basicJoinsExample = `-- Types de jointures de base
-- INNER JOIN : seulement les correspondances
SELECT 
  c.nom_client,
  c.email,
  cmd.date_commande,
  cmd.montant
FROM clients c
INNER JOIN commandes cmd ON c.id_client = cmd.id_client
WHERE cmd.date_commande >= '2024-01-01';

-- LEFT JOIN : tous les clients, même sans commandes
SELECT 
  c.nom_client,
  c.email,
  COUNT(cmd.id_commande) as nb_commandes,
  COALESCE(SUM(cmd.montant), 0) as ca_total
FROM clients c
LEFT JOIN commandes cmd ON c.id_client = cmd.id_client
GROUP BY c.id_client, c.nom_client, c.email
ORDER BY ca_total DESC;

-- RIGHT JOIN : toutes les commandes, même si client supprimé
SELECT 
  COALESCE(c.nom_client, 'Client supprimé') as nom_client,
  cmd.date_commande,
  cmd.montant
FROM clients c
RIGHT JOIN commandes cmd ON c.id_client = cmd.id_client
WHERE cmd.date_commande >= '2024-01-01';`;

  const crossJoinExample = `-- CROSS JOIN : Produit cartésien (ATTENTION !)
-- Exemple 1 : Générer toutes les combinaisons possibles
SELECT 
  p.nom_produit,
  c.nom_categorie,
  p.prix * c.coefficient_marge as prix_avec_marge
FROM produits p
CROSS JOIN categories c
WHERE p.actif = true 
  AND c.actif = true;

-- Exemple 2 : Créer un calendrier de disponibilités
WITH dates_semaine AS (
  SELECT generate_series(
    '2024-01-01'::date, 
    '2024-01-07'::date, 
    '1 day'::interval
  )::date as date_jour
),
creneaux AS (
  SELECT unnest(ARRAY['09:00', '10:00', '11:00', '14:00', '15:00', '16:00']) as heure
)
SELECT 
  d.date_jour,
  c.heure,
  d.date_jour + c.heure::time as datetime_creneau,
  'Disponible' as statut
FROM dates_semaine d
CROSS JOIN creneaux c
WHERE EXTRACT(dow FROM d.date_jour) BETWEEN 1 AND 5  -- Lundi à vendredi
ORDER BY d.date_jour, c.heure;`;

  const dangerousCrossJoinExample = `-- ⚠️ CROSS JOIN DANGEREUX - À ÉVITER ⚠️
-- Ce type de requête peut créer des millions de lignes !

-- MAUVAIS : Sans condition WHERE
SELECT *
FROM clients c
CROSS JOIN commandes cmd;  -- Si 1000 clients × 10000 commandes = 10M lignes !

-- MAUVAIS : Oubli de condition de jointure (devient un CROSS JOIN implicite)
SELECT 
  c.nom_client,
  cmd.montant
FROM clients c, commandes cmd  -- Virgule = CROSS JOIN implicite
-- WHERE c.id_client = cmd.id_client;  -- Condition oubliée !

-- BON : Toujours limiter avec WHERE ou utiliser INNER JOIN
SELECT 
  c.nom_client,
  cmd.montant
FROM clients c
CROSS JOIN commandes cmd
WHERE c.id_client = cmd.id_client  -- Condition explicite
  AND cmd.date_commande >= '2024-01-01'
LIMIT 100;  -- Sécurité supplémentaire`;

  const usefulCrossJoinExample = `-- Cas d'usage utiles pour CROSS JOIN
-- 1. Matrice de comparaison de prix
WITH concurrents AS (
  SELECT 'Concurrent A' as nom, 100 as prix_produit1, 150 as prix_produit2
  UNION ALL
  SELECT 'Concurrent B', 95, 160
  UNION ALL
  SELECT 'Notre entreprise', 90, 145
),
produits AS (
  SELECT 'Produit 1' as nom_produit, 'prix_produit1' as colonne_prix
  UNION ALL
  SELECT 'Produit 2', 'prix_produit2'
)
SELECT 
  p.nom_produit,
  c.nom as concurrent,
  CASE p.colonne_prix
    WHEN 'prix_produit1' THEN c.prix_produit1
    WHEN 'prix_produit2' THEN c.prix_produit2
  END as prix
FROM produits p
CROSS JOIN concurrents c
ORDER BY p.nom_produit, prix;

-- 2. Générer des rapports pour toutes les combinaisons
SELECT 
  r.nom_region,
  m.nom_mois,
  COALESCE(v.ca, 0) as chiffre_affaires
FROM (VALUES ('Nord'), ('Sud'), ('Est'), ('Ouest')) r(nom_region)
CROSS JOIN (VALUES ('Janvier'), ('Février'), ('Mars')) m(nom_mois)
LEFT JOIN ventes_mensuelles v ON v.region = r.nom_region AND v.mois = m.nom_mois
ORDER BY r.nom_region, m.nom_mois;`;

  const complexJoinExample = `-- Jointures complexes avec CTE
WITH 
-- Clients avec leur dernière commande
derniere_commande_client AS (
  SELECT 
    id_client,
    MAX(date_commande) as derniere_commande
  FROM commandes
  GROUP BY id_client
),
-- Statistiques par client
stats_clients AS (
  SELECT 
    id_client,
    COUNT(*) as nb_commandes,
    SUM(montant) as ca_total,
    AVG(montant) as panier_moyen,
    MIN(date_commande) as premiere_commande,
    MAX(date_commande) as derniere_commande
  FROM commandes
  GROUP BY id_client
)
SELECT 
  c.nom_client,
  c.email,
  c.ville,
  s.nb_commandes,
  s.ca_total,
  ROUND(s.panier_moyen, 2) as panier_moyen,
  s.premiere_commande,
  s.derniere_commande,
  -- Segmentation client
  CASE 
    WHEN s.ca_total > 5000 THEN 'VIP'
    WHEN s.ca_total > 1000 THEN 'Premium'
    WHEN s.nb_commandes > 5 THEN 'Fidèle'
    ELSE 'Standard'
  END as segment_client,
  -- Jours depuis dernière commande
  CURRENT_DATE - s.derniere_commande as jours_inactivite
FROM clients c
INNER JOIN stats_clients s ON c.id_client = s.id_client
LEFT JOIN derniere_commande_client dc ON c.id_client = dc.id_client
WHERE c.actif = true
ORDER BY s.ca_total DESC;`;

  const joinPerformanceExample = `-- Optimisation des jointures
-- 1. Utiliser des index sur les colonnes de jointure
CREATE INDEX idx_commandes_client ON commandes(id_client);
CREATE INDEX idx_commandes_date ON commandes(date_commande);

-- 2. Filtrer AVANT la jointure quand possible
WITH commandes_recentes AS (
  SELECT id_client, montant, date_commande
  FROM commandes
  WHERE date_commande >= '2024-01-01'  -- Filtre AVANT jointure
)
SELECT 
  c.nom_client,
  cr.montant,
  cr.date_commande
FROM clients c
INNER JOIN commandes_recentes cr ON c.id_client = cr.id_client;

-- 3. Éviter les jointures sur des fonctions
-- MAUVAIS :
SELECT *
FROM clients c
JOIN commandes cmd ON UPPER(c.email) = UPPER(cmd.email_client);

-- BON :
SELECT *
FROM clients c
JOIN commandes cmd ON c.email = cmd.email_client
WHERE UPPER(c.email) LIKE 'JEAN%';`;

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Users className="w-5 h-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-blue-800">
            Les Jointures en SQL
          </h3>
        </div>
        <p className="text-blue-700">
          Les jointures permettent de combiner des données de plusieurs tables. 
          Chaque type de jointure a son usage spécifique, et le CROSS JOIN nécessite 
          une attention particulière pour éviter des résultats explosifs.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Link className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Jointures de Base</h3>
          </div>
          <p className="text-gray-600 mb-4">
            INNER, LEFT et RIGHT JOIN - les jointures les plus couramment utilisées.
          </p>
          <CodeBlock code={basicJoinsExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Users className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">CROSS JOIN - Cas d'Usage Utiles</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Le CROSS JOIN peut être très utile pour générer des combinaisons ou des matrices.
          </p>
          <CodeBlock code={crossJoinExample} />
        </div>

        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
            <h3 className="text-xl font-semibold text-red-800">⚠️ CROSS JOIN Dangereux</h3>
          </div>
          <p className="text-red-600 mb-4">
            Attention ! Un CROSS JOIN sans condition peut créer des millions de lignes et planter votre base.
          </p>
          <CodeBlock code={dangerousCrossJoinExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Users className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">CROSS JOIN Pratique</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Exemples concrets d'utilisation du CROSS JOIN pour des besoins métier.
          </p>
          <CodeBlock code={usefulCrossJoinExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Link className="w-5 h-5 text-indigo-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Jointures Complexes avec CTE</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Combiner CTE et jointures pour des analyses sophistiquées.
          </p>
          <CodeBlock code={complexJoinExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Link className="w-5 h-5 text-orange-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Optimisation des Jointures</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Bonnes pratiques pour des jointures performantes.
          </p>
          <CodeBlock code={joinPerformanceExample} />
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-yellow-800">Règles d'Or des Jointures</h3>
        </div>
        <ul className="text-yellow-700 space-y-1">
          <li>• <strong>INNER JOIN</strong> : Seulement les correspondances exactes</li>
          <li>• <strong>LEFT JOIN</strong> : Toutes les lignes de la table de gauche</li>
          <li>• <strong>CROSS JOIN</strong> : Toujours avec une condition WHERE restrictive</li>
          <li>• Créez des index sur les colonnes de jointure</li>
          <li>• Filtrez avant de joindre quand possible</li>
          <li>• Testez vos CROSS JOIN sur un échantillon d'abord !</li>
          <li>• Utilisez EXPLAIN ANALYZE pour vérifier les performances</li>
        </ul>
      </div>
    </div>
  );
};

export default JoinExamples;