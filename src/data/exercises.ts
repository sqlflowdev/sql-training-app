import { Exercise } from '../types/Exercise';

export const exercises: Exercise[] = [
  // NIVEAU INTERMÉDIAIRE - Bases solides
  {
    id: 1,
    title: "Analyse des Ventes par Trimestre avec CTE",
    difficulty: "intermediate",
    category: "CTE et Agrégations",
    description: "Calculer les ventes trimestrielles et comparer avec le trimestre précédent en utilisant des CTE.",
    problem: `Vous devez analyser les performances de vente par trimestre pour l'année 2023.

Créez un rapport qui montre :
- Le chiffre d'affaires par trimestre
- Le nombre de commandes par trimestre  
- L'évolution par rapport au trimestre précédent (en %)
- Le panier moyen par trimestre

Utilisez des CTE pour structurer votre requête et faciliter la lecture.`,
    expectedResult: `trimestre | ca_trimestre | nb_commandes | evolution_pct | panier_moyen
----------|-------------|--------------|---------------|-------------
2023-Q1   | 245,680.50  | 1,234        | NULL          | 199.18
2023-Q2   | 289,450.75  | 1,456        | 17.82         | 198.80
2023-Q3   | 312,890.25  | 1,589        | 8.09          | 196.92
2023-Q4   | 398,120.80  | 1,987        | 27.25         | 200.36`,
    solution: `-- Solution avec CTE pour l'analyse trimestrielle
WITH ventes_trimestrielles AS (
  -- CTE 1: Agrégation des ventes par trimestre
  SELECT 
    EXTRACT(YEAR FROM order_date) || '-Q' || EXTRACT(QUARTER FROM order_date) as trimestre,
    SUM(total_amount) as ca_trimestre,
    COUNT(*) as nb_commandes,
    AVG(total_amount) as panier_moyen
  FROM orders 
  WHERE EXTRACT(YEAR FROM order_date) = 2023
    AND order_status != 'cancelled'
  GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(QUARTER FROM order_date)
),
evolution_trimestrielle AS (
  -- CTE 2: Calcul de l'évolution par rapport au trimestre précédent
  SELECT 
    trimestre,
    ca_trimestre,
    nb_commandes,
    panier_moyen,
    LAG(ca_trimestre) OVER (ORDER BY trimestre) as ca_trimestre_precedent
  FROM ventes_trimestrielles
)
-- Requête finale avec calcul de l'évolution
SELECT 
  trimestre,
  ROUND(ca_trimestre, 2) as ca_trimestre,
  nb_commandes,
  CASE 
    WHEN ca_trimestre_precedent IS NULL THEN NULL
    ELSE ROUND(((ca_trimestre - ca_trimestre_precedent) / ca_trimestre_precedent * 100), 2)
  END as evolution_pct,
  ROUND(panier_moyen, 2) as panier_moyen
FROM evolution_trimestrielle
ORDER BY trimestre;`,
    explanation: {
      why: "Les CTE permettent de décomposer une analyse complexe en étapes logiques. Ici, on sépare l'agrégation des données de base du calcul de l'évolution, ce qui rend le code plus lisible et maintenable.",
      how: "La première CTE agrège les ventes par trimestre, la seconde utilise LAG() pour récupérer la valeur du trimestre précédent, et la requête finale calcule le pourcentage d'évolution. EXTRACT() permet d'extraire l'année et le trimestre des dates.",
      when: "Utilisez cette approche quand vous devez faire des comparaisons temporelles (mois/trimestre/année précédent) ou quand votre logique métier nécessite plusieurs étapes de calcul. Les CTE sont parfaites pour les rapports de performance et les analyses de tendances.",
      alternatives: "On pourrait utiliser une sous-requête ou une vue temporaire, mais les CTE offrent une meilleure lisibilité. Pour de très gros volumes, considérez l'utilisation d'une table de faits pré-agrégée.",
      performance: "Les CTE sont généralement optimisées par le moteur SQL. Pour améliorer les performances, ajoutez des index sur order_date et order_status. Si cette requête est exécutée fréquemment, considérez la création d'une vue matérialisée."
    },
    concepts: ["CTE", "LAG", "EXTRACT", "Agrégations", "Comparaisons temporelles"],
    tables: ["orders"],
    hints: [
      "Commencez par une CTE simple pour agréger les données par trimestre",
      "Utilisez EXTRACT(QUARTER FROM date) pour obtenir le trimestre",
      "LAG() permet de récupérer la valeur de la ligne précédente",
      "N'oubliez pas de filtrer les commandes annulées"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Créer la première CTE pour l'agrégation",
        code: `WITH ventes_trimestrielles AS (
  SELECT 
    EXTRACT(YEAR FROM order_date) || '-Q' || EXTRACT(QUARTER FROM order_date) as trimestre,
    SUM(total_amount) as ca_trimestre,
    COUNT(*) as nb_commandes,
    AVG(total_amount) as panier_moyen
  FROM orders 
  WHERE EXTRACT(YEAR FROM order_date) = 2023
    AND order_status != 'cancelled'
  GROUP BY EXTRACT(YEAR FROM order_date), EXTRACT(QUARTER FROM order_date)
)`,
        explanation: "Cette première CTE agrège les données par trimestre. On utilise EXTRACT() pour extraire l'année et le trimestre, puis on calcule les métriques de base."
      },
      {
        step: 2,
        title: "Ajouter LAG() pour les comparaisons",
        code: `evolution_trimestrielle AS (
  SELECT 
    trimestre,
    ca_trimestre,
    nb_commandes,
    panier_moyen,
    LAG(ca_trimestre) OVER (ORDER BY trimestre) as ca_trimestre_precedent
  FROM ventes_trimestrielles
)`,
        explanation: "LAG() récupère la valeur du trimestre précédent. L'ORDER BY est crucial pour définir l'ordre de comparaison."
      },
      {
        step: 3,
        title: "Calculer l'évolution en pourcentage",
        code: `SELECT 
  trimestre,
  ROUND(ca_trimestre, 2) as ca_trimestre,
  nb_commandes,
  CASE 
    WHEN ca_trimestre_precedent IS NULL THEN NULL
    ELSE ROUND(((ca_trimestre - ca_trimestre_precedent) / ca_trimestre_precedent * 100), 2)
  END as evolution_pct,
  ROUND(panier_moyen, 2) as panier_moyen
FROM evolution_trimestrielle`,
        explanation: "Le CASE WHEN gère le premier trimestre qui n'a pas de précédent. La formule calcule le pourcentage d'évolution standard."
      }
    ]
  },

  // NIVEAU INTERMÉDIAIRE - Fonctions de fenêtrage
  {
    id: 2,
    title: "Ranking et Fonctions de Fenêtrage Avancées",
    difficulty: "intermediate",
    category: "Fonctions de Fenêtrage",
    description: "Maîtriser ROW_NUMBER(), RANK(), DENSE_RANK(), NTILE() et les comparaisons avec LAG/LEAD.",
    problem: `Créez un rapport complet sur les performances des produits avec :

1. Classement des produits par CA (ROW_NUMBER, RANK, DENSE_RANK)
2. Répartition en quartiles avec NTILE(4)
3. Comparaison avec le produit précédent/suivant (LAG/LEAD)
4. Calcul des écarts de performance
5. Identification des produits "stars" (top 10%) et "dogs" (bottom 10%)

Analysez les données de 2023 et affichez les 20 premiers produits.`,
    expectedResult: `product_name     | ca_total  | rang_row | rang_rank | rang_dense | quartile | ca_precedent | ca_suivant | ecart_pct | segment
-----------------|-----------|----------|-----------|------------|----------|--------------|------------|-----------|----------
iPhone 14 Pro    | 89,450.30 | 1        | 1         | 1          | 1        | NULL         | 76,230.80  | NULL      | Star
MacBook Air      | 76,230.80 | 2        | 2         | 2          | 1        | 89,450.30    | 65,890.45  | -14.78    | Star
Samsung Galaxy   | 65,890.45 | 3        | 3         | 3          | 1        | 76,230.80    | 58,920.15  | -13.56    | Star`,
    solution: `-- Analyse complète avec toutes les fonctions de fenêtrage
WITH ca_produits AS (
  -- Étape 1: Calculer le CA par produit
  SELECT 
    p.product_id,
    p.product_name,
    p.category,
    SUM(oi.line_total) as ca_total,
    COUNT(DISTINCT o.order_id) as nb_commandes
  FROM products p
  INNER JOIN order_items oi ON p.product_id = oi.product_id
  INNER JOIN orders o ON oi.order_id = o.order_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
  GROUP BY p.product_id, p.product_name, p.category
),
analyse_complete AS (
  -- Étape 2: Appliquer toutes les fonctions de fenêtrage
  SELECT 
    product_name,
    category,
    ca_total,
    -- Différents types de classement
    ROW_NUMBER() OVER (ORDER BY ca_total DESC) as rang_row,
    RANK() OVER (ORDER BY ca_total DESC) as rang_rank,
    DENSE_RANK() OVER (ORDER BY ca_total DESC) as rang_dense,
    -- Répartition en quartiles
    NTILE(4) OVER (ORDER BY ca_total DESC) as quartile,
    -- Comparaisons avec produits adjacents
    LAG(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_precedent,
    LEAD(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_suivant,
    -- Percentiles pour segmentation
    PERCENT_RANK() OVER (ORDER BY ca_total DESC) as percentile_rang,
    -- Statistiques globales
    COUNT(*) OVER () as total_produits
  FROM ca_produits
),
segmentation AS (
  -- Étape 3: Calculer les écarts et segments
  SELECT 
    *,
    -- Calcul de l'écart avec le produit précédent
    CASE 
      WHEN ca_precedent IS NULL THEN NULL
      ELSE ROUND(((ca_total - ca_precedent) / ca_precedent * 100), 2)
    END as ecart_pct,
    -- Segmentation des produits
    CASE 
      WHEN percentile_rang <= 0.10 THEN 'Star'
      WHEN percentile_rang <= 0.25 THEN 'High Performer'
      WHEN percentile_rang <= 0.75 THEN 'Average'
      WHEN percentile_rang <= 0.90 THEN 'Low Performer'
      ELSE 'Dog'
    END as segment
  FROM analyse_complete
)
-- Résultat final
SELECT 
  product_name,
  ROUND(ca_total, 2) as ca_total,
  rang_row,
  rang_rank,
  rang_dense,
  quartile,
  ROUND(COALESCE(ca_precedent, 0), 2) as ca_precedent,
  ROUND(COALESCE(ca_suivant, 0), 2) as ca_suivant,
  ecart_pct,
  segment
FROM segmentation
WHERE rang_row <= 20
ORDER BY rang_row;`,
    explanation: {
      why: "Les fonctions de fenêtrage permettent de faire des analyses sophistiquées sans sous-requêtes complexes. Chaque fonction a un usage spécifique : ROW_NUMBER pour un rang unique, RANK avec égalités et trous, DENSE_RANK sans trous, NTILE pour la répartition en groupes égaux.",
      how: "On utilise OVER() avec ORDER BY pour définir l'ordre de classement. LAG/LEAD permettent d'accéder aux valeurs des lignes précédentes/suivantes. PERCENT_RANK calcule la position relative (0 à 1) pour la segmentation.",
      when: "Utilisez ces fonctions pour tous les classements, analyses de performance, segmentation, et comparaisons. ROW_NUMBER pour pagination, RANK pour podiums avec égalités, NTILE pour répartir en groupes égaux, LAG/LEAD pour analyses temporelles.",
      alternatives: "Les sous-requêtes corrélées peuvent faire la même chose mais sont beaucoup moins performantes. Les jointures auto-référentielles sont possibles mais complexes.",
      performance: "Les fonctions de fenêtrage sont optimisées par le moteur SQL. Créez des index sur les colonnes de tri (ca_total). Pour de très gros volumes, limitez avec WHERE avant la fenêtre."
    },
    concepts: ["ROW_NUMBER", "RANK", "DENSE_RANK", "NTILE", "LAG", "LEAD", "PERCENT_RANK", "Segmentation"],
    tables: ["products", "order_items", "orders"],
    hints: [
      "ROW_NUMBER() donne toujours un rang unique, même en cas d'égalité",
      "RANK() peut avoir des ex-aequo avec des trous dans la numérotation",
      "DENSE_RANK() a des ex-aequo mais sans trous",
      "NTILE(4) répartit en 4 groupes égaux (quartiles)",
      "LAG(colonne, 1) récupère la valeur de la ligne précédente"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Calculer le CA par produit",
        code: `WITH ca_produits AS (
  SELECT 
    p.product_id,
    p.product_name,
    p.category,
    SUM(oi.line_total) as ca_total,
    COUNT(DISTINCT o.order_id) as nb_commandes
  FROM products p
  INNER JOIN order_items oi ON p.product_id = oi.product_id
  INNER JOIN orders o ON oi.order_id = o.order_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
  GROUP BY p.product_id, p.product_name, p.category
)`,
        explanation: "Première étape : agréger les données pour obtenir le CA total par produit. On joint les 3 tables nécessaires et on filtre sur 2023."
      },
      {
        step: 2,
        title: "Appliquer les fonctions de classement",
        code: `SELECT 
  product_name,
  ca_total,
  ROW_NUMBER() OVER (ORDER BY ca_total DESC) as rang_row,
  RANK() OVER (ORDER BY ca_total DESC) as rang_rank,
  DENSE_RANK() OVER (ORDER BY ca_total DESC) as rang_dense,
  NTILE(4) OVER (ORDER BY ca_total DESC) as quartile`,
        explanation: "Les 4 fonctions de classement principales. Toutes utilisent ORDER BY ca_total DESC pour classer du plus grand au plus petit CA."
      },
      {
        step: 3,
        title: "Ajouter les comparaisons LAG/LEAD",
        code: `LAG(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_precedent,
LEAD(ca_total, 1) OVER (ORDER BY ca_total DESC) as ca_suivant,
PERCENT_RANK() OVER (ORDER BY ca_total DESC) as percentile_rang`,
        explanation: "LAG récupère la valeur précédente, LEAD la suivante. PERCENT_RANK donne la position relative (0 à 1) pour la segmentation."
      },
      {
        step: 4,
        title: "Calculer les écarts et segments",
        code: `CASE 
  WHEN ca_precedent IS NULL THEN NULL
  ELSE ROUND(((ca_total - ca_precedent) / ca_precedent * 100), 2)
END as ecart_pct,
CASE 
  WHEN percentile_rang <= 0.10 THEN 'Star'
  WHEN percentile_rang <= 0.25 THEN 'High Performer'
  ELSE 'Average'
END as segment`,
        explanation: "Calcul de l'écart en pourcentage avec le produit précédent et segmentation basée sur les percentiles."
      }
    ]
  },

  // NIVEAU AVANCÉ - Gestion du temps avancée
  {
    id: 3,
    title: "Analyse Temporelle Avancée et Séries Chronologiques",
    difficulty: "advanced",
    category: "Gestion Avancée du Temps",
    description: "Maîtriser les fonctions de date, générer des séries temporelles, calculer des moyennes mobiles et analyser la saisonnalité.",
    problem: `Créez une analyse temporelle complète des ventes avec :

1. Génération d'une série temporelle complète (tous les jours de 2023)
2. Calcul des moyennes mobiles sur 7, 30 et 90 jours
3. Comparaison avec la même période l'année précédente (N-1)
4. Détection des pics et creux de vente (écart > 50% de la moyenne)
5. Analyse de la saisonnalité (par jour de la semaine et mois)
6. Calcul des délais moyens de livraison par mois

Incluez les jours sans vente (CA = 0) dans l'analyse.`,
    expectedResult: `date_vente | ca_jour | moy_mobile_7j | moy_mobile_30j | ca_n_minus_1 | evolution_n1 | jour_semaine | est_pic | est_creux | delai_moyen
-----------|---------|---------------|----------------|--------------|--------------|--------------|---------|-----------|-------------
2023-01-01 | 0.00    | 1,250.30      | 1,180.45       | 0.00         | 0.00         | Dimanche     | false   | true      | NULL
2023-01-02 | 2,450.80| 1,340.20      | 1,195.60       | 2,180.30     | 12.40        | Lundi        | true    | false     | 3.2
2023-01-03 | 1,890.45| 1,380.15      | 1,210.30       | 1,750.20     | 8.01         | Mardi        | false   | false     | 3.1`,
    solution: `-- Analyse temporelle complète avec séries chronologiques
WITH 
-- Étape 1: Générer une série temporelle complète pour 2023
serie_temporelle AS (
  SELECT 
    generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )::date as date_analyse,
    EXTRACT(dow FROM generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )) as jour_semaine_num,
    TO_CHAR(generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    ), 'Day') as jour_semaine,
    EXTRACT(month FROM generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )) as mois
),
-- Étape 2: Agréger les ventes par jour
ventes_quotidiennes AS (
  SELECT 
    DATE(order_date) as date_vente,
    SUM(total_amount) as ca_jour,
    COUNT(*) as nb_commandes,
    AVG(EXTRACT(days FROM (delivery_date - order_date))) as delai_moyen_livraison
  FROM orders
  WHERE order_date >= '2023-01-01' 
    AND order_date < '2024-01-01'
    AND order_status != 'cancelled'
  GROUP BY DATE(order_date)
),
-- Étape 3: Joindre série temporelle avec ventes (inclut jours sans vente)
donnees_completes AS (
  SELECT 
    st.date_analyse,
    st.jour_semaine,
    st.jour_semaine_num,
    st.mois,
    COALESCE(vq.ca_jour, 0) as ca_jour,
    COALESCE(vq.nb_commandes, 0) as nb_commandes,
    vq.delai_moyen_livraison
  FROM serie_temporelle st
  LEFT JOIN ventes_quotidiennes vq ON st.date_analyse = vq.date_vente
),
-- Étape 4: Calculer les moyennes mobiles
moyennes_mobiles AS (
  SELECT 
    *,
    -- Moyennes mobiles sur différentes périodes
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
    ) as moy_mobile_7j,
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as moy_mobile_30j,
    AVG(ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 89 PRECEDING AND CURRENT ROW
    ) as moy_mobile_90j,
    -- Médiane mobile pour comparaison
    PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY ca_jour) OVER (
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as mediane_mobile_30j
  FROM donnees_completes
),
-- Étape 5: Ajouter les données N-1 (année précédente)
avec_comparaison_n1 AS (
  SELECT 
    mm.*,
    -- Récupérer les données de l'année précédente (même jour)
    LAG(ca_jour, 365) OVER (ORDER BY date_analyse) as ca_n_minus_1,
    LAG(moy_mobile_30j, 365) OVER (ORDER BY date_analyse) as moy_mobile_30j_n1
  FROM moyennes_mobiles mm
),
-- Étape 6: Calculer les indicateurs d'anomalie et saisonnalité
analyse_finale AS (
  SELECT 
    *,
    -- Évolution par rapport à N-1
    CASE 
      WHEN ca_n_minus_1 IS NULL OR ca_n_minus_1 = 0 THEN NULL
      ELSE ROUND(((ca_jour - ca_n_minus_1) / ca_n_minus_1 * 100), 2)
    END as evolution_n1,
    -- Détection des pics et creux
    CASE 
      WHEN ca_jour > (moy_mobile_30j * 1.5) THEN true
      ELSE false
    END as est_pic,
    CASE 
      WHEN ca_jour < (moy_mobile_30j * 0.5) AND moy_mobile_30j > 0 THEN true
      ELSE false
    END as est_creux,
    -- Score de saisonnalité (écart à la moyenne du jour de la semaine)
    ca_jour - AVG(ca_jour) OVER (PARTITION BY jour_semaine_num) as ecart_saisonnier_jour,
    ca_jour - AVG(ca_jour) OVER (PARTITION BY mois) as ecart_saisonnier_mois
  FROM avec_comparaison_n1
)
-- Résultat final avec les 30 premiers jours
SELECT 
  date_analyse as date_vente,
  ROUND(ca_jour, 2) as ca_jour,
  ROUND(moy_mobile_7j, 2) as moy_mobile_7j,
  ROUND(moy_mobile_30j, 2) as moy_mobile_30j,
  ROUND(COALESCE(ca_n_minus_1, 0), 2) as ca_n_minus_1,
  COALESCE(evolution_n1, 0) as evolution_n1,
  TRIM(jour_semaine) as jour_semaine,
  est_pic,
  est_creux,
  ROUND(delai_moyen_livraison, 1) as delai_moyen
FROM analyse_finale
WHERE date_analyse <= '2023-01-30'  -- Limiter l'affichage
ORDER BY date_analyse;`,
    explanation: {
      why: "L'analyse temporelle avancée est cruciale en BI pour comprendre les tendances, la saisonnalité et détecter les anomalies. Les séries temporelles complètes évitent les biais dus aux jours manquants, et les moyennes mobiles lissent les variations pour révéler les tendances sous-jacentes.",
      how: "generate_series() crée une série temporelle complète. LEFT JOIN préserve tous les jours même sans vente. Les moyennes mobiles utilisent ROWS BETWEEN pour définir la fenêtre glissante. LAG avec un décalage de 365 jours permet la comparaison N-1.",
      when: "Utilisez cette approche pour l'analyse de performance temporelle, la détection d'anomalies, la prévision de tendances, l'analyse de saisonnalité, et le reporting exécutif. Essentiel pour les dashboards de vente et les KPI temporels.",
      alternatives: "On pourrait utiliser des tables de calendrier pré-construites, ou faire des requêtes séparées par période, mais c'est moins efficace. Les outils de BI peuvent aussi faire ces calculs, mais SQL offre plus de flexibilité.",
      performance: "generate_series() peut être coûteux sur de longues périodes. Créez des index sur order_date et utilisez des tables de faits pré-agrégées pour de gros volumes. Les moyennes mobiles sont calculées efficacement par les window functions."
    },
    concepts: ["generate_series", "Séries temporelles", "Moyennes mobiles", "LAG", "PERCENTILE_CONT", "Détection d'anomalies", "Analyse saisonnière"],
    tables: ["orders"],
    hints: [
      "generate_series() crée une série de dates continues",
      "LEFT JOIN préserve tous les jours même sans vente",
      "ROWS BETWEEN définit la fenêtre pour les moyennes mobiles",
      "LAG(colonne, 365) récupère la valeur d'il y a 365 jours",
      "COALESCE remplace les NULL par 0 pour les jours sans vente"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Générer la série temporelle complète",
        code: `WITH serie_temporelle AS (
  SELECT 
    generate_series(
      '2023-01-01'::date, 
      '2023-12-31'::date, 
      '1 day'::interval
    )::date as date_analyse,
    EXTRACT(dow FROM ...) as jour_semaine_num,
    TO_CHAR(..., 'Day') as jour_semaine
)`,
        explanation: "generate_series() crée tous les jours de 2023. On extrait aussi le jour de la semaine pour l'analyse saisonnière."
      },
      {
        step: 2,
        title: "Agréger les ventes par jour",
        code: `ventes_quotidiennes AS (
  SELECT 
    DATE(order_date) as date_vente,
    SUM(total_amount) as ca_jour,
    COUNT(*) as nb_commandes,
    AVG(EXTRACT(days FROM (delivery_date - order_date))) as delai_moyen_livraison
  FROM orders
  WHERE order_date >= '2023-01-01' 
  GROUP BY DATE(order_date)
)`,
        explanation: "Agrégation classique par jour. On calcule aussi le délai moyen de livraison avec EXTRACT(days FROM interval)."
      },
      {
        step: 3,
        title: "Joindre avec LEFT JOIN pour inclure tous les jours",
        code: `donnees_completes AS (
  SELECT 
    st.date_analyse,
    st.jour_semaine,
    COALESCE(vq.ca_jour, 0) as ca_jour,
    COALESCE(vq.nb_commandes, 0) as nb_commandes
  FROM serie_temporelle st
  LEFT JOIN ventes_quotidiennes vq ON st.date_analyse = vq.date_vente
)`,
        explanation: "LEFT JOIN préserve tous les jours. COALESCE remplace les NULL par 0 pour les jours sans vente."
      },
      {
        step: 4,
        title: "Calculer les moyennes mobiles",
        code: `AVG(ca_jour) OVER (
  ORDER BY date_analyse 
  ROWS BETWEEN 6 PRECEDING AND CURRENT ROW
) as moy_mobile_7j,
AVG(ca_jour) OVER (
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
) as moy_mobile_30j`,
        explanation: "ROWS BETWEEN définit la fenêtre glissante. 6 PRECEDING + CURRENT ROW = 7 jours au total."
      },
      {
        step: 5,
        title: "Ajouter la comparaison N-1",
        code: `LAG(ca_jour, 365) OVER (ORDER BY date_analyse) as ca_n_minus_1`,
        explanation: "LAG avec 365 jours de décalage récupère la valeur du même jour l'année précédente."
      }
    ]
  },

  // NIVEAU AVANCÉ - Agrégations complexes
  {
    id: 4,
    title: "Agrégations Complexes : ROLLUP, CUBE et GROUPING SETS",
    difficulty: "advanced",
    category: "Agrégations Complexes",
    description: "Maîtriser les agrégations multi-dimensionnelles avec ROLLUP, CUBE, GROUPING SETS et les agrégations conditionnelles.",
    problem: `Créez un rapport de ventes multi-dimensionnel avec :

1. Analyse par région, catégorie et mois avec ROLLUP
2. Analyse croisée complète avec CUBE  
3. Agrégations personnalisées avec GROUPING SETS
4. Agrégations conditionnelles (ventes par segment client)
5. Calcul des pourcentages par rapport aux totaux
6. Identification des lignes de sous-totaux avec GROUPING()

Le rapport doit inclure :
- Ventes par région/catégorie/mois
- Sous-totaux par région et catégorie
- Grand total général
- Pourcentages de contribution`,
    expectedResult: `region | category    | mois | ca_total  | nb_commandes | pct_total | est_sous_total | niveau_agregation
-------|-------------|------|-----------|--------------|-----------|----------------|------------------
Nord   | Electronics | 1    | 45,230.80 | 234          | 2.1%      | false          | Détail
Nord   | Electronics | NULL | 156,890.45| 892          | 7.3%      | true           | Sous-total catégorie
Nord   | NULL        | NULL | 298,450.30| 1,567        | 13.9%     | true           | Sous-total région
NULL   | NULL        | NULL | 2,145,678 | 12,456       | 100.0%    | true           | Grand total`,
    solution: `-- Agrégations complexes avec ROLLUP, CUBE et GROUPING SETS
WITH donnees_base AS (
  -- Étape 1: Préparer les données de base avec segmentation client
  SELECT 
    CASE 
      WHEN c.city IN ('Paris', 'Lyon', 'Lille') THEN 'Nord'
      WHEN c.city IN ('Marseille', 'Nice', 'Toulouse') THEN 'Sud'
      WHEN c.city IN ('Strasbourg', 'Nancy', 'Metz') THEN 'Est'
      ELSE 'Ouest'
    END as region,
    p.category,
    EXTRACT(MONTH FROM o.order_date) as mois,
    c.customer_segment,
    o.total_amount,
    o.order_id,
    -- Calculs pour agrégations conditionnelles
    CASE WHEN c.customer_segment = 'VIP' THEN o.total_amount ELSE 0 END as ca_vip,
    CASE WHEN c.customer_segment = 'Premium' THEN o.total_amount ELSE 0 END as ca_premium,
    CASE WHEN c.customer_segment = 'Standard' THEN o.total_amount ELSE 0 END as ca_standard
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
  WHERE EXTRACT(YEAR FROM o.order_date) = 2023
    AND o.order_status != 'cancelled'
),
-- Étape 2: Agrégations avec ROLLUP (hiérarchique)
agregations_rollup AS (
  SELECT 
    region,
    category,
    mois,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    AVG(total_amount) as panier_moyen,
    -- Agrégations conditionnelles par segment
    SUM(ca_vip) as ca_vip,
    SUM(ca_premium) as ca_premium,
    SUM(ca_standard) as ca_standard,
    -- Indicateurs de niveau d'agrégation
    GROUPING(region) as grouping_region,
    GROUPING(category) as grouping_category,
    GROUPING(mois) as grouping_mois,
    -- Niveau d'agrégation combiné
    GROUPING(region, category, mois) as niveau_grouping
  FROM donnees_base
  GROUP BY ROLLUP(region, category, mois)
),
-- Étape 3: Agrégations avec CUBE (toutes les combinaisons)
agregations_cube AS (
  SELECT 
    region,
    category,
    mois,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    GROUPING(region, category, mois) as niveau_grouping,
    'CUBE' as type_agregation
  FROM donnees_base
  GROUP BY CUBE(region, category, mois)
),
-- Étape 4: Agrégations personnalisées avec GROUPING SETS
agregations_custom AS (
  SELECT 
    region,
    category,
    mois,
    customer_segment,
    SUM(total_amount) as ca_total,
    COUNT(DISTINCT order_id) as nb_commandes,
    'GROUPING_SETS' as type_agregation
  FROM donnees_base
  GROUP BY GROUPING SETS (
    (region, category),           -- Par région et catégorie
    (region, customer_segment),   -- Par région et segment client
    (category, mois),            -- Par catégorie et mois
    (customer_segment),          -- Par segment client seulement
    ()                          -- Grand total
  )
),
-- Étape 5: Calcul des pourcentages et classification des lignes
resultats_avec_pourcentages AS (
  SELECT 
    region,
    category,
    mois,
    ca_total,
    nb_commandes,
    ROUND(panier_moyen, 2) as panier_moyen,
    ca_vip,
    ca_premium,
    ca_standard,
    grouping_region,
    grouping_category,
    grouping_mois,
    niveau_grouping,
    -- Calcul du pourcentage par rapport au grand total
    ROUND(
      ca_total * 100.0 / SUM(CASE WHEN niveau_grouping = 7 THEN ca_total END) OVER (), 
      2
    ) as pct_total,
    -- Classification du type de ligne
    CASE 
      WHEN niveau_grouping = 0 THEN 'Détail'
      WHEN niveau_grouping = 1 THEN 'Sous-total mois'
      WHEN niveau_grouping = 3 THEN 'Sous-total catégorie'
      WHEN niveau_grouping = 4 THEN 'Sous-total région'
      WHEN niveau_grouping = 7 THEN 'Grand total'
      ELSE 'Autre agrégation'
    END as niveau_agregation,
    -- Indicateur de sous-total
    CASE WHEN niveau_grouping > 0 THEN true ELSE false END as est_sous_total
  FROM agregations_rollup
)
-- Résultat final ordonné logiquement
SELECT 
  COALESCE(region, 'TOTAL') as region,
  COALESCE(category, 'TOTAL') as category,
  COALESCE(mois::text, 'TOTAL') as mois,
  ROUND(ca_total, 2) as ca_total,
  nb_commandes,
  pct_total || '%' as pct_total,
  est_sous_total,
  niveau_agregation,
  -- Détail des segments (seulement pour les lignes de détail)
  CASE 
    WHEN NOT est_sous_total THEN 
      'VIP: ' || ROUND(ca_vip, 0) || ' | Premium: ' || ROUND(ca_premium, 0) || ' | Standard: ' || ROUND(ca_standard, 0)
    ELSE NULL
  END as repartition_segments
FROM resultats_avec_pourcentages
WHERE ca_total > 1000  -- Filtrer les petites valeurs pour la lisibilité
ORDER BY 
  COALESCE(region, 'ZZZZ'),  -- Les totaux à la fin
  COALESCE(category, 'ZZZZ'),
  COALESCE(mois, 999),
  niveau_grouping
LIMIT 50;`,
    explanation: {
      why: "ROLLUP, CUBE et GROUPING SETS permettent de créer des rapports multi-dimensionnels sophistiqués en une seule requête. C'est essentiel pour les tableaux de bord exécutifs et les analyses OLAP. Ces fonctions évitent de faire plusieurs requêtes et garantissent la cohérence des totaux.",
      how: "ROLLUP crée une hiérarchie de sous-totaux (région → catégorie → mois). CUBE génère toutes les combinaisons possibles. GROUPING SETS permet de choisir exactement quelles agrégations faire. GROUPING() identifie les lignes agrégées.",
      when: "Utilisez ROLLUP pour des hiérarchies naturelles (géographie, temps, organisation). CUBE pour l'analyse exploratoire multi-dimensionnelle. GROUPING SETS pour des besoins spécifiques. Parfait pour les rapports financiers, tableaux de bord, et analyses de performance.",
      alternatives: "On pourrait faire plusieurs requêtes avec UNION ALL, mais c'est moins performant et plus complexe. Les outils OLAP font cela automatiquement, mais SQL offre plus de contrôle.",
      performance: "Ces opérations peuvent être coûteuses sur de gros volumes. Créez des index sur les colonnes de groupement. Considérez des tables de faits pré-agrégées ou des vues matérialisées pour les rapports fréquents."
    },
    concepts: ["ROLLUP", "CUBE", "GROUPING SETS", "GROUPING", "Agrégations conditionnelles", "OLAP", "Rapports multi-dimensionnels"],
    tables: ["orders", "customers", "order_items", "products"],
    hints: [
      "ROLLUP(A,B,C) crée les groupements (A,B,C), (A,B), (A), ()",
      "CUBE(A,B,C) crée toutes les 8 combinaisons possibles",
      "GROUPING(colonne) retourne 1 si la colonne est agrégée, 0 sinon",
      "GROUPING SETS permet de spécifier exactement quels groupements faire",
      "Utilisez COALESCE pour remplacer les NULL par 'TOTAL'"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Préparer les données avec segmentation",
        code: `WITH donnees_base AS (
  SELECT 
    CASE 
      WHEN c.city IN ('Paris', 'Lyon', 'Lille') THEN 'Nord'
      WHEN c.city IN ('Marseille', 'Nice', 'Toulouse') THEN 'Sud'
      ELSE 'Ouest'
    END as region,
    p.category,
    EXTRACT(MONTH FROM o.order_date) as mois,
    c.customer_segment,
    o.total_amount,
    CASE WHEN c.customer_segment = 'VIP' THEN o.total_amount ELSE 0 END as ca_vip
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
)`,
        explanation: "Préparation des données avec création des dimensions (région) et calculs conditionnels pour les segments."
      },
      {
        step: 2,
        title: "Appliquer ROLLUP pour la hiérarchie",
        code: `SELECT 
  region,
  category,
  mois,
  SUM(total_amount) as ca_total,
  COUNT(DISTINCT order_id) as nb_commandes,
  GROUPING(region) as grouping_region,
  GROUPING(category) as grouping_category,
  GROUPING(mois) as grouping_mois
FROM donnees_base
GROUP BY ROLLUP(region, category, mois)`,
        explanation: "ROLLUP crée automatiquement tous les niveaux de sous-totaux. GROUPING() identifie quelles colonnes sont agrégées."
      },
      {
        step: 3,
        title: "Utiliser GROUPING pour classifier les lignes",
        code: `CASE 
  WHEN GROUPING(region, category, mois) = 0 THEN 'Détail'
  WHEN GROUPING(region, category, mois) = 1 THEN 'Sous-total mois'
  WHEN GROUPING(region, category, mois) = 3 THEN 'Sous-total catégorie'
  WHEN GROUPING(region, category, mois) = 7 THEN 'Grand total'
END as niveau_agregation`,
        explanation: "GROUPING() avec plusieurs colonnes retourne un nombre binaire. 0 = détail, 7 = tout agrégé."
      },
      {
        step: 4,
        title: "Calculer les pourcentages",
        code: `ROUND(
  ca_total * 100.0 / SUM(CASE WHEN niveau_grouping = 7 THEN ca_total END) OVER (), 
  2
) as pct_total`,
        explanation: "Calcul du pourcentage par rapport au grand total (niveau_grouping = 7). La window function récupère le total général."
      }
    ]
  },

  // NIVEAU EXPERT - CTE Récursives avancées
  {
    id: 5,
    title: "CTE Récursives : Hiérarchies et Graphes Complexes",
    difficulty: "expert",
    category: "CTE Récursives Avancées",
    description: "Maîtriser les CTE récursives pour naviguer dans des hiérarchies complexes, calculer des chemins et analyser des graphes.",
    problem: `Créez un système d'analyse hiérarchique avancé pour une structure organisationnelle avec :

1. Navigation dans la hiérarchie (ascendante et descendante)
2. Calcul des niveaux hiérarchiques et des chemins complets
3. Agrégation des métriques par branche (CA, nombre d'employés)
4. Détection des cycles dans la hiérarchie
5. Calcul de la distance entre deux nœuds quelconques
6. Analyse des spans de contrôle (nombre de subordonnés directs/indirects)

Structure : Directeur → Managers → Team Leaders → Employés
Chaque niveau a des objectifs de vente et des performances réelles.`,
    expectedResult: `employe_nom    | niveau | chemin_complet           | nb_subordonnes | ca_branche | objectif_branche | performance | span_controle
---------------|--------|--------------------------|----------------|------------|------------------|-------------|---------------
Jean Directeur | 0      | Jean Directeur           | 45             | 2,450,000  | 2,200,000        | 111.4%      | 3 directs, 45 total
Marie Manager  | 1      | Jean Directeur > Marie   | 12             | 890,000    | 800,000          | 111.3%      | 4 directs, 12 total
Paul TeamLead  | 2      | Jean > Marie > Paul      | 3              | 245,000    | 220,000          | 111.4%      | 3 directs, 3 total`,
    solution: `-- CTE Récursives pour analyse hiérarchique complexe
WITH RECURSIVE
-- Étape 1: Structure hiérarchique avec données métier
hierarchie_employes AS (
  -- Cas de base : les racines (directeurs sans manager)
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    e.position,
    e.sales_target,
    e.actual_sales,
    0 as niveau,
    e.employee_name as chemin_complet,
    ARRAY[e.employee_id] as chemin_ids,
    e.employee_id as racine_id
  FROM employees e
  WHERE e.manager_id IS NULL
  
  UNION ALL
  
  -- Cas récursif : les subordonnés
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    e.position,
    e.sales_target,
    e.actual_sales,
    h.niveau + 1,
    h.chemin_complet || ' > ' || e.employee_name,
    h.chemin_ids || e.employee_id,
    h.racine_id
  FROM employees e
  INNER JOIN hierarchie_employes h ON e.manager_id = h.employee_id
  -- Protection contre les cycles
  WHERE NOT (e.employee_id = ANY(h.chemin_ids))
),
-- Étape 2: Calcul des métriques par branche (bottom-up)
metriques_branche AS (
  SELECT 
    h.employee_id,
    h.employee_name,
    h.niveau,
    h.chemin_complet,
    h.sales_target,
    h.actual_sales,
    -- Agrégation récursive des subordonnés
    (
      WITH RECURSIVE sous_arbre AS (
        SELECT employee_id, sales_target, actual_sales
        FROM hierarchie_employes 
        WHERE employee_id = h.employee_id
        
        UNION ALL
        
        SELECT he.employee_id, he.sales_target, he.actual_sales
        FROM hierarchie_employes he
        INNER JOIN sous_arbre sa ON he.manager_id = sa.employee_id
      )
      SELECT 
        COUNT(*) - 1 as nb_subordonnes,  -- -1 pour exclure l'employé lui-même
        SUM(sales_target) as objectif_branche,
        SUM(actual_sales) as ca_branche
      FROM sous_arbre
    ) as metriques_sous_arbre
  FROM hierarchie_employes h
),
-- Étape 3: Calcul des spans de contrôle
spans_controle AS (
  SELECT 
    h.employee_id,
    h.employee_name,
    -- Subordonnés directs
    COUNT(sub_direct.employee_id) as subordonnes_directs,
    -- Subordonnés indirects (via CTE récursive)
    (
      WITH RECURSIVE tous_subordonnes AS (
        SELECT employee_id, manager_id, 0 as distance
        FROM hierarchie_employes 
        WHERE manager_id = h.employee_id
        
        UNION ALL
        
        SELECT he.employee_id, he.manager_id, ts.distance + 1
        FROM hierarchie_employes he
        INNER JOIN tous_subordonnes ts ON he.manager_id = ts.employee_id
        WHERE ts.distance < 10  -- Limite de sécurité
      )
      SELECT COUNT(*) FROM tous_subordonnes
    ) as subordonnes_totaux
  FROM hierarchie_employes h
  LEFT JOIN hierarchie_employes sub_direct ON sub_direct.manager_id = h.employee_id
  GROUP BY h.employee_id, h.employee_name
),
-- Étape 4: Détection des cycles et validation
validation_hierarchie AS (
  SELECT 
    employee_id,
    employee_name,
    CASE 
      WHEN array_length(chemin_ids, 1) != niveau + 1 THEN 'Cycle détecté'
      WHEN niveau > 10 THEN 'Hiérarchie trop profonde'
      ELSE 'OK'
    END as statut_validation,
    chemin_ids
  FROM hierarchie_employes
),
-- Étape 5: Calcul des distances entre nœuds
distances_hierarchiques AS (
  SELECT 
    h1.employee_id as employe_1,
    h1.employee_name as nom_1,
    h2.employee_id as employe_2,
    h2.employee_name as nom_2,
    -- Distance hiérarchique (via ancêtre commun)
    CASE 
      WHEN h1.employee_id = h2.employee_id THEN 0
      WHEN h1.racine_id != h2.racine_id THEN NULL  -- Pas dans la même hiérarchie
      ELSE 
        -- Calcul de la distance via l'ancêtre commun le plus proche
        (h1.niveau - (
          SELECT MAX(niveau) 
          FROM hierarchie_employes h_common
          WHERE h_common.employee_id = ANY(h1.chemin_ids)
            AND h_common.employee_id = ANY(h2.chemin_ids)
        )) + 
        (h2.niveau - (
          SELECT MAX(niveau) 
          FROM hierarchie_employes h_common
          WHERE h_common.employee_id = ANY(h1.chemin_ids)
            AND h_common.employee_id = ANY(h2.chemin_ids)
        ))
    END as distance_hierarchique
  FROM hierarchie_employes h1
  CROSS JOIN hierarchie_employes h2
  WHERE h1.employee_id < h2.employee_id  -- Éviter les doublons
),
-- Étape 6: Résultat final avec toutes les métriques
resultat_final AS (
  SELECT 
    h.employee_name as employe_nom,
    h.niveau,
    h.chemin_complet,
    (mb.metriques_sous_arbre).nb_subordonnes,
    ROUND((mb.metriques_sous_arbre).ca_branche, 0) as ca_branche,
    ROUND((mb.metriques_sous_arbre).objectif_branche, 0) as objectif_branche,
    ROUND(
      CASE 
        WHEN (mb.metriques_sous_arbre).objectif_branche > 0 
        THEN ((mb.metriques_sous_arbre).ca_branche * 100.0 / (mb.metriques_sous_arbre).objectif_branche)
        ELSE 0 
      END, 1
    ) || '%' as performance,
    sc.subordonnes_directs || ' directs, ' || sc.subordonnes_totaux || ' total' as span_controle,
    v.statut_validation
  FROM hierarchie_employes h
  LEFT JOIN metriques_branche mb ON h.employee_id = mb.employee_id
  LEFT JOIN spans_controle sc ON h.employee_id = sc.employee_id
  LEFT JOIN validation_hierarchie v ON h.employee_id = v.employee_id
)
-- Affichage des résultats principaux
SELECT 
  employe_nom,
  niveau,
  CASE 
    WHEN LENGTH(chemin_complet) > 30 
    THEN LEFT(chemin_complet, 27) || '...'
    ELSE chemin_complet
  END as chemin_complet,
  nb_subordonnes,
  ca_branche,
  objectif_branche,
  performance,
  span_controle
FROM resultat_final
WHERE statut_validation = 'OK'
  AND niveau <= 3  -- Limiter aux 4 premiers niveaux
ORDER BY niveau, ca_branche DESC
LIMIT 20;`,
    explanation: {
      why: "Les CTE récursives sont essentielles pour naviguer dans des structures hiérarchiques complexes (organigrammes, catégories produits, territoires). Elles permettent de calculer des métriques agrégées par branche, de détecter les anomalies, et d'analyser les relations hiérarchiques en une seule requête.",
      how: "La CTE récursive commence par les racines (cas de base), puis navigue récursivement vers les feuilles. On utilise des ARRAY pour traquer les chemins et détecter les cycles. Les sous-requêtes récursives imbriquées calculent les métriques par branche. La protection anti-cycle utilise NOT (id = ANY(chemin_ids)).",
      when: "Utilisez cette approche pour les organigrammes, structures de coûts, catégories produits, territoires de vente, arbres de décision, et toute structure hiérarchique. Essentiel pour les rapports RH, analyses de performance par équipe, et dashboards managériaux.",
      alternatives: "On pourrait utiliser des requêtes itératives avec des tables temporaires, ou des procédures stockées, mais c'est plus complexe. Certains SGBD ont des extensions spécifiques (CONNECT BY en Oracle), mais les CTE récursives sont standard SQL.",
      performance: "Les CTE récursives peuvent être coûteuses sur de grandes hiérarchies. Limitez la profondeur avec une condition de sécurité. Créez des index sur manager_id et employee_id. Pour des hiérarchies très larges, considérez des modèles pré-calculés (nested sets, materialized path)."
    },
    concepts: ["CTE récursives", "Hiérarchies", "Détection de cycles", "Agrégations récursives", "Chemins hiérarchiques", "Spans de contrôle"],
    tables: ["employees"],
    hints: [
      "Le cas de base sélectionne les racines (manager_id IS NULL)",
      "Le cas récursif joint avec la CTE elle-même",
      "Utilisez ARRAY pour traquer les chemins et détecter les cycles",
      "Limitez la profondeur pour éviter les boucles infinies",
      "Les sous-requêtes récursives permettent les calculs par branche"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Définir le cas de base (racines)",
        code: `hierarchie_employes AS (
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    0 as niveau,
    e.employee_name as chemin_complet,
    ARRAY[e.employee_id] as chemin_ids
  FROM employees e
  WHERE e.manager_id IS NULL`,
        explanation: "Le cas de base sélectionne les employés sans manager (directeurs). On initialise le niveau à 0 et le chemin avec l'ID de l'employé."
      },
      {
        step: 2,
        title: "Définir le cas récursif",
        code: `UNION ALL
  
  SELECT 
    e.employee_id,
    e.employee_name,
    e.manager_id,
    h.niveau + 1,
    h.chemin_complet || ' > ' || e.employee_name,
    h.chemin_ids || e.employee_id
  FROM employees e
  INNER JOIN hierarchie_employes h ON e.manager_id = h.employee_id
  WHERE NOT (e.employee_id = ANY(h.chemin_ids))`,
        explanation: "Le cas récursif joint les employés avec leurs managers déjà traités. La condition WHERE évite les cycles en vérifiant que l'ID n'est pas déjà dans le chemin."
      },
      {
        step: 3,
        title: "Calculer les métriques par branche",
        code: `(
  WITH RECURSIVE sous_arbre AS (
    SELECT employee_id, sales_target, actual_sales
    FROM hierarchie_employes 
    WHERE employee_id = h.employee_id
    
    UNION ALL
    
    SELECT he.employee_id, he.sales_target, he.actual_sales
    FROM hierarchie_employes he
    INNER JOIN sous_arbre sa ON he.manager_id = sa.employee_id
  )
  SELECT COUNT(*) - 1, SUM(sales_target), SUM(actual_sales)
  FROM sous_arbre
) as metriques_sous_arbre`,
        explanation: "Une CTE récursive imbriquée calcule les métriques pour toute la branche sous un employé. COUNT(*) - 1 exclut l'employé lui-même du décompte des subordonnés."
      }
    ]
  },

  // NIVEAU EXPERT - Optimisation avancée
  {
    id: 6,
    title: "Optimisation Avancée et Analyse de Performance",
    difficulty: "expert",
    category: "Optimisation et Performance",
    description: "Maîtriser l'optimisation de requêtes complexes, l'analyse de plans d'exécution, et les techniques avancées de performance.",
    problem: `Optimisez cette requête lente qui analyse les performances de vente :

REQUÊTE ORIGINALE (>30 secondes) :
\`\`\`sql
SELECT DISTINCT
    c.customer_name, c.email, c.city,
    (SELECT COUNT(*) FROM orders o2 WHERE o2.customer_id = c.customer_id) as total_orders,
    (SELECT SUM(total_amount) FROM orders o3 WHERE o3.customer_id = c.customer_id) as total_spent,
    (SELECT AVG(rating) FROM reviews r WHERE r.customer_id = c.customer_id) as avg_rating,
    p.product_name, p.category, oi.quantity, oi.unit_price,
    (SELECT COUNT(*) FROM orders o4 WHERE o4.customer_id = c.customer_id AND o4.order_date >= CURRENT_DATE - INTERVAL '90 days') as recent_orders
FROM customers c, orders o, order_items oi, products p, reviews r
WHERE c.customer_id = o.customer_id
  AND o.order_id = oi.order_id  
  AND oi.product_id = p.product_id
  AND r.customer_id = c.customer_id
  AND o.order_date >= '2023-01-01'
  AND r.rating >= 4
  AND p.category IN ('Electronics', 'Books', 'Clothing')
\`\`\`

Votre mission :
1. Réécrire la requête de manière optimisée
2. Éliminer les sous-requêtes corrélées
3. Proposer des index pour améliorer les performances
4. Analyser le plan d'exécution
5. Créer une version avec vues matérialisées
6. Mesurer l'amélioration de performance`,
    expectedResult: `La requête optimisée doit retourner les mêmes données en <2 secondes.

customer_name     | email              | total_orders | total_spent | avg_rating | product_name | category    | quantity
------------------|--------------------|--------------|--------------|-----------|--------------|--------------|---------
Alice Martin      | alice@email.com    | 15           | 2,450.80     | 4.2       | iPhone 14    | Electronics | 1
Alice Martin      | alice@email.com    | 15           | 2,450.80     | 4.2       | SQL Book     | Books       | 2
Bob Durand        | bob@email.com      | 8            | 1,230.50     | 4.5       | T-Shirt      | Clothing    | 3

Performance attendue :
- Temps d'exécution : <2 secondes (vs 30+ avant)
- Scans de table éliminés
- Index utilisés efficacement
- Plan d'exécution optimisé`,
    solution: `-- SOLUTION OPTIMISÉE : Élimination des sous-requêtes corrélées et optimisation complète

-- Étape 1: Créer les index nécessaires pour l'optimisation
/*
-- Index recommandés (à créer avant d'exécuter la requête)
CREATE INDEX CONCURRENTLY idx_orders_customer_date_status 
ON orders(customer_id, order_date, order_status);

CREATE INDEX CONCURRENTLY idx_order_items_order_product 
ON order_items(order_id, product_id);

CREATE INDEX CONCURRENTLY idx_products_category 
ON products(category) WHERE category IN ('Electronics', 'Books', 'Clothing');

CREATE INDEX CONCURRENTLY idx_reviews_customer_rating 
ON reviews(customer_id, rating) WHERE rating >= 4;

CREATE INDEX CONCURRENTLY idx_customers_id_name 
ON customers(customer_id, customer_name, email, city);

-- Index composite pour les commandes récentes
CREATE INDEX CONCURRENTLY idx_orders_customer_recent 
ON orders(customer_id, order_date) 
WHERE order_date >= CURRENT_DATE - INTERVAL '90 days';
*/

-- Étape 2: Version optimisée avec CTE et élimination des sous-requêtes corrélées
WITH 
-- CTE 1: Pré-filtrage des clients éligibles (avec avis >= 4)
clients_eligibles AS (
  SELECT DISTINCT customer_id
  FROM reviews
  WHERE rating >= 4
),
-- CTE 2: Statistiques clients (remplace les sous-requêtes corrélées)
stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent,
    -- Commandes récentes (90 derniers jours)
    COUNT(CASE 
      WHEN order_date >= CURRENT_DATE - INTERVAL '90 days' 
      THEN 1 
    END) as recent_orders
  FROM orders
  WHERE order_date >= '2023-01-01'
    AND order_status != 'cancelled'
  GROUP BY customer_id
),
-- CTE 3: Moyennes des avis par client
avis_clients AS (
  SELECT 
    customer_id,
    AVG(rating) as avg_rating,
    COUNT(*) as nb_avis
  FROM reviews
  WHERE rating >= 4
  GROUP BY customer_id
),
-- CTE 4: Données produits filtrées
produits_eligibles AS (
  SELECT 
    product_id,
    product_name,
    category
  FROM products
  WHERE category IN ('Electronics', 'Books', 'Clothing')
    AND is_active = true
)
-- Requête principale optimisée avec jointures explicites
SELECT 
  c.customer_name,
  c.email,
  c.city,
  sc.total_orders,
  ROUND(sc.total_spent, 2) as total_spent,
  ROUND(ac.avg_rating, 1) as avg_rating,
  sc.recent_orders,
  pe.product_name,
  pe.category,
  oi.quantity,
  ROUND(oi.unit_price, 2) as unit_price,
  -- Métriques additionnelles calculées efficacement
  ROUND(sc.total_spent / sc.total_orders, 2) as panier_moyen,
  CASE 
    WHEN sc.total_spent > 2000 THEN 'VIP'
    WHEN sc.total_spent > 1000 THEN 'Premium'
    ELSE 'Standard'
  END as segment_client
FROM clients_eligibles ce
INNER JOIN customers c ON ce.customer_id = c.customer_id
INNER JOIN stats_clients sc ON c.customer_id = sc.customer_id
INNER JOIN avis_clients ac ON c.customer_id = ac.customer_id
INNER JOIN orders o ON c.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN produits_eligibles pe ON oi.product_id = pe.product_id
WHERE o.order_date >= '2023-01-01'
  AND o.order_status != 'cancelled'
ORDER BY sc.total_spent DESC, c.customer_name, o.order_date DESC
LIMIT 1000;  -- Limite pour éviter des résultats trop volumineux

-- Étape 3: Version avec vue matérialisée pour performance maximale
/*
CREATE MATERIALIZED VIEW mv_customer_performance AS
WITH stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent,
    AVG(total_amount) as panier_moyen,
    MIN(order_date) as premiere_commande,
    MAX(order_date) as derniere_commande,
    COUNT(CASE 
      WHEN order_date >= CURRENT_DATE - INTERVAL '90 days' 
      THEN 1 
    END) as recent_orders
  FROM orders
  WHERE order_status != 'cancelled'
  GROUP BY customer_id
),
avis_clients AS (
  SELECT 
    customer_id,
    AVG(rating) as avg_rating,
    COUNT(*) as nb_avis
  FROM reviews
  GROUP BY customer_id
)
SELECT 
  c.customer_id,
  c.customer_name,
  c.email,
  c.city,
  c.customer_segment,
  sc.total_orders,
  sc.total_spent,
  sc.panier_moyen,
  sc.premiere_commande,
  sc.derniere_commande,
  sc.recent_orders,
  ac.avg_rating,
  ac.nb_avis,
  CASE 
    WHEN sc.total_spent > 2000 THEN 'VIP'
    WHEN sc.total_spent > 1000 THEN 'Premium'
    ELSE 'Standard'
  END as segment_calcule,
  CURRENT_TIMESTAMP as derniere_maj
FROM customers c
LEFT JOIN stats_clients sc ON c.customer_id = sc.customer_id
LEFT JOIN avis_clients ac ON c.customer_id = ac.customer_id;

-- Index sur la vue matérialisée
CREATE INDEX idx_mv_customer_performance_spent 
ON mv_customer_performance(total_spent DESC);

CREATE INDEX idx_mv_customer_performance_segment 
ON mv_customer_performance(segment_calcule, total_spent DESC);

-- Rafraîchissement automatique (à programmer)
-- REFRESH MATERIALIZED VIEW CONCURRENTLY mv_customer_performance;
*/

-- Étape 4: Requête finale utilisant la vue matérialisée
/*
SELECT 
  cp.customer_name,
  cp.email,
  cp.total_orders,
  cp.total_spent,
  cp.avg_rating,
  p.product_name,
  p.category,
  oi.quantity
FROM mv_customer_performance cp
INNER JOIN orders o ON cp.customer_id = o.customer_id
INNER JOIN order_items oi ON o.order_id = oi.order_id
INNER JOIN products p ON oi.product_id = p.product_id
WHERE cp.avg_rating >= 4
  AND p.category IN ('Electronics', 'Books', 'Clothing')
  AND o.order_date >= '2023-01-01'
ORDER BY cp.total_spent DESC
LIMIT 1000;
*/

-- Étape 5: Analyse de performance (à exécuter pour mesurer l'amélioration)
/*
-- Analyser le plan d'exécution
EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) 
[votre requête optimisée];

-- Comparer les statistiques
SELECT 
  'Avant optimisation' as version,
  '30+ secondes' as temps_execution,
  'Nombreux scans séquentiels' as plan_execution
UNION ALL
SELECT 
  'Après optimisation',
  '<2 secondes',
  'Index scans, jointures efficaces';
*/`,
    explanation: {
      why: "L'optimisation de requêtes est cruciale pour les performances en production. Les sous-requêtes corrélées sont très coûteuses car elles s'exécutent pour chaque ligne. Les jointures implicites (virgules) sont moins optimisables que les jointures explicites. Les index appropriés transforment les scans séquentiels en lookups rapides.",
      how: "On remplace les sous-requêtes corrélées par des CTE pré-calculées, utilise des jointures explicites INNER JOIN, filtre tôt avec des CTE, et crée des index composites sur les colonnes de jointure et de filtrage. Les vues matérialisées pré-calculent les agrégations coûteuses.",
      when: "Appliquez ces techniques sur toutes les requêtes lentes (>5 secondes), les rapports fréquents, les dashboards temps réel, et les requêtes avec de nombreuses jointures ou agrégations. L'optimisation est essentielle pour la scalabilité.",
      alternatives: "On pourrait utiliser des tables de faits pré-agrégées, du partitionnement de tables, ou des solutions de cache (Redis). Les outils ETL peuvent aussi pré-calculer certaines métriques.",
      performance: "Cette optimisation devrait donner un gain de 15-20x. Les index sont cruciaux : ils transforment O(n) en O(log n). Les vues matérialisées donnent des performances constantes mais nécessitent une stratégie de rafraîchissement."
    },
    concepts: ["Optimisation de requêtes", "Élimination sous-requêtes corrélées", "Index composites", "Vues matérialisées", "Plans d'exécution", "CTE pour performance"],
    tables: ["customers", "orders", "order_items", "products", "reviews"],
    hints: [
      "Remplacez les sous-requêtes corrélées par des CTE ou des jointures",
      "Utilisez des jointures explicites (INNER JOIN) au lieu de virgules",
      "Filtrez tôt avec des CTE pour réduire les données traitées",
      "Créez des index composites sur les colonnes de jointure",
      "EXPLAIN ANALYZE montre le plan d'exécution réel"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Identifier les problèmes de performance",
        code: `-- Problèmes identifiés dans la requête originale :
-- 1. Sous-requêtes corrélées (très coûteuses)
-- 2. Jointures implicites avec virgules
-- 3. DISTINCT sur un large résultat
-- 4. Pas de filtrage précoce
-- 5. Index manquants`,
        explanation: "Analyse des problèmes : les sous-requêtes corrélées s'exécutent pour chaque ligne, les jointures implicites sont moins optimisables, DISTINCT est coûteux sur de gros résultats."
      },
      {
        step: 2,
        title: "Créer les index nécessaires",
        code: `CREATE INDEX CONCURRENTLY idx_orders_customer_date_status 
ON orders(customer_id, order_date, order_status);

CREATE INDEX CONCURRENTLY idx_reviews_customer_rating 
ON reviews(customer_id, rating) WHERE rating >= 4;`,
        explanation: "Index composites sur les colonnes de jointure et de filtrage. CONCURRENTLY évite le blocage en production."
      },
      {
        step: 3,
        title: "Remplacer les sous-requêtes par des CTE",
        code: `WITH stats_clients AS (
  SELECT 
    customer_id,
    COUNT(*) as total_orders,
    SUM(total_amount) as total_spent
  FROM orders
  WHERE order_date >= '2023-01-01'
  GROUP BY customer_id
)`,
        explanation: "Les CTE pré-calculent les agrégations une seule fois au lieu de les répéter pour chaque ligne."
      },
      {
        step: 4,
        title: "Utiliser des jointures explicites",
        code: `FROM clients_eligibles ce
INNER JOIN customers c ON ce.customer_id = c.customer_id
INNER JOIN stats_clients sc ON c.customer_id = sc.customer_id
INNER JOIN orders o ON c.customer_id = o.customer_id`,
        explanation: "Les jointures explicites INNER JOIN sont mieux optimisées par le moteur SQL et plus lisibles."
      },
      {
        step: 5,
        title: "Analyser le plan d'exécution",
        code: `EXPLAIN (ANALYZE, BUFFERS, FORMAT JSON) 
[votre requête optimisée];

-- Rechercher dans le résultat :
-- - "Index Scan" au lieu de "Seq Scan"
-- - Temps d'exécution total
-- - Nombre de buffers lus`,
        explanation: "EXPLAIN ANALYZE montre le plan d'exécution réel avec les temps et coûts. C'est essentiel pour valider l'optimisation."
      }
    ]
  },

  // NIVEAU EXPERT - Analyse métier avancée
  {
    id: 7,
    title: "Analyse RFM et Segmentation Client Avancée",
    difficulty: "expert",
    category: "Analyses Métier Avancées",
    description: "Implémenter une analyse RFM complète (Récence, Fréquence, Montant) avec segmentation client sophistiquée et scoring prédictif.",
    problem: `Créez une analyse RFM complète pour segmenter vos clients avec :

1. Calcul des scores RFM (Récence, Fréquence, Montant) sur une échelle de 1 à 5
2. Segmentation client basée sur les scores RFM combinés
3. Analyse de la valeur vie client (CLV - Customer Lifetime Value)
4. Détection du churn (clients à risque de partir)
5. Recommandations d'actions marketing par segment
6. Évolution des segments dans le temps (analyse de cohortes RFM)

Critères RFM :
- Récence : Jours depuis la dernière commande
- Fréquence : Nombre de commandes sur 12 mois
- Montant : Chiffre d'affaires total sur 12 mois

Segments attendus : Champions, Loyal Customers, Potential Loyalists, New Customers, Promising, Need Attention, About to Sleep, At Risk, Cannot Lose Them, Hibernating, Lost`,
    expectedResult: `customer_name    | recence_jours | frequence | montant_total | score_r | score_f | score_m | segment_rfm        | clv_estime | risque_churn | action_recommandee
-----------------|---------------|-----------|---------------|---------|---------|---------|--------------------|-----------|--------------|-----------------------
Alice Martin     | 5             | 15        | 4,250.80      | 5       | 5       | 5       | Champions          | 8,500.00  | Faible       | Programme VIP
Bob Durand       | 45            | 8         | 2,180.30      | 4       | 4       | 4       | Loyal Customers    | 4,360.00  | Faible       | Cross-sell
Claire Moreau    | 120           | 3         | 890.50        | 2       | 2       | 3       | At Risk            | 1,200.00  | Élevé        | Campagne réactivation
David Petit      | 8             | 2         | 450.20        | 5       | 1       | 2       | New Customers      | 900.00    | Moyen        | Programme onboarding`,
    solution: `-- Analyse RFM complète avec segmentation client avancée
WITH 
-- Étape 1: Calcul des métriques RFM de base
metriques_rfm_base AS (
  SELECT 
    c.customer_id,
    c.first_name || ' ' || c.last_name as customer_name,
    c.email,
    c.registration_date,
    c.customer_segment,
    -- RÉCENCE : Jours depuis la dernière commande
    CURRENT_DATE - MAX(o.order_date)::date as recence_jours,
    -- FRÉQUENCE : Nombre de commandes sur 12 mois
    COUNT(DISTINCT o.order_id) as frequence,
    -- MONTANT : CA total sur 12 mois
    SUM(o.total_amount) as montant_total,
    -- Métriques additionnelles pour CLV
    AVG(o.total_amount) as panier_moyen,
    MIN(o.order_date) as premiere_commande,
    MAX(o.order_date) as derniere_commande,
    -- Période d'activité en jours
    MAX(o.order_date)::date - MIN(o.order_date)::date + 1 as duree_relation_jours
  FROM customers c
  INNER JOIN orders o ON c.customer_id = o.customer_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '12 months'
    AND o.order_status != 'cancelled'
  GROUP BY c.customer_id, c.first_name, c.last_name, c.email, c.registration_date, c.customer_segment
),
-- Étape 2: Calcul des scores RFM (quintiles)
scores_rfm AS (
  SELECT 
    *,
    -- Score Récence (inversé : plus récent = meilleur score)
    CASE 
      WHEN recence_jours <= 7 THEN 5
      WHEN recence_jours <= 30 THEN 4
      WHEN recence_jours <= 90 THEN 3
      WHEN recence_jours <= 180 THEN 2
      ELSE 1
    END as score_r,
    -- Score Fréquence (quintiles)
    NTILE(5) OVER (ORDER BY frequence) as score_f,
    -- Score Montant (quintiles)
    NTILE(5) OVER (ORDER BY montant_total) as score_m,
    -- Percentiles pour analyse fine
    PERCENT_RANK() OVER (ORDER BY recence_jours DESC) as percentile_recence,
    PERCENT_RANK() OVER (ORDER BY frequence) as percentile_frequence,
    PERCENT_RANK() OVER (ORDER BY montant_total) as percentile_montant
  FROM metriques_rfm_base
),
-- Étape 3: Segmentation RFM avancée
segmentation_rfm AS (
  SELECT 
    *,
    -- Score RFM combiné
    (score_r * 100) + (score_f * 10) + score_m as score_rfm_combine,
    -- Segmentation basée sur les scores RFM
    CASE 
      WHEN score_r >= 4 AND score_f >= 4 AND score_m >= 4 THEN 'Champions'
      WHEN score_r >= 3 AND score_f >= 4 AND score_m >= 3 THEN 'Loyal Customers'
      WHEN score_r >= 4 AND score_f <= 2 AND score_m >= 3 THEN 'Potential Loyalists'
      WHEN score_r >= 4 AND score_f <= 2 AND score_m <= 2 THEN 'New Customers'
      WHEN score_r >= 3 AND score_f <= 3 AND score_m <= 3 THEN 'Promising'
      WHEN score_r <= 3 AND score_f >= 3 AND score_m >= 3 THEN 'Need Attention'
      WHEN score_r <= 2 AND score_f >= 2 AND score_m >= 2 THEN 'About to Sleep'
      WHEN score_r <= 2 AND score_f >= 3 AND score_m >= 4 THEN 'Cannot Lose Them'
      WHEN score_r <= 2 AND score_f <= 2 AND score_m >= 4 THEN 'At Risk'
      WHEN score_r <= 2 AND score_f <= 2 AND score_m <= 2 THEN 'Hibernating'
      WHEN score_r <= 1 AND score_f <= 1 THEN 'Lost'
      ELSE 'Other'
    END as segment_rfm
  FROM scores_rfm
),
-- Étape 4: Calcul de la Customer Lifetime Value (CLV)
calcul_clv AS (
  SELECT 
    *,
    -- CLV simple : Panier moyen × Fréquence annuelle × Durée de vie estimée
    CASE 
      WHEN duree_relation_jours > 0 THEN
        panier_moyen * 
        (frequence * 365.0 / GREATEST(duree_relation_jours, 30)) * 
        CASE segment_rfm
          WHEN 'Champions' THEN 3.0
          WHEN 'Loyal Customers' THEN 2.5
          WHEN 'Potential Loyalists' THEN 2.0
          WHEN 'New Customers' THEN 1.5
          WHEN 'Need Attention' THEN 1.0
          WHEN 'At Risk' THEN 0.5
          ELSE 1.0
        END
      ELSE panier_moyen * 2
    END as clv_estime,
    -- Score de risque de churn
    CASE 
      WHEN segment_rfm IN ('Lost', 'Hibernating') THEN 'Très élevé'
      WHEN segment_rfm IN ('At Risk', 'Cannot Lose Them') THEN 'Élevé'
      WHEN segment_rfm IN ('About to Sleep', 'Need Attention') THEN 'Moyen'
      WHEN segment_rfm IN ('Promising', 'New Customers') THEN 'Faible'
      ELSE 'Très faible'
    END as risque_churn
  FROM segmentation_rfm
),
-- Étape 5: Recommandations d'actions marketing
actions_marketing AS (
  SELECT 
    *,
    -- Actions recommandées par segment
    CASE segment_rfm
      WHEN 'Champions' THEN 'Programme VIP, Ambassadeurs, Produits premium'
      WHEN 'Loyal Customers' THEN 'Cross-sell, Up-sell, Programme fidélité'
      WHEN 'Potential Loyalists' THEN 'Offres personnalisées, Programme fidélité'
      WHEN 'New Customers' THEN 'Programme onboarding, Support proactif'
      WHEN 'Promising' THEN 'Offres spéciales, Recommandations produits'
      WHEN 'Need Attention' THEN 'Campagne réengagement, Enquête satisfaction'
      WHEN 'About to Sleep' THEN 'Offres limitées, Rappels personnalisés'
      WHEN 'Cannot Lose Them' THEN 'Support premium, Offres exclusives'
      WHEN 'At Risk' THEN 'Campagne réactivation, Remises importantes'
      WHEN 'Hibernating' THEN 'Campagne win-back, Enquête de départ'
      WHEN 'Lost' THEN 'Campagne reconquête, Offres exceptionnelles'
      ELSE 'Analyse individuelle'
    END as action_recommandee,
    -- Priorité d'action
    CASE segment_rfm
      WHEN 'Cannot Lose Them' THEN 1
      WHEN 'Champions' THEN 2
      WHEN 'At Risk' THEN 3
      WHEN 'Loyal Customers' THEN 4
      WHEN 'About to Sleep' THEN 5
      ELSE 6
    END as priorite_action
  FROM calcul_clv
),
-- Étape 6: Statistiques par segment
stats_segments AS (
  SELECT 
    segment_rfm,
    COUNT(*) as nb_clients,
    ROUND(AVG(montant_total), 2) as ca_moyen,
    ROUND(SUM(montant_total), 2) as ca_total_segment,
    ROUND(AVG(clv_estime), 2) as clv_moyenne,
    ROUND(AVG(recence_jours), 1) as recence_moyenne,
    ROUND(AVG(frequence), 1) as frequence_moyenne,
    -- Pourcentage du CA total
    ROUND(SUM(montant_total) * 100.0 / SUM(SUM(montant_total)) OVER (), 2) as pct_ca_total
  FROM actions_marketing
  GROUP BY segment_rfm
)
-- Résultat principal : Top clients par segment avec recommandations
SELECT 
  am.customer_name,
  am.recence_jours,
  am.frequence,
  ROUND(am.montant_total, 2) as montant_total,
  am.score_r,
  am.score_f,
  am.score_m,
  am.segment_rfm,
  ROUND(am.clv_estime, 2) as clv_estime,
  am.risque_churn,
  am.action_recommandee,
  am.priorite_action,
  -- Métriques additionnelles
  ROUND(am.panier_moyen, 2) as panier_moyen,
  am.duree_relation_jours,
  ROUND(am.percentile_montant * 100, 1) || '%' as percentile_ca
FROM actions_marketing am
WHERE am.montant_total > 100  -- Filtrer les très petits clients
ORDER BY 
  am.priorite_action,
  am.clv_estime DESC,
  am.montant_total DESC
LIMIT 50

UNION ALL

-- Statistiques par segment
SELECT 
  'SEGMENT: ' || ss.segment_rfm as customer_name,
  NULL as recence_jours,
  ss.nb_clients as frequence,
  ss.ca_total_segment as montant_total,
  NULL as score_r,
  NULL as score_f,
  NULL as score_m,
  ss.pct_ca_total || '% du CA total' as segment_rfm,
  ss.clv_moyenne as clv_estime,
  NULL as risque_churn,
  'Clients: ' || ss.nb_clients || ' | CA moyen: ' || ss.ca_moyen as action_recommandee,
  NULL as priorite_action,
  ss.ca_moyen as panier_moyen,
  NULL as duree_relation_jours,
  NULL as percentile_ca
FROM stats_segments ss
ORDER BY ss.ca_total_segment DESC;`,
    explanation: {
      why: "L'analyse RFM est la méthode de référence pour la segmentation client en marketing. Elle combine trois dimensions clés du comportement client : la récence (quand), la fréquence (combien souvent), et le montant (combien). Cette approche permet de personnaliser les actions marketing et d'optimiser le ROI des campagnes.",
      how: "On calcule d'abord les métriques RFM brutes, puis on les transforme en scores de 1 à 5 (quintiles). La segmentation combine ces scores selon des règles métier éprouvées. Le CLV est estimé en fonction du segment et de l'historique. Les actions sont personnalisées par segment.",
      when: "Utilisez l'analyse RFM pour la segmentation client, la personnalisation marketing, l'allocation des budgets publicitaires, la prévention du churn, et l'optimisation de la valeur client. Essentiel pour le CRM, l'email marketing, et la stratégie commerciale.",
      alternatives: "On pourrait utiliser des algorithmes de clustering (k-means), des modèles prédictifs (machine learning), ou des segmentations comportementales plus complexes. Mais RFM reste simple, interprétable et efficace.",
      performance: "Cette requête est complexe mais les CTE permettent une bonne optimisation. Créez des index sur customer_id, order_date, et total_amount. Pour des analyses fréquentes, considérez une table de faits RFM mise à jour quotidiennement."
    },
    concepts: ["Analyse RFM", "Segmentation client", "Customer Lifetime Value", "NTILE", "PERCENT_RANK", "Scoring client", "Actions marketing"],
    tables: ["customers", "orders"],
    hints: [
      "RFM = Récence (inversée), Fréquence, Montant",
      "Utilisez NTILE(5) pour créer des quintiles",
      "La récence est inversée : plus récent = meilleur score",
      "Combinez les scores RFM pour créer des segments",
      "Le CLV dépend du segment et de l'historique client"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Calculer les métriques RFM de base",
        code: `SELECT 
  customer_id,
  -- RÉCENCE : Jours depuis la dernière commande
  CURRENT_DATE - MAX(order_date)::date as recence_jours,
  -- FRÉQUENCE : Nombre de commandes sur 12 mois
  COUNT(DISTINCT order_id) as frequence,
  -- MONTANT : CA total sur 12 mois
  SUM(total_amount) as montant_total
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '12 months'
GROUP BY customer_id`,
        explanation: "Calcul des trois métriques fondamentales de RFM sur une période de 12 mois glissants."
      },
      {
        step: 2,
        title: "Transformer en scores de 1 à 5",
        code: `-- Score Récence (inversé : plus récent = meilleur)
CASE 
  WHEN recence_jours <= 7 THEN 5
  WHEN recence_jours <= 30 THEN 4
  WHEN recence_jours <= 90 THEN 3
  WHEN recence_jours <= 180 THEN 2
  ELSE 1
END as score_r,
-- Scores Fréquence et Montant (quintiles)
NTILE(5) OVER (ORDER BY frequence) as score_f,
NTILE(5) OVER (ORDER BY montant_total) as score_m`,
        explanation: "Transformation des métriques brutes en scores standardisés. La récence utilise des seuils métier, F et M utilisent des quintiles."
      },
      {
        step: 3,
        title: "Créer la segmentation RFM",
        code: `CASE 
  WHEN score_r >= 4 AND score_f >= 4 AND score_m >= 4 THEN 'Champions'
  WHEN score_r >= 3 AND score_f >= 4 AND score_m >= 3 THEN 'Loyal Customers'
  WHEN score_r >= 4 AND score_f <= 2 AND score_m >= 3 THEN 'Potential Loyalists'
  WHEN score_r >= 4 AND score_f <= 2 AND score_m <= 2 THEN 'New Customers'
  WHEN score_r <= 2 AND score_f <= 2 AND score_m >= 4 THEN 'At Risk'
  ELSE 'Other'
END as segment_rfm`,
        explanation: "Combinaison des scores RFM selon des règles métier éprouvées pour créer 11 segments clients distincts."
      },
      {
        step: 4,
        title: "Calculer la Customer Lifetime Value",
        code: `panier_moyen * 
(frequence * 365.0 / GREATEST(duree_relation_jours, 30)) * 
CASE segment_rfm
  WHEN 'Champions' THEN 3.0
  WHEN 'Loyal Customers' THEN 2.5
  WHEN 'At Risk' THEN 0.5
  ELSE 1.0
END as clv_estime`,
        explanation: "CLV = Panier moyen × Fréquence annualisée × Multiplicateur de segment. Le multiplicateur reflète la durée de vie attendue par segment."
      },
      {
        step: 5,
        title: "Définir les actions marketing",
        code: `CASE segment_rfm
  WHEN 'Champions' THEN 'Programme VIP, Ambassadeurs'
  WHEN 'Loyal Customers' THEN 'Cross-sell, Up-sell'
  WHEN 'At Risk' THEN 'Campagne réactivation'
  WHEN 'Lost' THEN 'Campagne reconquête'
  ELSE 'Analyse individuelle'
END as action_recommandee`,
        explanation: "Actions marketing personnalisées par segment, basées sur les meilleures pratiques du marketing relationnel."
      }
    ]
  },

  // NIVEAU EXPERT - Détection d'anomalies
  {
    id: 8,
    title: "Détection d'Anomalies et Analyse Prédictive",
    difficulty: "expert",
    category: "Détection d'Anomalies",
    description: "Implémenter des algorithmes de détection d'anomalies statistiques pour identifier les comportements suspects et les opportunités.",
    problem: `Créez un système de détection d'anomalies multi-dimensionnel pour :

1. Détecter les ventes anormalement élevées ou basses (outliers statistiques)
2. Identifier les comportements clients suspects (fraude potentielle)
3. Repérer les produits avec des performances inhabituelles
4. Analyser les patterns temporels anormaux (pics/creux inattendus)
5. Calculer des scores d'anomalie avec différentes méthodes statistiques
6. Créer un système d'alertes automatiques avec niveaux de priorité

Méthodes à implémenter :
- Z-score (écart-type)
- IQR (Interquartile Range)
- Isolation Forest (approximation SQL)
- Détection de changements de tendance
- Analyse des résidus par rapport aux prévisions`,
    expectedResult: `date_analyse | entite_type | entite_nom        | valeur_observee | valeur_attendue | z_score | iqr_score | anomalie_type    | severite | score_global | alerte_niveau
-------------|-------------|-------------------|-----------------|-----------------|---------|-----------|------------------|----------|--------------|---------------
2023-12-15   | Vente       | Ventes quotidiennes| 45,230.80      | 12,450.30       | 4.2     | 3.8       | Pic exceptionnel | Élevée   | 8.5          | CRITIQUE
2023-12-10   | Client      | Alice Martin      | 8,950.00        | 450.20          | 3.9     | 3.2       | Achat suspect    | Élevée   | 7.8          | ALERTE
2023-12-08   | Produit     | iPhone 14         | 2.1             | 45.8            | -5.1    | -4.2      | Chute ventes     | Élevée   | 9.2          | CRITIQUE`,
    solution: `-- Système de détection d'anomalies multi-dimensionnel
WITH 
-- Étape 1: Données de base avec métriques temporelles
donnees_base AS (
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Vente' as entite_type,
    'Ventes quotidiennes' as entite_nom,
    SUM(o.total_amount) as valeur_observee,
    COUNT(*) as nb_transactions,
    AVG(o.total_amount) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '6 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  
  UNION ALL
  
  -- Données clients (comportements suspects)
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Client' as entite_type,
    c.first_name || ' ' || c.last_name as entite_nom,
    SUM(o.total_amount) as valeur_observee,
    COUNT(*) as nb_transactions,
    AVG(o.total_amount) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  INNER JOIN customers c ON o.customer_id = c.customer_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '3 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), c.customer_id, c.first_name, c.last_name, 
           EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  HAVING SUM(o.total_amount) > 100  -- Filtrer les très petites transactions
  
  UNION ALL
  
  -- Données produits (performances inhabituelles)
  SELECT 
    DATE(o.order_date) as date_analyse,
    'Produit' as entite_type,
    p.product_name as entite_nom,
    SUM(oi.quantity) as valeur_observee,
    COUNT(DISTINCT o.order_id) as nb_transactions,
    AVG(oi.line_total) as panier_moyen,
    EXTRACT(dow FROM o.order_date) as jour_semaine,
    EXTRACT(month FROM o.order_date) as mois
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  INNER JOIN products p ON oi.product_id = p.product_id
  WHERE o.order_date >= CURRENT_DATE - INTERVAL '3 months'
    AND o.order_status != 'cancelled'
  GROUP BY DATE(o.order_date), p.product_id, p.product_name,
           EXTRACT(dow FROM o.order_date), EXTRACT(month FROM o.order_date)
  HAVING SUM(oi.quantity) > 0
),
-- Étape 2: Calcul des statistiques de référence par type d'entité
statistiques_reference AS (
  SELECT 
    entite_type,
    entite_nom,
    -- Statistiques globales
    AVG(valeur_observee) as moyenne_globale,
    STDDEV(valeur_observee) as ecart_type_global,
    PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY valeur_observee) as q1_global,
    PERCENTILE_CONT(0.50) WITHIN GROUP (ORDER BY valeur_observee) as mediane_globale,
    PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY valeur_observee) as q3_global,
    MIN(valeur_observee) as min_global,
    MAX(valeur_observee) as max_global,
    COUNT(*) as nb_observations,
    -- Statistiques saisonnières (par jour de la semaine)
    AVG(CASE WHEN jour_semaine = EXTRACT(dow FROM CURRENT_DATE) THEN valeur_observee END) as moyenne_jour_semaine,
    STDDEV(CASE WHEN jour_semaine = EXTRACT(dow FROM CURRENT_DATE) THEN valeur_observee END) as ecart_type_jour_semaine,
    -- Statistiques mensuelles
    AVG(CASE WHEN mois = EXTRACT(month FROM CURRENT_DATE) THEN valeur_observee END) as moyenne_mois,
    STDDEV(CASE WHEN mois = EXTRACT(month FROM CURRENT_DATE) THEN valeur_observee END) as ecart_type_mois
  FROM donnees_base
  GROUP BY entite_type, entite_nom
  HAVING COUNT(*) >= 10  -- Minimum d'observations pour des statistiques fiables
),
-- Étape 3: Calcul des valeurs attendues avec moyennes mobiles
valeurs_attendues AS (
  SELECT 
    db.*,
    -- Moyenne mobile sur 7 jours
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 6 PRECEDING AND 1 PRECEDING
    ) as moyenne_mobile_7j,
    -- Moyenne mobile sur 30 jours
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
    ) as moyenne_mobile_30j,
    -- Tendance (régression linéaire simple)
    REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) as tendance_30j,
    -- Valeur prédite basée sur la tendance
    AVG(valeur_observee) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
    ) + 
    REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
      PARTITION BY entite_type, entite_nom 
      ORDER BY date_analyse 
      ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
    ) * 86400 as valeur_predite  -- 86400 = secondes par jour
  FROM donnees_base db
),
-- Étape 4: Calcul des scores d'anomalie
scores_anomalie AS (
  SELECT 
    va.*,
    sr.moyenne_globale,
    sr.ecart_type_global,
    sr.q1_global,
    sr.q3_global,
    sr.mediane_globale,
    -- Valeur attendue (meilleure estimation)
    COALESCE(
      NULLIF(va.moyenne_mobile_30j, 0),
      NULLIF(va.moyenne_mobile_7j, 0),
      sr.moyenne_globale
    ) as valeur_attendue,
    -- Z-Score (écart-type standardisé)
    CASE 
      WHEN sr.ecart_type_global > 0 THEN 
        ABS(va.valeur_observee - sr.moyenne_globale) / sr.ecart_type_global
      ELSE 0
    END as z_score,
    -- IQR Score (Interquartile Range)
    CASE 
      WHEN (sr.q3_global - sr.q1_global) > 0 THEN
        CASE 
          WHEN va.valeur_observee > sr.q3_global THEN 
            (va.valeur_observee - sr.q3_global) / (sr.q3_global - sr.q1_global)
          WHEN va.valeur_observee < sr.q1_global THEN 
            (sr.q1_global - va.valeur_observee) / (sr.q3_global - sr.q1_global)
          ELSE 0
        END
      ELSE 0
    END as iqr_score,
    -- Score de changement de tendance
    CASE 
      WHEN va.moyenne_mobile_7j > 0 AND va.moyenne_mobile_30j > 0 THEN
        ABS(va.moyenne_mobile_7j - va.moyenne_mobile_30j) / va.moyenne_mobile_30j
      ELSE 0
    END as score_changement_tendance,
    -- Score de résidu (écart à la prédiction)
    CASE 
      WHEN va.valeur_predite > 0 THEN
        ABS(va.valeur_observee - va.valeur_predite) / va.valeur_predite
      ELSE 0
    END as score_residu
  FROM valeurs_attendues va
  INNER JOIN statistiques_reference sr ON va.entite_type = sr.entite_type 
    AND va.entite_nom = sr.entite_nom
),
-- Étape 5: Classification des anomalies et calcul du score global
classification_anomalies AS (
  SELECT 
    *,
    -- Score global (combinaison pondérée)
    (z_score * 0.3 + iqr_score * 0.3 + score_changement_tendance * 0.2 + score_residu * 0.2) as score_global,
    -- Type d'anomalie
    CASE 
      WHEN valeur_observee > valeur_attendue * 2 AND z_score > 2 THEN 'Pic exceptionnel'
      WHEN valeur_observee < valeur_attendue * 0.5 AND z_score > 2 THEN 'Chute importante'
      WHEN score_changement_tendance > 1 THEN 'Changement de tendance'
      WHEN entite_type = 'Client' AND valeur_observee > moyenne_globale * 3 THEN 'Achat suspect'
      WHEN entite_type = 'Produit' AND valeur_observee < moyenne_globale * 0.1 THEN 'Chute ventes'
      WHEN z_score > 3 THEN 'Outlier statistique'
      WHEN iqr_score > 2 THEN 'Valeur atypique'
      ELSE 'Comportement normal'
    END as anomalie_type,
    -- Niveau de sévérité
    CASE 
      WHEN z_score > 3 OR iqr_score > 3 THEN 'Critique'
      WHEN z_score > 2 OR iqr_score > 2 THEN 'Élevée'
      WHEN z_score > 1.5 OR iqr_score > 1.5 THEN 'Modérée'
      ELSE 'Faible'
    END as severite
  FROM scores_anomalie
),
-- Étape 6: Système d'alertes avec priorités
systeme_alertes AS (
  SELECT 
    *,
    -- Niveau d'alerte
    CASE 
      WHEN score_global > 5 AND severite = 'Critique' THEN 'CRITIQUE'
      WHEN score_global > 3 AND severite IN ('Critique', 'Élevée') THEN 'ALERTE'
      WHEN score_global > 2 AND severite IN ('Critique', 'Élevée', 'Modérée') THEN 'ATTENTION'
      ELSE 'INFO'
    END as alerte_niveau,
    -- Priorité de traitement
    CASE 
      WHEN entite_type = 'Client' AND anomalie_type = 'Achat suspect' THEN 1
      WHEN anomalie_type = 'Pic exceptionnel' AND entite_type = 'Vente' THEN 2
      WHEN anomalie_type = 'Chute importante' THEN 3
      WHEN severite = 'Critique' THEN 4
      ELSE 5
    END as priorite_traitement,
    -- Message d'alerte
    CASE 
      WHEN anomalie_type = 'Achat suspect' THEN 'Possible fraude détectée'
      WHEN anomalie_type = 'Pic exceptionnel' THEN 'Performance exceptionnelle'
      WHEN anomalie_type = 'Chute importante' THEN 'Baisse significative détectée'
      WHEN anomalie_type = 'Changement de tendance' THEN 'Changement de comportement'
      ELSE 'Anomalie statistique détectée'
    END as message_alerte
  FROM classification_anomalies
  WHERE score_global > 1.5  -- Seuil minimum pour considérer une anomalie
)
-- Résultat final : Anomalies détectées avec scores et alertes
SELECT 
  date_analyse,
  entite_type,
  entite_nom,
  ROUND(valeur_observee, 2) as valeur_observee,
  ROUND(valeur_attendue, 2) as valeur_attendue,
  ROUND(z_score, 2) as z_score,
  ROUND(iqr_score, 2) as iqr_score,
  anomalie_type,
  severite,
  ROUND(score_global, 1) as score_global,
  alerte_niveau,
  priorite_traitement,
  message_alerte,
  -- Contexte additionnel
  ROUND((valeur_observee - valeur_attendue) / valeur_attendue * 100, 1) || '%' as ecart_pct,
  nb_transactions
FROM systeme_alertes
WHERE alerte_niveau IN ('CRITIQUE', 'ALERTE', 'ATTENTION')
  AND date_analyse >= CURRENT_DATE - INTERVAL '30 days'
ORDER BY 
  priorite_traitement,
  score_global DESC,
  date_analyse DESC
LIMIT 100;`,
    explanation: {
      why: "La détection d'anomalies est cruciale pour identifier les fraudes, les opportunités, les problèmes opérationnels et les changements de comportement. Elle permet une réaction rapide aux événements exceptionnels et améliore la prise de décision en temps réel.",
      how: "On combine plusieurs méthodes statistiques : Z-score pour les outliers, IQR pour les valeurs atypiques, moyennes mobiles pour les tendances, et régression pour les prédictions. Le score global pondère ces méthodes. Le système d'alertes classe par priorité et sévérité.",
      when: "Utilisez cette approche pour la détection de fraude, le monitoring de performance, l'analyse de qualité, la surveillance opérationnelle, et l'identification d'opportunités. Essentiel pour les systèmes de paiement, e-commerce, et analytics en temps réel.",
      alternatives: "On pourrait utiliser des algorithmes de machine learning (Isolation Forest, One-Class SVM), des modèles de séries temporelles (ARIMA), ou des solutions spécialisées. Mais SQL offre transparence et contrôle.",
      performance: "Cette requête est complexe mais les window functions sont optimisées. Créez des index sur date_analyse et les colonnes de partition. Pour du temps réel, considérez des tables pré-agrégées ou des solutions de streaming."
    },
    concepts: ["Détection d'anomalies", "Z-score", "IQR", "Moyennes mobiles", "Régression linéaire", "Système d'alertes", "Scoring statistique"],
    tables: ["orders", "customers", "order_items", "products"],
    hints: [
      "Z-score = (valeur - moyenne) / écart-type",
      "IQR détecte les valeurs hors de Q1-1.5*IQR et Q3+1.5*IQR",
      "Les moyennes mobiles lissent les variations temporelles",
      "REGR_SLOPE calcule la pente de régression linéaire",
      "Combinez plusieurs méthodes pour réduire les faux positifs"
    ],
    stepByStep: [
      {
        step: 1,
        title: "Préparer les données multi-dimensionnelles",
        code: `SELECT 
  DATE(order_date) as date_analyse,
  'Vente' as entite_type,
  'Ventes quotidiennes' as entite_nom,
  SUM(total_amount) as valeur_observee,
  COUNT(*) as nb_transactions
FROM orders
WHERE order_date >= CURRENT_DATE - INTERVAL '6 months'
GROUP BY DATE(order_date)`,
        explanation: "Agrégation des données par jour pour créer des séries temporelles. On peut analyser ventes, clients, produits avec la même structure."
      },
      {
        step: 2,
        title: "Calculer les statistiques de référence",
        code: `SELECT 
  entite_type,
  entite_nom,
  AVG(valeur_observee) as moyenne_globale,
  STDDEV(valeur_observee) as ecart_type_global,
  PERCENTILE_CONT(0.25) WITHIN GROUP (ORDER BY valeur_observee) as q1_global,
  PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY valeur_observee) as q3_global
FROM donnees_base
GROUP BY entite_type, entite_nom`,
        explanation: "Calcul des statistiques de base nécessaires pour les scores d'anomalie : moyenne, écart-type, quartiles."
      },
      {
        step: 3,
        title: "Calculer les moyennes mobiles et tendances",
        code: `AVG(valeur_observee) OVER (
  PARTITION BY entite_type, entite_nom 
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND 1 PRECEDING
) as moyenne_mobile_30j,
REGR_SLOPE(valeur_observee, EXTRACT(epoch FROM date_analyse)) OVER (
  PARTITION BY entite_type, entite_nom 
  ORDER BY date_analyse 
  ROWS BETWEEN 29 PRECEDING AND CURRENT ROW
) as tendance_30j`,
        explanation: "Moyennes mobiles pour lisser les variations. REGR_SLOPE calcule la tendance (pente de régression) sur 30 jours."
      },
      {
        step: 4,
        title: "Calculer les scores d'anomalie",
        code: `-- Z-Score
ABS(valeur_observee - moyenne_globale) / ecart_type_global as z_score,
-- IQR Score
CASE 
  WHEN valeur_observee > q3_global THEN 
    (valeur_observee - q3_global) / (q3_global - q1_global)
  WHEN valeur_observee < q1_global THEN 
    (q1_global - valeur_observee) / (q3_global - q1_global)
  ELSE 0
END as iqr_score`,
        explanation: "Z-score mesure l'écart en nombre d'écarts-types. IQR score mesure l'écart par rapport aux quartiles."
      },
      {
        step: 5,
        title: "Créer le système d'alertes",
        code: `CASE 
  WHEN score_global > 5 AND severite = 'Critique' THEN 'CRITIQUE'
  WHEN score_global > 3 AND severite IN ('Critique', 'Élevée') THEN 'ALERTE'
  WHEN score_global > 2 THEN 'ATTENTION'
  ELSE 'INFO'
END as alerte_niveau`,
        explanation: "Classification des anomalies par niveau d'alerte basé sur le score global et la sévérité statistique."
      }
    ]
  }
];