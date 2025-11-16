import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { CheckCircle, Zap, Clock, Shield, Award, Target, Crown, Star, Users, Package, Sparkles, Rocket, MessageCircle, ShoppingCart, Loader2 } from 'lucide-react';
import { fetchProducts, ShopifyProduct } from '@/lib/shopify';
import { useCartStore } from '@/stores/cartStore';
import { toast } from 'sonner';
import CrumpledPaperBackground from '@/components/CrumpledPaperBackground';

const PricingOffer = () => {
  const [spotsRemaining, setSpotsRemaining] = useState(100);
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  });
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const addItem = useCartStore(state => state.addItem);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const data = await fetchProducts(10);
        setProducts(data);
      } catch (error) {
        console.error("Error loading products:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();

    const spotsTimer = setInterval(() => {
      setSpotsRemaining(prev => {
        if (prev > 10) {
          return prev - 1;
        }
        return prev;
      });
    }, 120000);

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => {
      clearInterval(spotsTimer);
      clearInterval(timer);
    };
  }, []);

  const handleAddToCart = (packageId: number) => {
    // Map packageId to corresponding product
    const productMappings: { [key: number]: string } = {
      1: "focused", // Search for product with "focused" in title
      2: "all", // Search for product with "all" in title
      3: "premium" // Search for product with "premium" in title
    };

    const searchTerm = productMappings[packageId]?.toLowerCase();
    const product = products.find(p => 
      p.node.title.toLowerCase().includes(searchTerm)
    );

    if (!product) {
      toast.error("Product not found", {
        description: "This package is not yet available in the store.",
      });
      return;
    }

    const variant = product.node.variants.edges[0]?.node;
    if (!variant) {
      toast.error("Variant not found");
      return;
    }

    const cartItem = {
      product,
      variantId: variant.id,
      variantTitle: variant.title,
      price: variant.price,
      quantity: 1,
      selectedOptions: variant.selectedOptions || []
    };
    
    addItem(cartItem);
    
    // Track Facebook Pixel AddToCart event
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'AddToCart', {
        content_name: product.node.title,
        content_ids: [variant.id],
        content_type: 'product',
        value: parseFloat(variant.price.amount),
        currency: variant.price.currencyCode
      });
    }
    
    toast.success("Added to cart!", {
      description: product.node.title,
    });
  };

  const packages = [
    {
      id: 1,
      name: "FOCUSED BUNDLE",
      icon: Package,
      price: "CAD $14.99",
      regularPrice: "CAD $97.00",
      savings: "CAD $82.01",
      badge: "STARTER",
      badgeColor: "from-gray-400 to-gray-600",
      borderColor: "border-gray-500/50",
      glowColor: "from-gray-400 to-gray-600",
      buttonStyle: "bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 hover:from-gray-300 hover:to-gray-400 text-black font-bold border-2 border-gray-300 shadow-lg shadow-gray-400/40",
      tier: "silver",
      iconColor: "text-gray-400",
      priceColor: "text-gray-400",
      description: "Essential suppliers for specific niches",
      features: [
        { icon: Package, text: "Verified Bag Suppliers Database" },
        { icon: Target, text: "Verified Watch Suppliers Contacts" },
        { icon: Sparkles, text: "Verified Accessories & Clothing Suppliers" },
        { icon: CheckCircle, text: "Marketplace Sales Strategies Guide (how to sell effectively on eBay, Facebook & Marketplace)" },
        { icon: Zap, text: "7-10 Days Delivery Setup + Full Packaging Guide" },
        { icon: Clock, text: "Instant Digital Delivery" },
      ]
    },
    {
      id: 2,
      name: "ALL IN ONE BUNDLE",
      icon: Crown,
      price: "CAD $29.99",
      regularPrice: "CAD $197.00",
      savings: "CAD $167.01",
      badge: "MOST POPULAR",
      badgeColor: "from-yellow-500 to-amber-600",
      borderColor: "border-yellow-500",
      glowColor: "from-yellow-500 via-amber-600 to-yellow-500",
      buttonStyle: "bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-amber-600 hover:to-yellow-500 text-black font-bold border-2 border-yellow-400 shadow-lg shadow-yellow-500/50",
      tier: "gold",
      iconColor: "text-yellow-500",
      priceColor: "text-yellow-500",
      description: "Complete supplier network for all product categories + premium factories access",
      features: [
        { icon: Package, text: "Access to ALL 120+ Verified Suppliers covering: Perfumes, Bags, Sneakers, Jewelry, Clothing, Accessories, Wallets, Toys, Beauty Products & more" },
        { icon: Crown, text: "Access to ALL Premium-Level Factories, including: Luxury Bags, Sneakers, Clothing, Jewelry & Watch Elite Suppliers" },
        { icon: Shield, text: "Authentic Packaging Details: Receipts, Boxes, Dust Bags & Accessories" },
        { icon: Star, text: "5-Module Video Masterclass (220+ minutes)" },
        { icon: Users, text: "VIP Telegram Community (50+ Members)" },
        { icon: Target, text: "Advanced eBay & Marketplace Sales Strategies" },
        { icon: CheckCircle, text: "High-Profit Categories Guide" },
        { icon: Award, text: "Quality Testing Results + Fast-Selling Tips" },
        { icon: Zap, text: "7-10 Days Delivery Strategies for Canada" },
        { icon: Clock, text: "Instant Access + Lifetime Updates" },
      ],
      featured: true
    },
    {
      id: 3,
      name: "PREMIUM COACHING",
      icon: Rocket,
      price: "CAD $49.99",
      regularPrice: "CAD $297.00",
      savings: "CAD $247.01",
      badge: "VIP DIAMOND",
      badgeColor: "from-blue-400 to-cyan-400",
      borderColor: "border-blue-400",
      glowColor: "from-blue-400 to-cyan-400",
      buttonStyle: "bg-gradient-to-r from-blue-400 to-cyan-400 hover:from-cyan-400 hover:to-blue-400 text-white font-black border-2 border-blue-300 shadow-2xl shadow-blue-400/60",
      tier: "diamond",
      iconColor: "text-blue-400",
      priceColor: "bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent",
      description: "Elite suppliers + personal 1-on-1 mentorship",
      features: [
        { icon: Award, text: "Includes everything from the ALL IN ONE BUNDLE" },
        { icon: MessageCircle, text: "2x 1-Hour Private Coaching Calls" },
        { icon: Target, text: "Custom Sales Strategy Development (tailored to your own business)" },
        { icon: Shield, text: "Direct Expert Mentorship + Quality Verification" },
        { icon: Users, text: "Private WhatsApp Contact with Pedro Fonseca for ongoing guidance" },
        { icon: Rocket, text: "Priority Support & Guidance" },
        { icon: Clock, text: "Instant Access + VIP Treatment" },
      ]
    }
  ];

  if (loading) {
    return (
      <section id="pricing-section" className="relative py-24 bg-black overflow-hidden">
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  return (
    <section id="pricing-section" className="relative py-12 sm:py-24 overflow-hidden">
      <CrumpledPaperBackground variant="light-gray" />

      <div className="relative z-10 container mx-auto px-3 sm:px-4 max-w-7xl">
        {/* Header section */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 glass-effect px-4 sm:px-6 py-2 sm:py-3 rounded-full mb-6 sm:mb-8">
            <Crown className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            <span className="text-xs sm:text-sm font-bold text-primary">CHOOSE YOUR LEVEL</span>
          </div>

          <h2 className="text-section mb-6 sm:mb-8 font-black px-2 text-gray-900">
            <span className="text-primary">SELECT YOUR</span><br />
            <span>BUNDLE</span>
          </h2>
        </div>

        {/* Guarantees - Simple Icons */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-8 z-30 px-2">
          {[
            { icon: Zap, text: 'Instant Access', desc: 'Start immediately' },
            { icon: Shield, text: '30-Day Guarantee', desc: 'Risk-free purchase' },
            { icon: Award, text: 'Lifetime Updates', desc: 'Always current' }
          ].map((guarantee, index) => (
            <div key={index} className="flex items-center gap-2 text-gray-600">
              <guarantee.icon className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm font-semibold">{guarantee.text}</span>
            </div>
          ))}
        </div>

        {/* Pricing Cards Grid */}
        <div className="relative grid md:grid-cols-3 gap-6 lg:gap-8 mb-12 z-10">
          {packages.map((pkg, index) => {
            const Icon = pkg.icon;
            return (
              <div 
                key={pkg.id}
                className={`relative ${
                  pkg.tier === 'diamond' ? 'md:scale-115' : 
                  pkg.tier === 'gold' ? 'md:scale-110' : 
                  'md:scale-100'
                } transition-all duration-500 hover:scale-105 cursor-pointer`}
              >
                <div className={`relative premium-card p-6 sm:p-8 rounded-2xl sm:rounded-3xl min-h-[680px] flex flex-col border-2 ${pkg.borderColor} shadow-xl ${
                  pkg.tier === 'diamond' ? 'shadow-2xl shadow-blue-400/30' : 
                  pkg.tier === 'gold' ? 'shadow-2xl shadow-yellow-500/20' : 
                  'shadow-lg shadow-gray-400/10'
                }`}>
                  {/* Badge */}
                  <div className={`inline-block bg-gradient-to-r ${pkg.badgeColor} px-4 py-1 rounded-full mb-4`}>
                    <span className="text-white text-xs font-bold uppercase tracking-wider">
                      {pkg.badge}
                    </span>
                  </div>

                  {/* Logo Icon */}
                  <div className="flex justify-center mb-6">
                    <div className="relative">
                      <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${pkg.badgeColor} flex items-center justify-center shadow-xl`}>
                        <Icon className="w-10 h-10 text-white drop-shadow-lg" />
                      </div>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 text-center mb-4">
                    {pkg.name}
                  </h3>

                  <p className="text-sm text-gray-600 mb-6 font-medium">
                    {pkg.description}
                  </p>

                  {/* Pricing */}
                  <div className="mb-6">
                   <div className="text-lg text-gray-500 line-through mb-1">
                      {pkg.regularPrice}
                    </div>
                    <div className={`text-3xl sm:text-4xl font-black mb-2 ${pkg.priceColor} ${
                      pkg.tier === 'diamond' ? 'animate-pulse' : 
                      pkg.tier === 'gold' ? 'drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]' : 
                      'drop-shadow-[0_0_8px_rgba(156,163,175,0.3)]'
                    }`}>
                      {pkg.price}
                    </div>
                    <div className="text-sm font-black text-gray-900 mb-2">
                      Save {pkg.savings}
                    </div>
                    <div className="inline-block px-3 py-1 rounded-full bg-green-500/20 border border-green-500/50">
                      <span className="text-green-600 text-xs font-black uppercase">One-Time • Lifetime</span>
                    </div>
                  </div>

                  {/* Features list */}
                  <div className="space-y-3 mb-6 flex-1">
                    {pkg.features.map((feature, idx) => (
                      <div 
                        key={idx}
                        className="flex items-start gap-3 text-sm"
                      >
                        <feature.icon className={`w-5 h-5 ${pkg.iconColor} flex-shrink-0 mt-0.5`} />
                        <span className="text-gray-700 font-medium">{feature.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button 
                    onClick={() => handleAddToCart(pkg.id)}
                    size="lg"
                    className={`w-full text-base sm:text-lg py-6 rounded-xl transition-all duration-300 ${pkg.buttonStyle} ${
                      pkg.tier === 'diamond' ? 'animate-[pulse_3s_ease-in-out_infinite]' : 
                      pkg.tier === 'gold' ? 'animate-[pulse_2s_ease-in-out_infinite]' : 
                      ''
                    }`}
                  >
                    <ShoppingCart className="w-5 h-5 mr-2" />
                    ADD TO CART
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default PricingOffer;
