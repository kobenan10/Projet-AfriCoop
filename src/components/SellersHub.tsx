/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PlusCircle, Loader2, Sparkles, TrendingUp, Package, Shield, Truck, Settings, Trash, RefreshCw } from 'lucide-react';
import { Product, Language, TRANSLATIONS } from '../types';

interface SellersHubProps {
  language: Language;
  products: Product[];
  onAddProduct: (newProduct: Product) => void;
  onDeleteProduct: (id: string) => void;
}

export default function SellersHub({ language, products, onAddProduct, onDeleteProduct }: SellersHubProps) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('10');
  const [category, setCategory] = useState('categoryAgri');
  const [region, setRegion] = useState('');
  const [description, setDescription] = useState('');
  const [isAiGenerating, setIsAiGenerating] = useState(false);

  const t = TRANSLATIONS[language];

  // AI Description Generator based on inputs
  const handleAiOptimizeDescription = async () => {
    if (!name) {
      alert(language === 'fr' ? 'Veuillez saisir au moins le nom du produit !' : 'Please input the product name first!');
      return;
    }
    
    setIsAiGenerating(true);
    try {
      const prompt = `Génère une description commerciale poétique, moderne et respectueuse de l'environnement pour un produit nommé "${name}" originaire de la région "${region || 'Afrique'}". Mets en valeur le savoir-faire local, l'aspect bio/écologique, et le soutien coopératif. Rédige en français et limite à 3 phrases courtes.`;
      
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: prompt })
      });
      
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      setDescription(data.text);
    } catch (e) {
      console.error(e);
      // Fallback
      setDescription(
        language === 'fr' 
          ? `Découvrez notre ${name} authentique de la région de ${region || 'Afrique'}. Entièrement récolté à la main de façon artisanale par notre coopérative solidaire, préservant la biodiversité locale.`
          : `Discover our authentic ${name} from ${region || 'Africa'}. Meticulously hand-harvested by our local cooperative using sustainable methods that protect our environment.`
      );
    } finally {
      setIsAiGenerating(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !price || !stock || !description) return;

    const newProd: Product = {
      id: `prod-custom-${Date.now()}`,
      name,
      category,
      priceXOF: Number(price),
      description,
      stock: Number(stock),
      sellerName: 'Ma Coopérative Locale (Moi-même)',
      rating: 5.0,
      image: category === 'categoryAgri' ? '🌾' : category === 'categoryArtisanal' ? '🎨' : category === 'categoryFashion' ? '🧵' : '🥥',
      region: region || 'Dakar, Sénégal'
    };

    onAddProduct(newProd);

    // Reset Form
    setName('');
    setPrice('');
    setStock('10');
    setRegion('');
    setDescription('');
  };

  // Static performance analytics metrics
  const myBoutiqueProducts = products.filter(p => p.id.startsWith('prod-custom-') || p.id === 'prod-1' || p.id === 'prod-3');
  const totalMyStock = myBoutiqueProducts.reduce((sum, p) => sum + p.stock, 0);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-terra-600 via-terra-500 to-safari-green-600 p-6 rounded-3xl text-white space-y-2">
        <h2 className="text-xl font-bold tracking-wide flex items-center gap-2">
          {t.boutiqueTitle}
          <Settings className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
        </h2>
        <p className="text-xs text-safari-beige-50/90 font-medium max-w-2xl leading-relaxed">
          {t.sellerGreeting} Vendez vos produits directement aux consommateurs urbains et internationaux, et gérez des paiements sécurisés.
        </p>
      </div>

      {/* Analytics widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex items-center justify-between shadow-3xs">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.totalSales}</span>
            <p className="text-xl font-extrabold text-gray-800">145 000 FCFA</p>
            <p className="text-[10px] text-safari-green-600 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +12% ce mois-ci
            </p>
          </div>
          <div className="p-3 bg-terra-50 text-terra-600 rounded-xl">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex items-center justify-between shadow-3xs">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.activeStock}</span>
            <p className="text-xl font-extrabold text-gray-800">{totalMyStock} unités</p>
            <p className="text-[10px] text-gray-400 font-semibold">Réparti sur {myBoutiqueProducts.length} articles</p>
          </div>
          <div className="p-3 bg-safari-green-50 text-safari-green-600 rounded-xl">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-safari-beige-200 p-5 rounded-2xl flex items-center justify-between shadow-3xs">
          <div className="space-y-1">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{t.pendingDeliveries}</span>
            <p className="text-xl font-extrabold text-gray-800">2 courses</p>
            <p className="text-[10px] text-terra-600 font-semibold">Chauffeur assigné en temps réel</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Truck className="w-5 h-5" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Left pane: Add Product Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white border border-safari-beige-200 p-5 rounded-2xl space-y-4">
          <h3 className="font-bold text-sm text-gray-800 uppercase tracking-widest flex items-center gap-2">
            <PlusCircle className="w-4 h-4 text-terra-600" />
            {language === 'fr' ? 'Nouveau Produit Collectif' : 'New Collective Product'}
          </h3>

          <div className="space-y-3.5">
            <div>
              <input
                type="text"
                required
                value={name}
                id="shop-product-name"
                onChange={(e) => setName(e.target.value)}
                placeholder={t.shopCreationName}
                className="w-full px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <input
                  type="number"
                  required
                  value={price}
                  id="shop-product-price"
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder={t.shopCreationPrice}
                  className="w-full px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600"
                />
              </div>
              <div>
                <input
                  type="number"
                  required
                  value={stock}
                  id="shop-product-stock"
                  onChange={(e) => setStock(e.target.value)}
                  placeholder={t.shopCreationStock}
                  className="w-full px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <select
                  value={category}
                  id="shop-product-category"
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600 text-gray-500 bg-white"
                >
                  <option value="categoryAgri">{t.categoryAgri}</option>
                  <option value="categoryArtisanal">{t.categoryArtisanal}</option>
                  <option value="categoryFashion">{t.categoryFashion}</option>
                  <option value="categoryCosmetic">{t.categoryCosmetic}</option>
                </select>
              </div>
              <div>
                <input
                  type="text"
                  required
                  value={region}
                  id="shop-product-region"
                  onChange={(e) => setRegion(e.target.value)}
                  placeholder={t.shopRegion}
                  className="w-full px-4 py-2 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600"
                />
              </div>
            </div>

            {/* AI Assistant Generator row */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-[10px] text-gray-400 font-bold uppercase">{language === 'fr' ? 'Descriptif d\'impact' : 'Impact Bio description'}</label>
                <button
                  type="button"
                  id="btn-ai-optimize"
                  onClick={handleAiOptimizeDescription}
                  disabled={isAiGenerating || !name}
                  className="text-[10px] font-bold text-terra-600 hover:text-terra-700 disabled:opacity-55 flex items-center gap-1 cursor-pointer bg-terra-50 hover:bg-terra-100 rounded-full py-1 px-2.5 transition-colors border border-terra-100"
                >
                  {isAiGenerating ? (
                    <>
                      <Loader2 className="w-3 h-3 animate-spin text-terra-600" />
                      {language === 'fr' ? 'Optimisation...' : 'Expanding...'}
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3 h-3 text-terra-500 fill-terra-500 animate-pulse" />
                      {language === 'fr' ? 'Suggérer par l\'IA' : 'Generate with AI'}
                    </>
                  )}
                </button>
              </div>
              <textarea
                required
                value={description}
                id="shop-product-desc"
                rows={4}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t.shopCreationDesc}
                className="w-full px-4 py-2.5 text-xs font-semibold rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600 bg-safari-beige-50/20"
              />
            </div>

            <button
              type="submit"
              id="btn-submit-product"
              className="w-full py-2.5 bg-safari-green-600 hover:bg-safari-green-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all shadow-sm cursor-pointer"
            >
              {t.addProductBtn}
            </button>
          </div>
        </form>

        {/* Right pane: Inventory Overview & Local stock manager */}
        <div className="lg:col-span-3 bg-white border border-safari-beige-200 p-5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-sm text-gray-800 uppercase tracking-widest flex items-center gap-2">
              <Package className="w-4 h-4 text-terra-600" />
              {language === 'fr' ? 'Mes Articles en Ligne' : 'My Active Inventory'}
            </h3>

            <div className="space-y-2.5 max-h-[400px] overflow-y-auto">
              {myBoutiqueProducts.map(p => (
                <div key={p.id} className="p-3 bg-safari-beige-50/50 hover:bg-safari-beige-100/40 rounded-xl border border-safari-beige-100 flex items-center justify-between transition-colors gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-3xl select-none">{p.image}</span>
                    <div className="min-w-0">
                      <h4 className="font-bold text-xs text-gray-800 truncate">{p.name}</h4>
                      <p className="text-[10px] text-gray-400 capitalize truncate">{p.region}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-gray-400">STOCK</p>
                      <p className="text-xs font-bold text-gray-700">{p.stock} pcs</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[9px] font-bold text-gray-400">PRIX</p>
                      <p className="text-xs font-extrabold text-terra-600">{p.priceXOF.toLocaleString('fr-FR')} F</p>
                    </div>
                    {/* Delete Custom products */}
                    {p.id.startsWith('prod-custom-') && (
                      <button
                        id={`btn-delete-${p.id}`}
                        onClick={() => onDeleteProduct(p.id)}
                        className="p-1 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 bg-amber-50 p-3.5 rounded-xl border border-amber-200 flex items-center gap-3">
            <Shield className="w-5 h-5 text-amber-600 flex-shrink-0 animate-pulse" />
            <p className="text-[10px] text-amber-800 font-bold leading-relaxed">
              {language === 'fr' 
                ? "Garantie Coopérative : AfriCoop consigne les ventes et vous reverse 100% du chiffre d'affaires mobile money dans votre portefeuille local chaque jeudi."
                : "Cooperative Guarantee: AfriCoop secures sales escrow and forwards 100% of mobile money revenues to your local wallet automatically every Thursday."
              }
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
