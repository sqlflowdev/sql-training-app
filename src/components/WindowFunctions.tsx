import React from 'react';
import { Target, TrendingUp, BarChart3, Lightbulb } from 'lucide-react';
import CodeBlock from './CodeBlock';

const WindowFunctions = () => {
  const partitionExample = `-- Fonctions de fenêtrage avec PARTITION BY
SELECT 
  nom_employe,
  departement,
  salaire,
  -- Rang dans le département
  ROW_NUMBER() OVER (PARTITION BY departement ORDER BY salaire DESC) as rang_dept,
  -- Rang dense (sans trous)
  DENSE_RANK() OVER (PARTITION BY departement ORDER BY salaire DESC) as rang_dense,
  -- Salaire moyen du département
  AVG(salaire) OVER (PARTITION BY departement) as salaire_moyen_dept,
  -- Différence avec la moyenne du département
  salaire - AVG(salaire) OVER (PARTITION BY departement) as ecart_moyenne,
  -- Pourcentage du salaire total du département
  ROUND(salaire * 100.0 / SUM(salaire) OVER (PARTITION BY departement), 2) as pct_salaire_dept
FROM employes
ORDER BY departement, salaire DESC;`;

  const runningTotalExample = `-- Totaux cumulés et moyennes mobiles
WITH ventes_quotidiennes AS (
  SELECT 
    date_vente,
    SUM(montant) as ca_jour
  FROM commandes
  WHERE date_vente >= '2024-01-01'
  GROUP BY date_vente
)
SELECT 
  date_vente,
  ca_jour,
  -- Total cumulé depuis le début
  SUM(ca_jour) OVER (ORDER BY date_vente) as ca_cumule,
  -- Moyenne mobile sur 7 jours
  AVG(ca_jour) OVER (
    ORDER BY date_vente 
    ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
  ) as moyenne_7j,
  -- Comparaison avec le jour précédent
  LAG(ca_jour, 1) OVER (ORDER BY date_vente) as ca_jour_precedent,
  -- Évolution en pourcentage
  CASE 
    WHEN LAG(ca_jour, 1) OVER (ORDER BY date_vente) IS NULL THEN 0
    ELSE ROUND(
      (ca_jour - LAG(ca_jour, 1) OVER (ORDER BY date_vente)) * 100.0 / 
      LAG(ca_jour, 1) OVER (ORDER BY date_vente), 2
    )
  END as evolution_pct
FROM ventes_quotidiennes
ORDER BY date_vente;`;

  const advancedWindowExample = `-- Fonctions de fenêtrage avancées
WITH analyse_clients AS (
  SELECT 
    id_client,
    nom_client,
    date_commande,
    montant,
    -- Numérotation des commandes par client
    ROW_NUMBER() OVER (PARTITION BY id_client ORDER BY date_commande) as numero_commande,
    -- Première et dernière commande du client
    FIRST_VALUE(date_commande) OVER (
      PARTITION BY id_client 
      ORDER BY date_commande 
      ROWS UNBOUNDED PRECEDING
    ) as premiere_commande,
    LAST_VALUE(date_commande) OVER (
      PARTITION BY id_client 
      ORDER BY date_commande 
      ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) as derniere_commande,
    -- Montant de la commande précédente et suivante
    LAG(montant, 1) OVER (PARTITION BY id_client ORDER BY date_commande) as montant_precedent,
    LEAD(montant, 1) OVER (PARTITION BY id_client ORDER BY date_commande) as montant_suivant,
    -- Percentile du montant parmi toutes les commandes du client
    PERCENT_RANK() OVER (PARTITION BY id_client ORDER BY montant) as percentile_montant
  FROM commandes
  WHERE date_commande >= '2024-01-01'
)
SELECT 
  nom_client,
  date_commande,
  montant,
  numero_commande,
  CASE 
    WHEN numero_commande = 1 THEN 'Première commande'
    WHEN montant_suivant IS NULL THEN 'Dernière commande'
    ELSE 'Commande intermédiaire'
  END as type_commande,
  -- Jours depuis la première commande
  date_commande - premiere_commande as jours_depuis_debut,
  -- Évolution par rapport à la commande précédente
  CASE 
    WHEN montant_precedent IS NULL THEN 'N/A'
    WHEN montant > montant_precedent THEN 'Hausse'
    WHEN montant < montant_precedent THEN 'Baisse'
    ELSE 'Stable'
  END as tendance
FROM analyse_clients
ORDER BY id_client, date_commande;`;

  const frameExample = `-- Différents types de fenêtres (FRAME)
SELECT 
  date_vente,
  ca_jour,
  -- Fenêtre basée sur les ROWS (lignes physiques)
  SUM(ca_jour) OVER (
    ORDER BY date_vente 
    ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING
  ) as somme_5_lignes,
  
  -- Fenêtre basée sur RANGE (valeurs logiques)
  AVG(ca_jour) OVER (
    ORDER BY date_vente 
    RANGE BETWEEN INTERVAL '3 days' PRECEDING AND INTERVAL '3 days' FOLLOWING
  ) as moyenne_7_jours,
  
  -- Fenêtre depuis le début jusqu'à maintenant
  MAX(ca_jour) OVER (
    ORDER BY date_vente 
    ROWS UNBOUNDED PRECEDING
  ) as max_depuis_debut,
  
  -- Fenêtre de maintenant jusqu'à la fin
  MIN(ca_jour) OVER (
    ORDER BY date_vente 
    ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING
  ) as min_jusqu_fin
FROM ventes_quotidiennes
ORDER BY date_vente;`;

  return (
    <div className="space-y-8">
      <div className="bg-purple-50 border-l-4 border-purple-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Target className="w-5 h-5 text-purple-600 mr-2" />
          <h3 className="text-lg font-semibold text-purple-800">
            Fonctions de Fenêtrage (Window Functions)
          </h3>
        </div>
        <p className="text-purple-700">
          Les fonctions de fenêtrage permettent d'effectuer des calculs sur un ensemble de lignes 
          liées à la ligne courante, sans avoir besoin de GROUP BY. Elles sont essentielles pour 
          les analyses avancées et les calculs de rang, totaux cumulés, moyennes mobiles, etc.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <BarChart3 className="w-5 h-5 text-blue-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">PARTITION BY - Partitionnement</h3>
          </div>
          <p className="text-gray-600 mb-4">
            PARTITION BY divise les données en groupes pour appliquer la fonction de fenêtrage 
            séparément à chaque groupe.
          </p>
          <CodeBlock code={partitionExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <TrendingUp className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Totaux Cumulés et Moyennes Mobiles</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Calculs essentiels pour l'analyse de tendances : totaux cumulés, moyennes mobiles, 
            et comparaisons temporelles.
          </p>
          <CodeBlock code={runningTotalExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Target className="w-5 h-5 text-indigo-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Fonctions Avancées</h3>
          </div>
          <p className="text-gray-600 mb-4">
            LAG, LEAD, FIRST_VALUE, LAST_VALUE et PERCENT_RANK pour des analyses sophistiquées.
          </p>
          <CodeBlock code={advancedWindowExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Target className="w-5 h-5 text-orange-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Types de Fenêtres (FRAME)</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Contrôlez précisément quelles lignes inclure dans vos calculs avec ROWS et RANGE.
          </p>
          <CodeBlock code={frameExample} />
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-yellow-800">Points Clés</h3>
        </div>
        <ul className="text-yellow-700 space-y-1">
          <li>• <strong>PARTITION BY</strong> : Divise les données en groupes</li>
          <li>• <strong>ORDER BY</strong> : Définit l'ordre pour les calculs</li>
          <li>• <strong>ROWS</strong> : Fenêtre basée sur le nombre de lignes physiques</li>
          <li>• <strong>RANGE</strong> : Fenêtre basée sur les valeurs logiques</li>
          <li>• <strong>LAG/LEAD</strong> : Accès aux lignes précédentes/suivantes</li>
          <li>• Les fonctions de fenêtrage s'exécutent après WHERE mais avant ORDER BY final</li>
        </ul>
      </div>
    </div>
  );
};

export default WindowFunctions;