import React from 'react';
import { Info, Code, Lightbulb } from 'lucide-react';
import CodeBlock from './CodeBlock';

const CTEExamples = () => {
  const basicCTEExample = `-- CTE de base : Calculer les ventes par région
WITH ventes_par_region AS (
  SELECT 
    region,
    SUM(montant) as total_ventes,
    COUNT(*) as nombre_commandes
  FROM commandes 
  WHERE date_commande >= '2024-01-01'
  GROUP BY region
)
SELECT 
  region,
  total_ventes,
  nombre_commandes,
  ROUND(total_ventes / nombre_commandes, 2) as panier_moyen
FROM ventes_par_region
WHERE total_ventes > 10000
ORDER BY total_ventes DESC;`;

  const recursiveCTEExample = `-- CTE récursive : Hiérarchie d'employés
WITH RECURSIVE hierarchie_employes AS (
  -- Cas de base : les managers (sans supérieur)
  SELECT 
    id_employe,
    nom,
    id_manager,
    poste,
    0 as niveau
  FROM employes 
  WHERE id_manager IS NULL
  
  UNION ALL
  
  -- Cas récursif : les employés sous les managers
  SELECT 
    e.id_employe,
    e.nom,
    e.id_manager,
    e.poste,
    h.niveau + 1
  FROM employes e
  INNER JOIN hierarchie_employes h ON e.id_manager = h.id_employe
)
SELECT 
  REPEAT('  ', niveau) || nom as nom_indente,
  poste,
  niveau
FROM hierarchie_employes
ORDER BY niveau, nom;`;

  const multipleCTEExample = `-- Multiples CTE : Analyse des ventes et clients
WITH 
-- CTE 1 : Statistiques des ventes mensuelles
ventes_mensuelles AS (
  SELECT 
    DATE_TRUNC('month', date_commande) as mois,
    SUM(montant) as ca_mensuel,
    COUNT(DISTINCT id_client) as clients_actifs
  FROM commandes
  WHERE date_commande >= '2024-01-01'
  GROUP BY DATE_TRUNC('month', date_commande)
),

-- CTE 2 : Clients VIP (plus de 5000€ de CA)
clients_vip AS (
  SELECT 
    id_client,
    SUM(montant) as ca_total
  FROM commandes
  WHERE date_commande >= '2024-01-01'
  GROUP BY id_client
  HAVING SUM(montant) > 5000
),

-- CTE 3 : Évolution mensuelle
evolution_mensuelle AS (
  SELECT 
    mois,
    ca_mensuel,
    clients_actifs,
    LAG(ca_mensuel) OVER (ORDER BY mois) as ca_mois_precedent
  FROM ventes_mensuelles
)

-- Requête finale combinant toutes les CTE
SELECT 
  e.mois,
  e.ca_mensuel,
  e.clients_actifs,
  (SELECT COUNT(*) FROM clients_vip) as nombre_clients_vip,
  CASE 
    WHEN e.ca_mois_precedent IS NULL THEN 0
    ELSE ROUND(((e.ca_mensuel - e.ca_mois_precedent) / e.ca_mois_precedent * 100), 2)
  END as croissance_pct
FROM evolution_mensuelle e
ORDER BY e.mois;`;

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Info className="w-5 h-5 text-blue-600 mr-2" />
          <h3 className="text-lg font-semibold text-blue-800">
            Qu'est-ce qu'une CTE (Common Table Expression) ?
          </h3>
        </div>
        <p className="text-blue-700">
          Une CTE est une requête nommée temporaire qui existe uniquement pendant l'exécution 
          de la requête principale. Elle améliore la lisibilité et permet de réutiliser des 
          sous-requêtes complexes.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Code className="w-5 h-5 text-green-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">CTE de Base</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Exemple simple d'une CTE pour calculer des statistiques de ventes par région.
          </p>
          <CodeBlock code={basicCTEExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Code className="w-5 h-5 text-purple-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">CTE Récursive</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Les CTE récursives sont parfaites pour naviguer dans des hiérarchies (organigrammes, catégories, etc.).
          </p>
          <CodeBlock code={recursiveCTEExample} />
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex items-center mb-4">
            <Code className="w-5 h-5 text-indigo-600 mr-2" />
            <h3 className="text-xl font-semibold text-gray-800">Multiples CTE</h3>
          </div>
          <p className="text-gray-600 mb-4">
            Vous pouvez définir plusieurs CTE dans une même requête pour décomposer des analyses complexes.
          </p>
          <CodeBlock code={multipleCTEExample} />
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Lightbulb className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-yellow-800">Bonnes Pratiques</h3>
        </div>
        <ul className="text-yellow-700 space-y-1">
          <li>• Utilisez des noms descriptifs pour vos CTE</li>
          <li>• Commentez les CTE complexes pour expliquer leur logique</li>
          <li>• Préférez les CTE aux sous-requêtes pour améliorer la lisibilité</li>
          <li>• Les CTE récursives nécessitent une condition d'arrêt pour éviter les boucles infinies</li>
        </ul>
      </div>
    </div>
  );
};

export default CTEExamples;