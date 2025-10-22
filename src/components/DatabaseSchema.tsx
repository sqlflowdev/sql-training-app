import React from 'react';
import { Database, Users, ShoppingCart, Package, MapPin, Calendar, CreditCard, Target } from 'lucide-react';

const DatabaseSchema = () => {
  const tables = [
    {
      name: 'customers',
      icon: Users,
      color: 'bg-blue-100 border-blue-300',
      fields: [
        { name: 'customer_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique du client' },
        { name: 'first_name', type: 'VARCHAR(50)', description: 'Prénom du client' },
        { name: 'last_name', type: 'VARCHAR(50)', description: 'Nom de famille du client' },
        { name: 'email', type: 'VARCHAR(100) UNIQUE', description: 'Email unique du client' },
        { name: 'phone', type: 'VARCHAR(20)', description: 'Numéro de téléphone' },
        { name: 'birth_date', type: 'DATE', description: 'Date de naissance' },
        { name: 'registration_date', type: 'TIMESTAMP', description: 'Date d\'inscription' },
        { name: 'city', type: 'VARCHAR(50)', description: 'Ville de résidence' },
        { name: 'country', type: 'VARCHAR(50)', description: 'Pays de résidence' },
        { name: 'customer_segment', type: 'VARCHAR(20)', description: 'Segment client (VIP, Premium, Standard)' }
      ]
    },
    {
      name: 'products',
      icon: Package,
      color: 'bg-green-100 border-green-300',
      fields: [
        { name: 'product_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique du produit' },
        { name: 'product_name', type: 'VARCHAR(100)', description: 'Nom du produit' },
        { name: 'category', type: 'VARCHAR(50)', description: 'Catégorie du produit' },
        { name: 'subcategory', type: 'VARCHAR(50)', description: 'Sous-catégorie du produit' },
        { name: 'brand', type: 'VARCHAR(50)', description: 'Marque du produit' },
        { name: 'unit_price', type: 'DECIMAL(10,2)', description: 'Prix unitaire' },
        { name: 'cost_price', type: 'DECIMAL(10,2)', description: 'Prix de revient' },
        { name: 'stock_quantity', type: 'INTEGER', description: 'Quantité en stock' },
        { name: 'launch_date', type: 'DATE', description: 'Date de lancement du produit' },
        { name: 'is_active', type: 'BOOLEAN', description: 'Produit actif ou non' }
      ]
    },
    {
      name: 'orders',
      icon: ShoppingCart,
      color: 'bg-purple-100 border-purple-300',
      fields: [
        { name: 'order_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique de la commande' },
        { name: 'customer_id', type: 'INTEGER REFERENCES customers', description: 'Référence vers le client' },
        { name: 'order_date', type: 'TIMESTAMP', description: 'Date et heure de la commande' },
        { name: 'ship_date', type: 'DATE', description: 'Date d\'expédition' },
        { name: 'delivery_date', type: 'DATE', description: 'Date de livraison' },
        { name: 'order_status', type: 'VARCHAR(20)', description: 'Statut (pending, shipped, delivered, cancelled)' },
        { name: 'shipping_cost', type: 'DECIMAL(8,2)', description: 'Coût de livraison' },
        { name: 'total_amount', type: 'DECIMAL(12,2)', description: 'Montant total de la commande' },
        { name: 'discount_amount', type: 'DECIMAL(8,2)', description: 'Montant de remise appliquée' },
        { name: 'payment_method', type: 'VARCHAR(20)', description: 'Méthode de paiement' }
      ]
    },
    {
      name: 'order_items',
      icon: Package,
      color: 'bg-orange-100 border-orange-300',
      fields: [
        { name: 'order_item_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique de la ligne' },
        { name: 'order_id', type: 'INTEGER REFERENCES orders', description: 'Référence vers la commande' },
        { name: 'product_id', type: 'INTEGER REFERENCES products', description: 'Référence vers le produit' },
        { name: 'quantity', type: 'INTEGER', description: 'Quantité commandée' },
        { name: 'unit_price', type: 'DECIMAL(10,2)', description: 'Prix unitaire au moment de la commande' },
        { name: 'discount_percent', type: 'DECIMAL(5,2)', description: 'Pourcentage de remise sur ce produit' },
        { name: 'line_total', type: 'DECIMAL(12,2)', description: 'Total de la ligne (calculé)' }
      ]
    },
    {
      name: 'sales_targets',
      icon: Target,
      color: 'bg-red-100 border-red-300',
      fields: [
        { name: 'target_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique de l\'objectif' },
        { name: 'year', type: 'INTEGER', description: 'Année de l\'objectif' },
        { name: 'month', type: 'INTEGER', description: 'Mois de l\'objectif' },
        { name: 'category', type: 'VARCHAR(50)', description: 'Catégorie de produit ciblée' },
        { name: 'target_amount', type: 'DECIMAL(12,2)', description: 'Objectif de chiffre d\'affaires' },
        { name: 'target_quantity', type: 'INTEGER', description: 'Objectif de quantité vendue' }
      ]
    },
    {
      name: 'customer_reviews',
      icon: Users,
      color: 'bg-yellow-100 border-yellow-300',
      fields: [
        { name: 'review_id', type: 'SERIAL PRIMARY KEY', description: 'Identifiant unique de l\'avis' },
        { name: 'customer_id', type: 'INTEGER REFERENCES customers', description: 'Référence vers le client' },
        { name: 'product_id', type: 'INTEGER REFERENCES products', description: 'Référence vers le produit' },
        { name: 'order_id', type: 'INTEGER REFERENCES orders', description: 'Référence vers la commande' },
        { name: 'rating', type: 'INTEGER CHECK (rating BETWEEN 1 AND 5)', description: 'Note de 1 à 5' },
        { name: 'review_text', type: 'TEXT', description: 'Commentaire textuel' },
        { name: 'review_date', type: 'TIMESTAMP', description: 'Date de l\'avis' },
        { name: 'is_verified', type: 'BOOLEAN', description: 'Avis vérifié ou non' }
      ]
    }
  ];

  const relationships = [
    { from: 'customers', to: 'orders', description: 'Un client peut avoir plusieurs commandes' },
    { from: 'orders', to: 'order_items', description: 'Une commande contient plusieurs lignes' },
    { from: 'products', to: 'order_items', description: 'Un produit peut être dans plusieurs commandes' },
    { from: 'customers', to: 'customer_reviews', description: 'Un client peut laisser plusieurs avis' },
    { from: 'products', to: 'customer_reviews', description: 'Un produit peut avoir plusieurs avis' },
    { from: 'orders', to: 'customer_reviews', description: 'Un avis est lié à une commande spécifique' }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-r-lg">
        <div className="flex items-center mb-3">
          <Database className="w-6 h-6 text-blue-600 mr-3" />
          <h2 className="text-xl font-semibold text-blue-800">
            Schéma de la Base de Données E-Commerce
          </h2>
        </div>
        <p className="text-blue-700 mb-4">
          Cette base de données simule un système e-commerce complet avec des clients, produits, 
          commandes et avis. Elle contient des données réalistes pour pratiquer des requêtes SQL complexes.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div className="bg-white p-3 rounded border">
            <strong>📊 Volume de données :</strong>
            <ul className="mt-1 space-y-1">
              <li>• 10,000+ clients</li>
              <li>• 500+ produits</li>
              <li>• 50,000+ commandes</li>
              <li>• 150,000+ lignes de commande</li>
            </ul>
          </div>
          <div className="bg-white p-3 rounded border">
            <strong>🎯 Cas d'usage :</strong>
            <ul className="mt-1 space-y-1">
              <li>• Analyses de ventes</li>
              <li>• Segmentation client</li>
              <li>• Gestion des stocks</li>
              <li>• Reporting avancé</li>
            </ul>
          </div>
          <div className="bg-white p-3 rounded border">
            <strong>⚡ Concepts couverts :</strong>
            <ul className="mt-1 space-y-1">
              <li>• CTE récursives</li>
              <li>• Window functions</li>
              <li>• Jointures complexes</li>
              <li>• Optimisation</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {tables.map((table) => {
          const Icon = table.icon;
          return (
            <div key={table.name} className={`border-2 rounded-lg p-6 ${table.color}`}>
              <div className="flex items-center mb-4">
                <Icon className="w-6 h-6 mr-3" />
                <h3 className="text-xl font-bold text-gray-800">{table.name}</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="text-left py-2 font-semibold">Colonne</th>
                      <th className="text-left py-2 font-semibold">Type</th>
                      <th className="text-left py-2 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {table.fields.map((field, index) => (
                      <tr key={index} className="border-b border-gray-200">
                        <td className="py-2 font-mono text-blue-700">{field.name}</td>
                        <td className="py-2 font-mono text-green-700">{field.type}</td>
                        <td className="py-2 text-gray-700">{field.description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <MapPin className="w-5 h-5 mr-2" />
          Relations entre les Tables
        </h3>
        <div className="grid gap-3">
          {relationships.map((rel, index) => (
            <div key={index} className="flex items-center p-3 bg-white rounded border">
              <span className="font-mono text-blue-600">{rel.from}</span>
              <span className="mx-3 text-gray-400">→</span>
              <span className="font-mono text-green-600">{rel.to}</span>
              <span className="ml-4 text-gray-600 text-sm">{rel.description}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
        <div className="flex items-center mb-2">
          <Calendar className="w-5 h-5 text-yellow-600 mr-2" />
          <h3 className="text-lg font-semibold text-yellow-800">Données Temporelles</h3>
        </div>
        <p className="text-yellow-700 text-sm">
          Les données couvrent la période 2022-2024 avec des patterns saisonniers réalistes. 
          Parfait pour pratiquer les analyses temporelles, les comparaisons d'une année sur l'autre, 
          et les calculs de tendances.
        </p>
      </div>
    </div>
  );
};

export default DatabaseSchema;