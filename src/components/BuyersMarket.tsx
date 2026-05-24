/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ShoppingCart, Search, Filter, Trash2, Check, ArrowRight, Smartphone, ShieldCheck, RefreshCw, Award } from 'lucide-react';
import { Product, Language, TRANSLATIONS } from '../types';

interface BuyersMarketProps {
  language: Language;
  products: Product[];
  onAddTransaction: (amountXof: number, pointsEarned: number) => void;
  userPoints: number;
}

export default function BuyersMarket({ language, products, onAddTransaction, userPoints }: BuyersMarketProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [paymentMode, setPaymentMode] = useState<'full' | 'split'>('split');
  const [mobileOperator, setMobileOperator] = useState<'orange' | 'mtn' | 'wave' | 'mpesa'>('orange');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'details' | 'confirm' | 'success'>('details');
  const [isLoadingPayment, setIsLoadingPayment] = useState(false);

  const t = TRANSLATIONS[language];

  // Unique categories list
  const categories = ['all', 'categoryAgri', 'categoryArtisanal', 'categoryFashion', 'categoryCosmetic'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || 
                          p.region.toLowerCase().includes(search.toLowerCase()) ||
                          p.sellerName.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { product, qty: 1 }];
    });
    // Visual pop-up or feedback can be nice, we auto-open cart to help accessibility
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQty = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        const newQty = item.qty + delta;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.product.priceXOF * item.qty), 0);
  const pointsToEarn = Math.floor(cartTotal * 0.05); // 5% of transaction amount in reward points

  const startCheckout = () => {
    if (cart.length === 0) return;
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
    setCheckoutStep('details');
  };

  const handleProcessPayment = () => {
    if (!phoneNumber) return;
    setIsLoadingPayment(true);
    setTimeout(() => {
      setIsLoadingPayment(false);
      setCheckoutStep('confirm');
    }, 1500);
  };

  const handleVerifyOtp = () => {
    setIsLoadingPayment(true);
    setTimeout(() => {
      setIsLoadingPayment(false);
      setCheckoutStep('success');
      // Trigger the points accumulation & transaction count sync inside parent component
      onAddTransaction(cartTotal, pointsToEarn);
    }, 1800);
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
    if (checkoutStep === 'success') {
      setCart([]);
    }
  };

  // Human operator names and backgrounds
  const operators = [
    { id: 'orange' as const, name: 'Orange Money', color: 'bg-orange-500 hover:bg-orange-600 border-orange-200' },
    { id: 'mtn' as const, name: 'MTN MoMo', color: 'bg-yellow-400 hover:bg-yellow-500 text-yellow-950 border-yellow-200' },
    { id: 'wave' as const, name: 'Wave', color: 'bg-sky-500 hover:bg-sky-600 border-sky-100' },
    { id: 'mpesa' as const, name: 'M-Pesa', color: 'bg-emerald-600 hover:bg-emerald-700 border-emerald-100' },
  ];

  return (
    <div className="space-y-6">
      {/* Search & Theme Controls Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-safari-beige-200 shadow-sm">
        <div className="relative flex-1 max-w-lg">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full pl-11 pr-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600 focus:ring-1 focus:ring-terra-100 font-medium text-sm text-gray-800"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          <div className="flex items-center text-xs text-gray-400 font-bold uppercase shrink-0 mr-1 gap-1">
            <Filter className="w-3.5 h-3.5 text-terra-600" />
            Catégorie:
          </div>
          {categories.map(cat => (
            <button
              key={cat}
              id={`cat-filter-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-terra-600 text-white shadow-sm scale-105 font-bold'
                  : 'bg-safari-beige-100/60 text-gray-600 hover:bg-safari-beige-200'
              }`}
            >
              {cat === 'all' ? (language === 'fr' ? 'Touts' : language === 'sw' ? 'Zote' : 'All') : t[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map(product => (
          <div
            key={product.id}
            id={`product-card-${product.id}`}
            className="bg-white rounded-3xl border border-safari-beige-200 hover:border-terra-600/30 transition-all duration-300 overflow-hidden flex flex-col group hover:shadow-lg hover:scale-[1.01]"
          >
            {/* Visual Icon Header (Beautiful African Textile Palette Accents) */}
            <div className="h-44 bg-gradient-to-b from-safari-beige-100 to-safari-beige-50 flex items-center justify-center text-7xl select-none relative">
              <span className="group-hover:scale-115 transition-transform duration-300">{product.image}</span>
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full text-[10px] font-bold text-gray-600 border border-safari-beige-200">
                {product.region}
              </div>
              <div className="absolute right-3 top-3 bg-safari-green-600 text-white font-bold px-2.5 py-0.5 rounded-full text-xs shrink-0 flex items-center gap-1.5 shadow-xs">
                {product.rating} ★
              </div>
              {/* Decorative Africa motif strip */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-[repeating-linear-gradient(45deg,#C25E2D,#C25E2D_5px,#2C6E49_5px,#2C6E49_10px,#fefae0_10px,#fefae0_15px)]"></div>
            </div>

            {/* Product Body */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase font-extrabold tracking-wider text-safari-green-600">
                  {t[product.category] || product.category}
                </span>
                <h3 className="font-bold text-base text-gray-900 group-hover:text-terra-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed font-medium line-clamp-3">
                  {product.description}
                </p>
              </div>

              {/* Price and Add button */}
              <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-gray-400">COOP Prix</p>
                  <p className="text-lg font-extrabold text-gray-800 tracking-tight">
                    {product.priceXOF.toLocaleString('fr-FR')} FCFA
                  </p>
                </div>
                <button
                  id={`btn-add-cart-${product.id}`}
                  onClick={() => addToCart(product)}
                  className="bg-terra-600 hover:bg-terra-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shadow-sm hover:scale-105 cursor-pointer"
                >
                  <ShoppingCart className="w-4 h-4" />
                  {t.addCart}
                </button>
              </div>

              {/* Seller Label */}
              <div className="flex items-center gap-2 pt-1">
                <div className="w-5 h-5 rounded-full bg-safari-green-100 text-[10px] flex items-center justify-center font-bold text-safari-green-700 font-mono">
                  {product.sellerName.charAt(0)}
                </div>
                <p className="text-[11px] text-gray-400 font-medium">
                  {language === 'fr' ? 'Par' : language === 'sw' ? 'Na' : 'By'} <span className="font-semibold text-gray-600">{product.sellerName}</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Cart Button */}
      {cart.length > 0 && !isCartOpen && (
        <button
          id="btn-trigger-floating-cart"
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-24 left-6 z-40 bg-safari-green-600 hover:bg-safari-green-700 text-white py-3 px-5 rounded-full shadow-2xl flex items-center gap-2.5 transition-all hover:scale-105 cursor-pointer"
        >
          <ShoppingCart className="w-5 h-5 animate-bounce" />
          <span className="bg-white text-safari-green-700 w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center">
            {cart.reduce((s, c) => s + c.qty, 0)}
          </span>
          <span className="text-sm font-bold tracking-wide">
            {cartTotal.toLocaleString('fr-FR')} FCFA
          </span>
        </button>
      )}

      {/* Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex justify-end animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between">
            {/* Cart Header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="w-5 h-5 text-terra-600" />
                <h3 className="font-bold text-base text-gray-800">
                  {language === 'fr' ? 'Mon Panier Solidaire' : language === 'sw' ? 'Kikapu Changu' : 'My Solidarity Basket'}
                </h3>
                <span className="bg-terra-50 text-terra-700 font-bold text-xs px-2.5 py-0.5 rounded-full">
                  {cart.reduce((s, c) => s + c.qty, 0)}
                </span>
              </div>
              <button
                id="btn-close-cart-drawer"
                className="text-gray-400 hover:text-gray-600 font-bold text-sm cursor-pointer p-1"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Cart Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.map(item => (
                <div key={item.product.id} className="flex gap-4 p-3 bg-safari-beige-50/40 rounded-2xl border border-safari-beige-100">
                  <div className="text-4xl select-none shrink-0 bg-white shadow-xs p-2 rounded-xl border border-safari-beige-200 flex items-center justify-center aspect-square">
                    {item.product.image}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <h4 className="font-bold text-sm text-gray-800 truncate">{item.product.name}</h4>
                    <p className="text-xs text-gray-400 truncate">{item.product.region}</p>
                    <p className="text-sm font-extrabold text-terra-600">
                      {item.product.priceXOF.toLocaleString('fr-FR')} FCFA
                    </p>
                    {/* Qty controls */}
                    <div className="flex items-center gap-2 pt-1.5">
                      <button
                        onClick={() => updateQty(item.product.id, -1)}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 font-bold text-xs flex items-center justify-center cursor-pointer"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold w-5 text-center text-gray-800">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.product.id, 1)}
                        className="w-6 h-6 rounded-full bg-white hover:bg-gray-100 border border-gray-200 font-bold text-xs flex items-center justify-center cursor-pointer"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto text-gray-400 hover:text-red-500 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Cart Footer */}
            <div className="p-5 border-t border-gray-100 bg-safari-beige-50/30 space-y-4">
              <div className="flex items-center justify-between text-sm text-gray-500 font-bold">
                <span>{t.totalText}</span>
                <span className="text-xl font-extrabold text-gray-900">
                  {cartTotal.toLocaleString('fr-FR')} FCFA
                </span>
              </div>

              {/* Dynamic gamification points tracker */}
              <div className="bg-safari-green-50 p-3.5 rounded-xl border border-safari-green-200 flex items-center gap-3.5 animate-pulse">
                <div className="p-1.5 bg-safari-green-600 text-white rounded-lg">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-xs text-safari-green-800">
                    +{pointsToEarn} {language === 'fr' ? 'Points Solidarité' : 'Solidarity Points'}
                  </h5>
                  <p className="text-[10px] text-safari-green-600">
                    {language === 'fr' ? 'À accumuler lors de l\'achat' : 'Will be added to your balance'}
                  </p>
                </div>
              </div>

              <button
                id="btn-goto-checkout"
                onClick={startCheckout}
                className="w-full py-3.5 bg-terra-600 hover:bg-terra-700 text-white font-bold text-sm tracking-wide rounded-xl transition-all hover:shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {t.checkoutTitle}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Split Payment Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
          <div className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden flex flex-col">
            
            {/* Header decor */}
            <div className="bg-gradient-to-r from-terra-600 to-safari-green-600 p-5 text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">{t.checkoutTitle}</h3>
                <p className="text-xs text-safari-beige-100/90 font-medium">
                  {language === 'fr' ? 'Économisez vos capitaux en achetant par fractions' : 'Preserve your capital with easy monthly fractions'}
                </p>
              </div>
              <button onClick={closeCheckout} className="text-white hover:text-safari-beige-100 p-1 font-bold">✕</button>
            </div>

            {checkoutStep === 'details' && (
              <div className="p-6 space-y-6">
                {/* Method selector */}
                <div className="grid grid-cols-2 gap-3.5">
                  <button
                    id="checkout-option-full"
                    onClick={() => setPaymentMode('full')}
                    className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                      paymentMode === 'full'
                        ? 'bg-terra-50 border-terra-600 text-terra-700 font-bold'
                        : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-terra-600" />
                    <span className="text-xs font-bold">{t.payInFull}</span>
                    <span className="text-[10px] text-gray-400">
                      {cartTotal.toLocaleString('fr-FR')} FCFA s累
                    </span>
                  </button>

                  <button
                    id="checkout-option-split"
                    onClick={() => setPaymentMode('split')}
                    className={`p-3.5 rounded-2xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                      paymentMode === 'split'
                        ? 'bg-safari-green-50 border-safari-green-600 text-safari-green-800 font-bold'
                        : 'bg-white border-gray-200 text-gray-500'
                    }`}
                  >
                    <Smartphone className="w-5 h-5 text-safari-green-600" />
                    <span className="text-xs font-bold">{t.payInSplit}</span>
                    <span className="text-[10px] text-safari-green-600">
                      {(Math.round(cartTotal / 3)).toLocaleString('fr-FR')} FCFA x 3
                    </span>
                  </button>
                </div>

                {/* Split Installment Table Preview */}
                {paymentMode === 'split' && (
                  <div className="bg-safari-beige-100/40 p-4 border border-safari-beige-200 rounded-2xl space-y-3">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      🗓️ Échéancier de paiement fractionné
                    </h4>
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold bg-white p-2.5 rounded-xl border border-safari-beige-200 shadow-3xs">
                        <span className="text-gray-600 font-medium">
                          {language === 'fr' ? 'Friction 1 (Aujourd’hui)' : 'Fraction 1 (Today)'}
                        </span>
                        <span className="text-safari-green-700 font-extrabold font-mono">
                          {(Math.round(cartTotal / 3)).toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold bg-white/60 p-2.5 rounded-xl border border-dashed border-gray-200">
                        <span className="text-gray-400 font-medium">
                          {language === 'fr' ? 'Friction 2 (Dans 30 jours)' : 'Fraction 2 (In 30 Days)'}
                        </span>
                        <span className="text-gray-400 font-bold">
                          {(Math.round(cartTotal / 3)).toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold bg-white/60 p-2.5 rounded-xl border border-dashed border-gray-200">
                        <span className="text-gray-400 font-medium">
                          {language === 'fr' ? 'Friction 3 (Dans 60 jours)' : 'Fraction 3 (In 60 Days)'}
                        </span>
                        <span className="text-gray-400 font-bold">
                          {(Math.round(cartTotal / 3)).toLocaleString('fr-FR')} FCFA
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Mobile Money Operator selections */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">{t.selectGateway}</label>
                  <div className="grid grid-cols-4 gap-2">
                    {operators.map(op => {
                      const isSel = mobileOperator === op.id;
                      return (
                        <button
                          key={op.id}
                          id={`operator-select-${op.id}`}
                          onClick={() => setMobileOperator(op.id)}
                          className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all truncate text-center cursor-pointer ${
                            isSel
                              ? `${op.color} text-white scale-102 border-transparent shadow`
                              : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                          }`}
                        >
                          {op.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Operator form */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-500 flex items-center gap-1.5">
                      <Smartphone className="w-3.5 h-3.5 text-terra-600" />
                      {language === 'fr' ? 'Numéro de Mobile Money (MTN, Orange, Wave...)' : 'Mobile Money Phone Number'}
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder='Ex: +221 77 123 45 67'
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:border-terra-600 font-semibold font-mono text-sm tracking-wide text-gray-800"
                    />
                  </div>

                  <button
                    id="btn-process-checkout"
                    disabled={!phoneNumber || isLoadingPayment}
                    onClick={handleProcessPayment}
                    className="w-full py-3.5 bg-terra-600 hover:bg-terra-700 disabled:opacity-50 text-white font-bold text-sm rounded-xl transition-all shadow flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoadingPayment ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        {language === 'fr' ? 'Initier le paiement' : 'Initiate payment'}
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Simulated OTP Verification */}
            {checkoutStep === 'confirm' && (
              <div className="p-6 space-y-6">
                <div className="text-center space-y-2 max-w-sm mx-auto">
                  <div className="w-14 h-14 bg-terra-50 rounded-full flex items-center justify-center text-terra-600 mx-auto border border-terra-100">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h4 className="font-bold text-base text-gray-800">
                    {language === 'fr' ? 'Validation de votre transaction' : 'Validate your transaction'}
                  </h4>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    {language === 'fr' 
                      ? `Nous avons envoyé une demande de retrait sur votre compte ${mobileOperator.toUpperCase()} (${phoneNumber}). Veuillez saisir le code OTP envoyé par SMS pour valider la première échéance.`
                      : `We sent a pull request to your ${mobileOperator.toUpperCase()} wallet (${phoneNumber}). Enter the SMS verification OTP code to confirm the 1st installment.`
                    }
                  </p>
                </div>

                <div className="space-y-4 max-w-xs mx-auto">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block text-center">
                      Code OTP SMS
                    </label>
                    <input
                      type="text"
                      maxLength={6}
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      placeholder="Ex: 489372"
                      className="w-full text-center tracking-widest px-4 py-3 rounded-xl border border-gray-200 font-extrabold text-lg bg-gray-50 uppercase focus:bg-white focus:border-terra-600 font-mono outline-none focus:ring-1 focus:ring-terra-100"
                    />
                  </div>

                  <button
                    id="btn-verify-otp"
                    disabled={otpCode.length < 4 || isLoadingPayment}
                    onClick={handleVerifyOtp}
                    className="w-full py-3 bg-safari-green-600 hover:bg-safari-green-700 disabled:opacity-50 text-white font-bold text-sm tracking-wider rounded-xl transition-all shadow flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isLoadingPayment ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        {language === 'fr' ? 'Valider & Associer Échéancier' : 'Verify & Set-up Split Schedule'}
                        <Check className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Success Screen */}
            {checkoutStep === 'success' && (
              <div className="p-8 space-y-6 text-center">
                <div className="w-16 h-16 bg-safari-green-100 text-safari-green-700 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <Check className="w-9 h-9" />
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-extrabold text-lg text-gray-800">
                    {language === 'fr' ? 'Commande Payée avec Succès 🎉' : 'Order Paid Successfully 🎉'}
                  </h4>
                  <p className="text-xs text-gray-500 font-medium max-w-sm mx-auto leading-relaxed">
                    {language === 'fr'
                      ? `Félicitations ! La première échéance a été prélevée de votre compte Mobile Money. Votre colis sera livré très vite par notre réseau de livraison communautaire.`
                      : `Congratulations! The first installment was processed successfully. Your order is routed to our green Community Riders for instant coordination.`
                    }
                  </p>
                </div>

                {/* Score Award Showcase */}
                <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 flex flex-col items-center max-w-sm mx-auto space-y-1">
                  <Award className="w-7 h-7 text-yellow-500 fill-yellow-200" />
                  <p className="text-sm font-bold text-yellow-800">
                    +{pointsToEarn} {language === 'fr' ? 'Points Solidarité' : 'Solidarity Points'}
                  </p>
                  <p className="text-[11px] text-yellow-600 font-medium whitespace-nowrap">
                    {language === 'fr' ? 'Votre nouveau total:' : 'New total:'} <span className="font-extrabold">{userPoints + pointsToEarn} Points baraka</span>
                  </p>
                </div>

                <div className="bg-amber-50 rounded-xl px-4 py-2 text-[10px] text-amber-700 font-bold max-w-sm mx-auto text-left leading-relaxed">
                  📱 SMS Notification: "AfriCoop: CMD-* validé. Échéance 2/3 ({(Math.round(cartTotal / 3))} F) programmée auto par Wave/Momo dans 30 jours."
                </div>

                <button
                  id="btn-close-checkout-success"
                  onClick={closeCheckout}
                  className="px-6 py-2.5 bg-terra-600 hover:bg-terra-700 text-white font-bold text-xs tracking-wider rounded-xl transition-all cursor-pointer inline-block"
                >
                  {language === 'fr' ? 'Retour au marché' : 'Back to Market'}
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
