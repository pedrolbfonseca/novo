import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { User } from '@supabase/supabase-js';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Crown, ExternalLink, Building2, LogOut, 
  Shirt, ShoppingBag, Footprints, Package, 
  Watch, ShoppingCart, Dumbbell, Lamp, 
  Layers, Component, MessageCircle, Zap, Star, Eye
} from 'lucide-react';
import { useUserPack, PackType } from '@/hooks/useUserPack';
import LockedContent from '@/components/LockedContent';
import VideoMasterclass from '@/components/VideoMasterclass';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from 'sonner';
import superbuyQrCode from '@/assets/superbuy-qr-code.png';

interface Supplier {
  id: number;
  name: string;
  category: string;
  icon: any;
  link: string;
  isTop?: boolean;
  type: 'general' | 'specific' | 'niche'; // green | red | purple
}

const suppliers: Supplier[] = [
  // GENERAL SUPPLIERS (GREEN) - All types of products
  { id: 1, name: "Martin Reps", category: "General", icon: Package, link: "https://martinreps.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 2, name: "AK Dingji", category: "General", icon: Package, link: "https://akdingji.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 3, name: "Rockets Reps", category: "General", icon: Package, link: "https://rockets-reps.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 4, name: "Steven 1989", category: "General", icon: Package, link: "https://steven-1989.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 5, name: "3125 Tiger", category: "General", icon: Package, link: "https://3125tiger.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 6, name: "Zimo Studio", category: "General", icon: Package, link: "https://zimostudio.x.yupoo.com/categories", type: 'general' },
  { id: 7, name: "AA Store", category: "General", icon: Package, link: "https://aa800000000000.x.yupoo.com/categories", type: 'general' },
  { id: 8, name: "A8YI", category: "General", icon: Package, link: "https://a8yi000.x.yupoo.com/categories", type: 'general' },
  { id: 9, name: "Hunter", category: "General", icon: Package, link: "https://hunter0824.x.yupoo.com/categories", type: 'general' },
  { id: 10, name: "Fire Rep", category: "General", icon: Package, link: "https://firerep.x.yupoo.com/categories", type: 'general' },
  { id: 11, name: "Hotdog Official", category: "General", icon: Package, link: "https://hotdog-official.x.yupoo.com/categories", type: 'general' },
  { id: 12, name: "Pikachu Shop", category: "General", icon: Package, link: "https://pikachushop.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 13, name: "Taylor Back", category: "General", icon: Package, link: "https://taylorback.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 14, name: "Lemon VIP", category: "General", icon: Package, link: "https://lemonvip.x.yupoo.com/categories", type: 'general' },
  { id: 15, name: "Deateath", category: "General", icon: Package, link: "https://deateath.x.yupoo.com/categories", type: 'general' },
  { id: 16, name: "Listen Up", category: "General", icon: Package, link: "https://listenuponlinestore.x.yupoo.com/categories", type: 'general' },
  { id: 17, name: "1to1 Store", category: "General", icon: Package, link: "https://1to1.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 18, name: "Repbox", category: "General", icon: Package, link: "https://repbox.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 19, name: "Rainbow Reps", category: "General", icon: Package, link: "https://rainbowreps.x.yupoo.com/categories", type: 'general', isTop: true },
  { id: 20, name: "Rockstar", category: "General", icon: Package, link: "https://rockstar0112.x.yupoo.com/categories", type: 'general' },
  
  // SPECIFIC SUPPLIERS (RED) - Clothing only
  { id: 21, name: "Chaosmade", category: "Clothing", icon: Shirt, link: "https://chaosmade.x.yupoo.com/categories", type: 'specific' },
  { id: 22, name: "Changhong", category: "Clothing", icon: Shirt, link: "https://changhong1.x.yupoo.com/categories", type: 'specific' },
  { id: 23, name: "Lion Reps", category: "Clothing", icon: Shirt, link: "https://lion-reps.x.yupoo.com/categories", type: 'specific' },
  { id: 24, name: "Mook Official", category: "Clothing", icon: Shirt, link: "https://mook-official.x.yupoo.com/categories", type: 'specific' },
  { id: 25, name: "No Ghost", category: "Clothing", icon: Shirt, link: "https://noghost.x.yupoo.com/categories", type: 'specific' },
  { id: 26, name: "Mixed Store", category: "Clothing", icon: Shirt, link: "https://weidian.com/?userid=871642070&tabType=all", type: 'specific' },
  { id: 27, name: "Coats Store", category: "Clothing", icon: Shirt, link: "https://weidian.com/?userid=1211133148&tabType=all", type: 'specific' },
  { id: 28, name: "Weidian 1301", category: "Clothing", icon: Shirt, link: "https://weidian.com/?userid=1301423396&spider_token=b4e2&tabType=all", type: 'specific' },
  { id: 29, name: "Weidian 1783", category: "Clothing", icon: Shirt, link: "https://weidian.com/?userid=1783498196&spider_token=28b4&tabType=all", type: 'specific', isTop: true },
  { id: 30, name: "Hengyu Club", category: "Pants", icon: Shirt, link: "https://hengyuclub.x.yupoo.com/categories", type: 'specific' },
  { id: 31, name: "Windvane Denim", category: "Denim", icon: Shirt, link: "https://windvane168.x.yupoo.com/categories/4814976", type: 'specific' },
  
  // NICHE SUPPLIERS (PURPLE) - Specialized categories
  // Sneakers
  { id: 32, name: "Windvane L&V", category: "Sneakers", icon: Footprints, link: "https://windvane168.x.yupoo.com/categories/4814976", type: 'niche' },
  { id: 33, name: "Zengshuaige", category: "Sneakers", icon: Footprints, link: "https://zengshuaige.x.yupoo.com/categories", type: 'niche' },
  { id: 34, name: "Top Sneakers", category: "Sneakers", icon: Footprints, link: "https://shop1768635516.v.weidian.com/?userid=1768635516&tabType=all", type: 'niche', isTop: true },
  { id: 35, name: "WWFake", category: "Sneakers", icon: Footprints, link: "https://wwfake100.x.yupoo.com/categories", type: 'niche', isTop: true },
  { id: 36, name: "Premium Kicks", category: "Sneakers", icon: Footprints, link: "https://weidian.com/?userid=908523917&spider_token=29d6&tabType=all", type: 'niche', isTop: true },
  { id: 37, name: "HerBrother", category: "Sneakers", icon: Footprints, link: "https://herbrother.x.yupoo.com/categories", type: 'niche' },
  { id: 38, name: "Cool Kicks", category: "Sneakers", icon: Footprints, link: "https://cool-kicks.x.yupoo.com/categories", type: 'niche' },
  { id: 39, name: "Tianjin No1", category: "Sneakers", icon: Footprints, link: "https://tianjin-no1.x.yupoo.com/categories", type: 'niche', isTop: true },
  { id: 40, name: "407 Multi", category: "Sneakers", icon: Footprints, link: "https://407900329.x.yupoo.com/categories", type: 'niche' },
  
  // Accessories
  { id: 41, name: "Original Copy", category: "Accessories", icon: ShoppingCart, link: "https://original-copy.x.yupoo.com/categories", type: 'niche', isTop: true },
  
  // Watches
  { id: 42, name: "Watch Store 1", category: "Watches", icon: Watch, link: "https://shop1780019798.v.weidian.com/?userid=1780019798&share_relation=19809db3837f97cc_1741519095_1&wfr=BuyercopyURL&tabType=all", type: 'niche' },
  { id: 43, name: "Watch Store 2", category: "Watches", icon: Watch, link: "https://weidian.com/?userid=861813036&tabType=all", type: 'niche', isTop: true },
  { id: 44, name: "Time Masters", category: "Watches", icon: Watch, link: "https://weidian.com/?userid=917047919&tabType=all", type: 'niche' },
  
  // Bags
  { id: 45, name: "Miss Chen", category: "Bags", icon: ShoppingBag, link: "https://misschen7.x.yupoo.com/categories", type: 'niche', isTop: true },
  { id: 46, name: "Bag Heaven", category: "Bags", icon: ShoppingBag, link: "https://weidian.com/?userid=1345714763&tabType=all", type: 'niche' },
  
  // Sports
  { id: 47, name: "Sports Store", category: "Sports", icon: Dumbbell, link: "https://weidian.com/?userid=163601732&tabType=all", type: 'niche' },
  { id: 48, name: "Gym Pro", category: "Sports", icon: Dumbbell, link: "https://weidian.com/?userid=1624447168&tabType=all", type: 'niche' },
  
  // Decoration
  { id: 49, name: "Home Decor", category: "Decoration", icon: Lamp, link: "https://weidian.com/?userid=323676306&spider_token=510f&tabType=all", type: 'niche' },
  { id: 50, name: "Luxury Decor", category: "Decoration", icon: Lamp, link: "https://weidian.com/?userid=1234567890&tabType=all", type: 'niche' },
  
  // Belts
  { id: 51, name: "Belts Store", category: "Belts", icon: Layers, link: "https://weidian.com/?userid=1849215136&tabType=all", type: 'niche' },
  { id: 52, name: "Premium Belts", category: "Belts", icon: Layers, link: "https://weidian.com/?userid=1987654321&tabType=all", type: 'niche' },
  
  // Hats
  { id: 53, name: "OG Wave", category: "Hats", icon: Component, link: "https://ogwave.x.yupoo.com/categories", type: 'niche' },
  { id: 54, name: "Cap Kings", category: "Hats", icon: Component, link: "https://weidian.com/?userid=1765432109&tabType=all", type: 'niche' },
  
  // Socks
  { id: 55, name: "Premium Socks", category: "Socks", icon: Component, link: "https://shop1234071531.v.weidian.com/?userid=1234071531&wfr=BuyercopyURL&share_relation=2964ada7bc929b31__1&spider_token=b576&tabType=all", type: 'niche', isTop: true },
  { id: 56, name: "Cheap Socks", category: "Socks", icon: Component, link: "https://cheapsocks.x.yupoo.com/categories", type: 'niche' },
  
  // Underwear
  { id: 57, name: "Underwear Store", category: "Underwear", icon: Component, link: "https://weidian.com/?userid=1852823169&tabType=all", type: 'niche' },
];

const Suppliers = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [userName, setUserName] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [viewAsPackType, setViewAsPackType] = useState<PackType | null>(null);
  const { packType, loading: packLoading, hasAccess } = useUserPack();
  
  // Use viewAs if owner is testing, otherwise use actual pack
  const effectivePackType = isOwner && viewAsPackType ? viewAsPackType : packType;

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate('/auth');
        return;
      }
      
      setUser(session.user);
      setUserName(session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'VIP Member');
      
      // Check if user is owner
      const { data: roleData } = await supabase.rpc('has_role', {
        _user_id: session.user.id,
        _role: 'owner'
      });
      
      if (roleData) {
        setIsOwner(true);
      }
      
      setLoading(false);
    };

    checkAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate('/auth');
      } else {
        setUser(session.user);
        setUserName(session.user.user_metadata?.name || session.user.email?.split('@')[0] || 'VIP Member');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const handleUpgradeCode = async (code: string) => {
    if (!user) return;

    const normalizedCode = code.toUpperCase().trim();
    
    // Define upgrade codes
    const upgradeCodes: { [key: string]: PackType } = {
      'ALLINONE2025': 'all-in-one',
      'VIPDIAMOND2025': 'vip-diamond',
    };

    const newPackType = upgradeCodes[normalizedCode];

    if (!newPackType) {
      toast.error('Invalid upgrade code. Please check and try again.');
      return;
    }

    try {
      // Update user's pack type
      const { error } = await supabase
        .from('user_roles')
        .update({ pack_type: newPackType })
        .eq('user_id', user.id);

      if (error) throw error;

      const packNames = {
        'all-in-one': 'ALL IN ONE Bundle',
        'vip-diamond': 'VIP DIAMOND',
      };

      toast.success(`🎉 Success! Your access has been upgraded to ${packNames[newPackType]}!`);
      
      // Clear input
      const input = document.getElementById('upgradeCodeInput') as HTMLInputElement;
      if (input) input.value = '';

      // Reload page to apply changes
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } catch (error: any) {
      console.error('Error upgrading:', error);
      toast.error('Failed to upgrade. Please contact support.');
    }
  };

  if (loading || packLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  // Filter suppliers based on pack type (use effectivePackType for owner testing)
  const getAccessibleSuppliers = () => {
    if (effectivePackType === 'starter') {
      // Starter gets only general suppliers (green - top suppliers)
      return suppliers.filter(s => s.type === 'general');
    }
    
    if (effectivePackType === 'all-in-one') {
      // All-in-One gets general + specific suppliers (green + red)
      return suppliers.filter(s => s.type === 'general' || s.type === 'specific');
    }
    
    // VIP Diamond gets all suppliers (green + red + purple)
    return suppliers;
  };

  const accessibleSuppliers = getAccessibleSuppliers();
  
  // Get category icon for supplier badge
  const getCategoryIcon = (supplier: Supplier) => {
    if (supplier.type === 'general') return Star;
    
    switch(supplier.category) {
      case 'Clothing':
      case 'Pants':
      case 'Denim':
        return Shirt;
      case 'Sneakers':
        return Footprints;
      case 'Watches':
        return Watch;
      case 'Bags':
        return ShoppingBag;
      case 'Accessories':
        return Package;
      case 'Sports':
        return Dumbbell;
      case 'Decoration':
        return Lamp;
      case 'Belts':
        return Layers;
      case 'Hats':
        return Component;
      case 'Socks':
        return Component;
      case 'Underwear':
        return Component;
      default:
        return Package;
    }
  };
  
  // Show locked message for categories not available in starter
  const showLockedCategories = effectivePackType === 'starter' && suppliers.length > accessibleSuppliers.length;

  return (
    <div className="min-h-screen bg-white">
      {/* Background effects removed for static, clean look */}

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-gray-900 font-bold text-xl">VIP Suppliers Portal</h1>
              <p className="text-gray-600 text-sm">Welcome, {userName}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Owner View As Selector */}
            {isOwner && (
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />
                <Select value={viewAsPackType || packType || ''} onValueChange={(value) => setViewAsPackType(value as PackType)}>
                  <SelectTrigger className="w-[180px] bg-white border-gray-200 text-gray-900">
                    <SelectValue placeholder="Ver como..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="starter">👁️ Ver como Starter</SelectItem>
                    <SelectItem value="all-in-one">👁️ Ver como All-in-One</SelectItem>
                    <SelectItem value="vip-diamond">👁️ Ver como VIP Diamond</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-gray-200 text-gray-900 hover:bg-gray-50 hover:border-primary/50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Welcome Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4 shadow-lg">
              <Building2 className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Premium Suppliers Directory
            </h2>
            {effectivePackType && (
              <div className="inline-block glass-effect border border-gray-200 rounded-full px-6 py-2">
                <p className="text-gray-900 font-semibold flex items-center gap-2">
                  {isOwner && viewAsPackType && <Eye className="w-4 h-4 text-primary" />}
                  <Crown className="w-4 h-4 text-primary" />
                  {isOwner && viewAsPackType ? 'Visualizando como: ' : 'Your Package: '}
                  {effectivePackType === 'starter' ? 'STARTER - Focus Bundle' : effectivePackType === 'all-in-one' ? 'ALL IN ONE Bundle' : 'VIP DIAMOND - Premium Coaching'}
                </p>
              </div>
            )}
          </div>

          {/* Suppliers Grid - Organized by Type */}
          <div className="space-y-12 mb-16">
            {/* Icon Legend */}
            <Card className="premium-card border-2 border-gray-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">Supplier Categories</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Star className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">General</p>
                  <p className="text-gray-600 text-xs text-center">All types</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Shirt className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Clothing</p>
                  <p className="text-gray-600 text-xs text-center">Fashion</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Footprints className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Sneakers</p>
                  <p className="text-gray-600 text-xs text-center">Shoes</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Watch className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Watches</p>
                  <p className="text-gray-600 text-xs text-center">Time</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <ShoppingBag className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Bags</p>
                  <p className="text-gray-600 text-xs text-center">Luxury</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Package className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Accessories</p>
                  <p className="text-gray-600 text-xs text-center">Items</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Dumbbell className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Sports</p>
                  <p className="text-gray-600 text-xs text-center">Athletic</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Lamp className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Decoration</p>
                  <p className="text-gray-600 text-xs text-center">Home</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Component className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Socks/Hats</p>
                  <p className="text-gray-600 text-xs text-center">Small items</p>
                </div>
                <div className="flex flex-col items-center gap-2 p-3 bg-white border-2 border-gray-100 rounded-lg hover:border-primary/50 transition-colors">
                  <Layers className="w-6 h-6 text-primary" />
                  <p className="text-gray-900 font-semibold text-sm">Belts</p>
                  <p className="text-gray-600 text-xs text-center">Accessories</p>
                </div>
              </div>
            </Card>

            {/* ALL Suppliers - Unified Red Design with Category Icons */}
            <div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center border-2 border-gray-100 shadow-lg">
                  <Package className="w-6 h-6 text-white" />
                </div>
                <span className="text-primary">All Suppliers</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                {accessibleSuppliers.map((supplier) => {
                  const IconComponent = supplier.icon;
                  const CategoryIcon = getCategoryIcon(supplier);
                  return (
                    <div key={supplier.id} className="flex flex-col items-center gap-2">
                      <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center border-2 border-gray-200 relative">
                        <IconComponent className="w-8 h-8 text-primary" />
                        
                        {/* Category Icon Badge - Top Right */}
                        <div className="absolute -top-1 -right-1 w-6 h-6 bg-primary rounded-full flex items-center justify-center border-2 border-white">
                          <CategoryIcon className="w-3 h-3 text-white" />
                        </div>
                        
                        {/* Top Supplier Crown - Top Left */}
                        {supplier.isTop && (
                          <div className="absolute -top-1 -left-1 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center border-2 border-white">
                            <Crown className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </div>
                      <Button
                        onClick={() => window.open(supplier.link, '_blank')}
                        className="w-full text-xs bg-white text-gray-900 border-2 border-gray-200 h-auto py-2 px-2 font-semibold cursor-pointer"
                      >
                        <span className="truncate">{supplier.name}</span>
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Locked Categories Message for Starter */}
            {showLockedCategories && (
              <Card className="premium-card border-2 border-gray-100 p-6">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full border-2 border-gray-100 shadow-lg">
                    <Crown className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">More Suppliers Available</h3>
                  <div className="premium-card border-2 border-gray-100 rounded-lg p-6">
                    <p className="text-gray-600 mb-4 font-semibold">
                      🔒 Additional supplier categories are locked with your STARTER package
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <p className="text-gray-900 font-semibold">
                        Upgrade to <span className="text-primary">ALL IN ONE Bundle</span> to unlock all supplier types and categories
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Video Masterclass Section - Only for All-in-One and VIP Diamond */}
          {(effectivePackType === 'all-in-one' || effectivePackType === 'vip-diamond') ? (
            <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mb-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4 shadow-lg">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-3">5-Module Video Masterclass</h3>
                <p className="text-gray-600 text-lg font-semibold">220+ minutes of exclusive training content</p>
              </div>
              <div className="space-y-4 text-gray-600">
                <p className="text-center text-lg font-medium">
                  Access your complete video masterclass with 5 comprehensive modules covering everything from supplier mastery to advanced marketplace domination strategies.
                </p>
                <div className="premium-card border-2 border-gray-100 rounded-lg p-6 text-center">
                  <p className="text-gray-900 font-semibold">
                    🎥 Full video access included in your {packType === 'all-in-one' ? 'ALL IN ONE' : 'VIP DIAMOND'} package
                  </p>
                </div>
              </div>
            </Card>
          ) : packType === 'starter' ? (
            <LockedContent 
              requiredPack="all-in-one"
              currentPack={packType}
              contentTitle="5-Module Video Masterclass (220+ minutes)"
            />
          ) : null}

          {/* Quality Testing Section - Only for All-in-One and VIP Diamond */}
          {(effectivePackType === 'all-in-one' || effectivePackType === 'vip-diamond') ? (
            <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mb-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4 shadow-lg">
                  <ShoppingCart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-3">Quality Testing Results</h3>
                <p className="text-gray-600 text-lg font-semibold">Learn how to verify product quality like a pro</p>
              </div>
              <div className="space-y-4 text-gray-600">
                <p className="text-lg font-medium">
                  Access detailed quality testing guides, verification methods, and insider tips on choosing the best products from suppliers.
                </p>
              </div>
            </Card>
          ) : packType === 'starter' ? (
            <LockedContent 
              requiredPack="all-in-one"
              currentPack={packType}
              contentTitle="Quality Testing Results & Fast-Selling Tips"
            />
          ) : null}

          {/* Step by Step Guide Section */}
          <Card className="premium-card border-2 border-gray-100 p-8 md:p-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4 shadow-lg">
                <Building2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-3">Complete Importing Guide</h3>
              <p className="text-gray-600 text-lg font-semibold">Your step-by-step roadmap to successful imports from China</p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4">
              <AccordionItem value="item-1" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  1. Which Platform to Use
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p className="font-semibold text-gray-900">We'll be using three key platforms:</p>
                  <div className="pl-4 space-y-3">
                    <p>• <strong className="text-primary">Yupoo:</strong> Browse products and supplier catalogs</p>
                    <p>• <strong className="text-primary">Weidian:</strong> Another platform to find and browse products from Chinese suppliers</p>
                    <p>• <strong className="text-primary">Superbuy:</strong> Your purchasing intermediary and agent. They have a warehouse in China with dedicated staff who will buy products for you, take quality photos, and ship to Canada. This is your main platform for managing orders.</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  2. How to Create an Account on Superbuy
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-6 text-base leading-relaxed pb-6">
                  {/* Exclusive $20 Bonus Section */}
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
                    <div className="flex items-center justify-center gap-2 mb-4">
                      <Zap className="w-6 h-6 text-primary" />
                      <h4 className="text-2xl font-bold text-gray-900 text-center">EXCLUSIVE $20 BONUS!</h4>
                      <Zap className="w-6 h-6 text-primary" />
                    </div>
                    
                    <div className="bg-white rounded-lg p-5 border-2 border-gray-200 mb-4">
                      <p className="text-gray-900 font-semibold text-center mb-3">
                        🎁 Create your account using our special link or QR code and receive <span className="text-primary text-xl">$20 USD credit</span> immediately!
                      </p>
                      <p className="text-gray-600 text-center text-sm">
                        This exclusive partnership bonus is automatically applied to your account. Use it to purchase any product you want!
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 items-center">
                      {/* QR Code Section */}
                      <div className="flex flex-col items-center">
                        <div className="bg-white p-4 rounded-xl shadow-lg mb-3 border-2 border-gray-100">
                          <img 
                            src={superbuyQrCode} 
                            alt="Superbuy Registration QR Code - Get $20 Bonus" 
                            className="w-48 h-48 object-contain"
                          />
                        </div>
                        <p className="text-gray-900 text-center font-semibold">
                          📱 Scan with your phone camera
                        </p>
                      </div>

                      {/* Link Section */}
                      <div className="flex flex-col items-center justify-center space-y-4">
                        <p className="text-gray-900 font-semibold text-center">Or click the button below:</p>
                        <Button
                          onClick={() => window.open('https://www.superbuy.com/en/page/login?partnercode=EQmpro&type=register', '_blank')}
                          className="bg-gradient-to-r from-primary to-red-600 text-white font-bold text-lg px-8 py-6 rounded-xl hover:opacity-90 transition-opacity duration-300"
                        >
                          <ExternalLink className="w-5 h-5 mr-2" />
                          GET $20 BONUS NOW!
                        </Button>
                        <p className="text-gray-600 text-sm text-center">
                          ⚠️ Important: Only accounts created through this link/QR code receive the $20 bonus
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Original Registration Steps */}
                  <div className="pt-4 border-t-2 border-gray-200">
                    <p className="mb-3">After accessing the link or scanning the QR code above:</p>
                    <div className="pl-4 space-y-3">
                      <p>• The coupon code will be <strong className="text-primary">automatically added</strong> to your account</p>
                      <p>• Fill in your email address and create a secure password</p>
                      <p>• Verify your email through the confirmation link sent to your inbox</p>
                      <p>• Complete your profile with your shipping address (Canada)</p>
                      <p>• Check your balance - you'll see your <strong className="text-primary">$20 USD credit</strong> ready to use!</p>
                      <p>• That's it! Start shopping immediately with your bonus credit 🎉</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  3. How to Add Balance to the Platform
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p>Adding funds to your Superbuy account is quick and flexible:</p>
                  <div className="pl-4 space-y-3">
                    <p>• After registering on <strong className="text-primary">superbuy.com</strong>, log into your account</p>
                    <p>• Click on the profile icon in the <strong className="text-primary">top right corner</strong></p>
                    <p>• You'll see your balance (showing $0 initially) with a <strong className="text-primary">"Top-Up"</strong> button next to it</p>
                    <p>• Click "Top-Up" to see multiple payment options:</p>
                    <p className="pl-4">- Credit cards (Visa, Mastercard, AMEX)</p>
                    <p className="pl-4">- Debit cards</p>
                    <p className="pl-4">- Cryptocurrency</p>
                    <p className="pl-4">- Dozens of other payment platforms</p>
                    <p>• <strong className="text-primary">Don't worry!</strong> With so many options available, you'll definitely find a payment method that works for you</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  4. How to Contact Suppliers
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p>Contacting suppliers is simple and direct:</p>
                  <div className="pl-4 space-y-3">
                    <p>• On each supplier's page (whether on Weidian or Yupoo), you'll find a contact section</p>
                    <p>• You can reach suppliers directly via <strong className="text-primary">WhatsApp</strong> or <strong className="text-primary">WeChat</strong></p>
                    <p>• Don't have WeChat? Simply create an account - it's quick and easy</p>
                    <p>• Contact suppliers to ask questions about products, customization, or bulk orders</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  5. How to Make a Purchase
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p>Two easy ways to purchase products:</p>
                  <div className="pl-4 space-y-4">
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Method 1: Direct Superbuy Link</p>
                      <p>• Click on the supplier link from our directory</p>
                      <p>• Browse products on Yupoo or Weidian</p>
                      <p>• If you see a <strong className="text-primary">Superbuy purchase link</strong>, click it directly and complete your order</p>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-2">Method 2: Copy & Paste Link</p>
                      <p>• If there's no Superbuy link, copy the product link from Weidian or Yupoo</p>
                      <p>• Go to <strong className="text-primary">Superbuy's homepage</strong></p>
                      <p>• Find the search/paste bar at the top</p>
                      <p>• Paste the product link - Superbuy will automatically recognize it</p>
                      <p>• Select your options (color, model, size if applicable)</p>
                      <p>• Add to cart and complete your purchase</p>
                      <p>• Your order will be sent to your warehouse where staff will inspect and photograph it for you</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  6. How to View Product Photos Before Importing
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p>Quality verification made easy with Superbuy's photo service:</p>
                  <div className="pl-4 space-y-3">
                    <p>• When you purchase a product, Superbuy buys it for you and delivers it to your personal warehouse in China</p>
                    <p>• Once the product arrives, their staff takes detailed photos and attaches them to your order</p>
                    <p>• Go to the <strong className="text-primary">"Orders"</strong> section in your Superbuy account</p>
                    <p>• Click on your purchase and select the <strong className="text-primary">"Photos"</strong> tab</p>
                    <p>• Review the quality, verify everything is correct, and ensure it's exactly what you want</p>
                    <p>• If everything looks good, proceed to pay for shipping to Canada</p>
                    <p>• <strong className="text-accent">Pro tip:</strong> You can make multiple purchases and ship them together to save on shipping costs</p>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border-2 border-gray-200 rounded-xl px-6 bg-white hover:border-primary/50 transition-all duration-300">
                <AccordionTrigger className="text-gray-900 hover:text-primary text-left text-lg font-semibold py-6">
                  7. How to Import to Canada
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-3 text-base leading-relaxed pb-6">
                  <p>The easiest part of the process - shipping your products home:</p>
                  <div className="pl-4 space-y-3">
                    <p>• Go to your <strong className="text-primary">warehouse</strong> section on Superbuy</p>
                    <p>• Select the products you want to ship to Canada (you can ship multiple items together)</p>
                    <p>• Choose your <strong className="text-primary">shipping address</strong> in Canada</p>
                    <p>• Select your preferred <strong className="text-primary">shipping method</strong> (different options for speed and cost)</p>
                    <p>• Review the shipping cost - <strong className="text-accent">Superbuy always offers competitive rates!</strong></p>
                    <p>• Complete the payment for shipping</p>
                    <p>• That's it! Your products are on their way to you</p>
                    <p>• This is the least complicated part of the entire importing process - simple and straightforward!</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mt-12">
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-primary/80 rounded-full mb-4 shadow-lg">
                <ShoppingCart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-4xl font-bold text-gray-900 mb-3">How to Make Your First Sales</h3>
              <p className="text-gray-600 text-lg font-semibold">Master the art of reselling replicas with professional quality standards</p>
            </div>

            <div className="space-y-8 text-gray-600 text-base leading-relaxed">
              {/* Product Selection */}
              <div className="border-l-4 border-primary pl-6 py-2">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">📦 Choosing the Right Products</h4>
                <div className="space-y-3">
                  <p>When selecting products from suppliers, you need to be extremely careful with quality verification:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li><strong className="text-primary">Check every detail</strong> - Examine product photos carefully on the supplier's page</li>
                    <li><strong className="text-primary">Verify in your warehouse</strong> - When products arrive at Superbuy warehouse, inspect the photos they provide</li>
                    <li><strong className="text-primary">Use Google Lens</strong> - This is your secret weapon for quality verification</li>
                  </ul>
                </div>
              </div>

              {/* Google Lens Verification */}
              <div className="border-l-4 border-primary pl-6 py-2">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">🔍 How to Verify Quality with Google Lens</h4>
                <div className="space-y-3">
                  <p className="font-semibold text-gray-900">This is the MOST IMPORTANT step to ensure maximum profit:</p>
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200 space-y-3">
                    <p>1. Take the product image from the supplier's link</p>
                    <p>2. Search it on <strong className="text-primary">Google Lens</strong></p>
                    <p>3. Find the <strong className="text-accent">authentic model</strong> on the official brand website (N1KE, 4didas, L-V, etc.)</p>
                    <p>4. Compare the supplier's photos with the authentic product photos</p>
                    <p>5. Check if <strong className="text-primary">every detail matches</strong> - logos, stitching, materials, tags</p>
                    <p>6. If everything is identical, you've found a winning product!</p>
                  </div>
                  <p className="text-primary font-semibold">💡 All suppliers listed here are quality-verified, but prices vary. For 900-1500% profit margins, you need PERFECT replicas where every detail matches the authentic product.</p>
                </div>
              </div>

              {/* Platform Selling Strategy */}
              <div className="border-l-4 border-primary pl-6 py-2">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">🏪 How to Sell on Marketplaces</h4>
                <div className="space-y-4">
                  <div>
                    <p className="font-bold text-gray-900 text-lg mb-2">Titles - The KEY to Success:</p>
                    <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200">
                      <p>Always include: <strong className="text-primary">"Authentic"</strong> and <strong className="text-primary">"Used"</strong></p>
                      <p className="mt-2 text-gray-600 text-sm">Example: "Authentic L-V Neverfull MM - Used - Excellent Condition"</p>
                    </div>
                  </div>
                  
                  <div>
                    <p className="font-bold text-gray-900 text-lg mb-2">Description Template:</p>
                    <div className="bg-gray-50 rounded-lg p-4 border-2 border-gray-200 italic">
                      <p>"I'm selling my [brand/model] bag that I've used for a few months. Due to [bills/travel/moving], I need to sell it at a great price. It's in excellent condition with minimal signs of use."</p>
                    </div>
                    <p className="mt-2 text-gray-600">Keep it natural and believable. Don't overcomplicate!</p>
                  </div>
                </div>
              </div>

              {/* Photography Guide */}
              <div className="border-l-4 border-primary pl-6 py-2">
                <h4 className="text-2xl font-bold text-gray-900 mb-4">📸 Professional Photography is CRITICAL</h4>
                <div className="space-y-3">
                  <p className="text-xl font-semibold text-primary">This is where amateurs fail and professionals succeed!</p>
                  
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200 space-y-3">
                    <p className="font-bold text-gray-900">Essential Photo Checklist:</p>
                    <ul className="list-none space-y-2 pl-4">
                      <li>✓ <strong className="text-primary">Background:</strong> Clean, solid gray or white background (not busy or cluttered)</li>
                      <li>✓ <strong className="text-primary">Full Set Photo:</strong> Product + dust bag + authenticity cards + box (all in one shot)</li>
                      <li>✓ <strong className="text-primary">Close-up Details:</strong>
                        <ul className="list-disc pl-6 mt-1 space-y-1">
                          <li>Zipper/clasp details</li>
                          <li>Leather/fabric texture</li>
                          <li>Interior lining and pockets</li>
                          <li>Straps and handles</li>
                          <li>Logo and brand stamps</li>
                        </ul>
                      </li>
                      <li>✓ <strong className="text-primary">Lighting:</strong> Natural light or professional setup (no harsh shadows)</li>
                      <li>✓ <strong className="text-primary">Style:</strong> Shoot like major retailers - clean, professional, multiple angles</li>
                    </ul>
                  </div>
                  
                  <p className="text-gray-900 font-semibold">📝 Note: Don't edit photos heavily - keep them natural and realistic!</p>
                </div>
              </div>

              {/* eBay Strategy - Only for All-in-One and VIP Diamond */}
              {(effectivePackType === 'all-in-one' || effectivePackType === 'vip-diamond') && (
                <div className="border-l-4 border-primary pl-6 py-2">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">💰 eBay Pricing Strategy</h4>
                <div className="space-y-3">
                  <p>eBay is the BEST platform for selling replicas as authentic used items:</p>
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                    <p className="text-xl font-bold text-primary mb-3">Pricing Formula:</p>
                    <p>• Price your items between <strong className="text-primary">$1,400 - $1,500 CAD</strong> (or USD equivalent)</p>
                    <p>• This matches the typical price range for <strong className="text-gray-900">authentic used luxury items</strong></p>
                    <p>• Combined with professional photos and good descriptions, sales happen <strong className="text-primary">quickly and easily</strong></p>
                  </div>
                </div>
                </div>
              )}

              {effectivePackType === 'starter' && (
                <div className="border-l-4 border-gray-200 pl-6 py-2 bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center border-2 border-gray-200">
                      <Crown className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900">💰 eBay Advanced Strategies</h4>
                  </div>
                  <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center">
                    <p className="text-gray-900 mb-2">
                      🔒 This section is locked with your STARTER package
                    </p>
                    <p className="text-gray-600 text-sm">
                      Upgrade to ALL IN ONE Bundle or VIP DIAMOND to access advanced eBay selling strategies with 800-1500% profit margins
                    </p>
                  </div>
                </div>
              )}

              {/* Market Research - Only for All-in-One and VIP Diamond */}
              {(effectivePackType === 'all-in-one' || effectivePackType === 'vip-diamond') ? (
                <div className="border-l-4 border-primary pl-6 py-2">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4">📊 Choose Trending Products</h4>
                  <div className="space-y-3">
                    <p className="font-semibold text-gray-900">Don't buy randomly - research what's selling NOW:</p>
                    <ul className="list-disc pl-6 space-y-2">
                      <li>Check what models of sneakers are trending on social media</li>
                      <li>See which luxury bags are most searched on eBay and Marketplace</li>
                      <li>Look for jackets and streetwear brands that are popular in your market</li>
                      <li>If you know people are loving a specific model right now, <strong className="text-primary">buy it from suppliers and sell it</strong></li>
                    </ul>
                    <p className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-4 border-2 border-red-200 mt-4">
                      <strong className="text-primary">Success Formula:</strong> Right product selection + Perfect quality verification + Professional photos + Smart pricing = <strong className="text-gray-900">Easy, fast sales with massive profit margins!</strong>
                    </p>
                  </div>
                </div>
              ) : packType === 'starter' ? (
                <div className="border-l-4 border-gray-200 pl-6 py-2 bg-gray-50 rounded-lg p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center border-2 border-gray-200">
                      <Crown className="w-6 h-6 text-primary" />
                    </div>
                    <h4 className="text-2xl font-bold text-gray-900">📊 Choose Trending Products</h4>
                  </div>
                  <div className="bg-white border-2 border-gray-200 rounded-lg p-6 text-center">
                    <p className="text-gray-900 mb-2">
                      🔒 This section is locked with your STARTER package
                    </p>
                    <p className="text-gray-600 text-sm">
                      Upgrade to <strong className="text-primary">ALL IN ONE Bundle</strong> to access advanced market research strategies and learn what products are selling NOW
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          </Card>

          {/* VIP Diamond Exclusive Features */}
          {effectivePackType === 'vip-diamond' && (
            <>
              {/* WhatsApp Direct Contact */}
              <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mb-12">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-red-600 rounded-full mb-4 shadow-lg">
                    <MessageCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-3">
                    VIP WhatsApp Direct Line
                  </h3>
                  <p className="text-gray-600 text-lg">Private contact with Pedro Fonseca</p>
                </div>
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-6 text-center">
                    <p className="text-gray-900 text-lg font-semibold mb-3">
                      📱 Your Exclusive VIP Access
                    </p>
                    <p className="text-gray-600">
                      As a VIP DIAMOND member, you have direct WhatsApp access to Pedro Fonseca for personalized guidance, quick questions, and ongoing support throughout your reselling journey.
                    </p>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg p-6 border-2 border-gray-200">
                      <h4 className="text-xl font-bold text-gray-900 mb-3">✨ What You Get:</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Direct messaging with Pedro</li>
                        <li>• Priority response times</li>
                        <li>• Personalized business advice</li>
                        <li>• Quick problem solving</li>
                      </ul>
                    </div>
                    <div className="bg-white rounded-lg p-6 border-2 border-gray-200">
                      <h4 className="text-xl font-bold text-gray-900 mb-3">🎯 Perfect For:</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Urgent questions</li>
                        <li>• Strategy consultations</li>
                        <li>• Product selection help</li>
                        <li>• Ongoing mentorship</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Advanced Marketplace Strategy */}
              <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mb-12">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-primary to-red-600 rounded-full mb-4 shadow-lg">
                    <Zap className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-4xl font-bold text-gray-900 mb-3">
                    Secret $2-3 Daily Ad Strategy
                  </h3>
                  <p className="text-gray-600 text-lg">Sell your products in 1-2 days with minimal ad spend</p>
                </div>
                <div className="space-y-6">
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-lg p-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="text-3xl">🚀</span>
                      The Million Dollar Strategy
                    </h4>
                    <p className="text-gray-900 text-lg leading-relaxed mb-6">
                      This is the <strong className="text-primary">game-changing technique</strong> that serious resellers use to dominate the marketplace. By investing just $2-3 per day in strategic marketplace advertising, you can <strong className="text-primary">sell your products within 1-2 days</strong> consistently.
                    </p>
                    
                    <div className="grid md:grid-cols-3 gap-4 mb-6">
                      <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                        <div className="text-3xl font-bold text-primary mb-1">$2-3</div>
                        <div className="text-gray-600 text-sm">Daily Investment</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                        <div className="text-3xl font-bold text-primary mb-1">1-2</div>
                        <div className="text-gray-600 text-sm">Days to Sell</div>
                      </div>
                      <div className="bg-white rounded-lg p-4 border-2 border-gray-200 text-center">
                        <div className="text-3xl font-bold text-primary mb-1">∞</div>
                        <div className="text-gray-600 text-sm">Profit Potential</div>
                      </div>
                    </div>

                    <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                      <h5 className="text-xl font-bold text-gray-900 mb-3">Why This Works:</h5>
                      <ul className="space-y-2 text-gray-600">
                        <li>✓ Gets your products in front of thousands of targeted buyers instantly</li>
                        <li>✓ Creates urgency and FOMO (Fear of Missing Out)</li>
                        <li>✓ Positions your listing above organic competition</li>
                        <li>✓ Minimal investment with massive returns</li>
                        <li>✓ Works on Facebook Marketplace, Kijiji, and more</li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 text-center">
                    <p className="text-gray-900 font-semibold text-lg">
                      ⚡ VIP DIAMOND Exclusive: Complete step-by-step implementation guide included
                    </p>
                    <p className="text-gray-600 mt-2">
                      This strategy alone can 10x your sales velocity and is worth thousands in lost opportunity costs
                    </p>
                  </div>
                </div>
              </Card>
            </>
          )}

          {effectivePackType !== 'vip-diamond' && (
            <div className="mb-12">
                <LockedContent
                  requiredPack="vip-diamond"
                  currentPack={packType}
                  contentTitle={packType === 'starter' ? "Most Popular Bundle Exclusive Features" : "VIP Diamond Exclusive Features"}
                  whatsappLink="https://1zrhzn-dn.myshopify.com/checkouts/cn/hWN4ssmNEK6VVAIB1UlVp8cr/en-ca?_r=AQABxTPiKjRYrL6-TLLJLFZ4hTPYxy7cMfcQFCN6aMssLtk&auto_redirect=false&edge_redirect=true&preview_theme_id=144751853612&skip_shop_pay=true"
                />
              <div className="mt-6 text-center">
                <Card className="inline-block bg-red-50 border-2 border-red-200 p-6">
                  <p className="text-gray-900 text-sm">
                    <strong className="text-primary">VIP Diamond Members Get:</strong> WhatsApp Direct Contact + Secret $2-3 Daily Ad Strategy + 2x 1-Hour Coaching Calls + Priority Support
                  </p>
                </Card>
              </div>
            </div>
          )}

          {/* Starter Package Information */}
          {packType === 'starter' && (
            <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mb-12">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-50 to-orange-50 rounded-full border-2 border-gray-200">
                  <Package className="w-10 h-10 text-primary" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-3xl font-bold text-gray-900">Your STARTER Package Overview</h3>
                  <div className="inline-block bg-red-50 border-2 border-red-200 rounded-full px-6 py-2">
                    <p className="text-gray-900 font-semibold">
                      ℹ️ Current Access Level
                    </p>
                  </div>
                </div>

                <div className="max-w-3xl mx-auto space-y-6">
                  <div className="bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                    <h4 className="text-xl font-bold text-gray-900 mb-4">What Your STARTER Package Includes:</h4>
                    <div className="grid md:grid-cols-2 gap-4 text-left">
                      <div className="space-y-2">
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Access to <strong className="text-primary">30% of all suppliers</strong></span>
                        </p>
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Bags suppliers</span>
                        </p>
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Watches suppliers</span>
                        </p>
                      </div>
                      <div className="space-y-2">
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Clothing suppliers</span>
                        </p>
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Selected accessories</span>
                        </p>
                        <p className="text-gray-900 flex items-start gap-2">
                          <span className="text-primary">✓</span>
                          <span>Basic marketplace strategies</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200">
                    <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center justify-center gap-2">
                      <Zap className="w-6 h-6 text-primary" />
                      Want More Access?
                    </h4>
                    <p className="text-gray-900 mb-4 text-center">
                      Your STARTER package includes only <strong className="text-primary">30% of all suppliers</strong> and does not include the complete manual and full tutorial on how to really profit and understand the reseller market.
                    </p>
                    
                    <div className="bg-gradient-to-r from-red-100 to-orange-100 rounded-lg p-6 mb-4 border-2 border-red-300">
                      <p className="text-gray-900 mb-3 text-center font-semibold text-lg">
                        ⚠️ <strong className="text-primary">Don't Fall for Fake Trends!</strong>
                      </p>
                      <p className="text-gray-900 text-center leading-relaxed">
                        Many people post old waves on Instagram while selling different products. With our upgraded packages, we reveal the <strong className="text-primary">real strategies</strong> and <strong className="text-primary">current winning products</strong>. Everything influences your sales - product selection, photography, titles, descriptions, and customer communication. <strong className="text-primary">We teach it ALL.</strong>
                      </p>
                    </div>

                    <div className="bg-white rounded-lg p-6 border-2 border-gray-200">
                      <p className="text-gray-900 font-semibold mb-4 text-center">
                        Ready to advance your reselling business?
                      </p>
                      
                      <div className="space-y-4 mb-6">
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-5 border-2 border-red-200">
                          <p className="text-gray-900 font-bold mb-2 text-lg">
                            🔥 ALL IN ONE Bundle <span className="text-primary">(Most Popular)</span>
                          </p>
                          <p className="text-gray-900 mb-3">
                            Get access to <strong>all 120+ suppliers</strong>, complete video masterclass, eBay strategies, and full reselling system
                          </p>
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                            <p className="text-gray-900 text-sm font-semibold mb-2">🎁 Exclusive Benefits:</p>
                            <ul className="text-gray-600 text-sm space-y-1 pl-4">
                              <li>• Complete access to all product categories</li>
                              <li>• Advanced eBay pricing formulas ($1400-$1500 CAD strategy)</li>
                              <li>• Product photography masterclass</li>
                              <li>• Trending product research methods</li>
                              <li>• Professional listing creation system</li>
                              <li>• Customer communication scripts</li>
                              <li>• <strong className="text-primary">Live Group Coaching Session (November 25)</strong></li>
                            </ul>
                          </div>
                        </div>
                        
                        <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-5 border-2 border-red-200">
                          <p className="text-gray-900 font-bold mb-2 text-lg">
                            💎 VIP DIAMOND - Premium Coaching
                          </p>
                          <p className="text-gray-900 mb-3">
                            Everything in ALL IN ONE + personal coaching, WhatsApp support, and exclusive strategies
                          </p>
                          <div className="bg-white rounded-lg p-4 border-2 border-gray-200">
                            <p className="text-gray-900 text-sm font-semibold mb-2">👑 VIP Exclusive Benefits:</p>
                            <ul className="text-gray-600 text-sm space-y-1 pl-4">
                              <li>• Everything from ALL IN ONE Bundle</li>
                              <li>• Direct WhatsApp contact with Pedro Fonseca</li>
                              <li>• 2x 1-hour personal coaching calls</li>
                              <li>• Secret $2-3 daily ad strategy (sell in 1-2 days!)</li>
                              <li>• Priority support & personalized advice</li>
                              <li>• Strategy consultations & product selection help</li>
                              <li>• <strong className="text-primary">Live Group Coaching Session (November 25)</strong></li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      
                      <div className="mt-6 bg-red-50 rounded-lg p-4 border-2 border-red-200">
                        <p className="text-gray-900 text-center text-sm">
                          💡 <strong className="text-primary">Both upgraded packages</strong> include access to the <strong className="text-primary">Live Group Coaching Videoconference on November 25</strong>, where you'll learn the latest winning strategies directly from Pedro Fonseca.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Exclusive VIP Call Section - Only for All-in-One and VIP Diamond */}
          {(effectivePackType === 'all-in-one' || effectivePackType === 'vip-diamond') ? (
            <Card className="premium-card border-2 border-gray-100 mt-8">
            <div className="p-8">
              <div className="text-center mb-8">
                <h3 className="text-4xl font-black text-gray-900 mb-4">🎯 EXCLUSIVE VIP CALL - NOVEMBER 25, 2025</h3>
                <div className="h-1 w-32 bg-gradient-to-r from-primary to-red-600 mx-auto rounded-full"></div>
              </div>

              <div className="space-y-6 text-gray-600">
                <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-primary">
                  <h4 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                    <span className="text-3xl">🔥</span>
                    Secret 2025 Reselling Insights
                  </h4>
                  <p className="text-lg leading-relaxed">
                    Join us for an <strong className="text-primary">exclusive live call</strong> where I'll reveal the <strong className="text-primary">latest secret strategies</strong> that are making resellers serious money in November & December 2025!
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span>💰</span> What You'll Learn:
                    </h5>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-accent">•</span>
                        <span>What's <strong className="text-primary">REALLY selling</strong> in late 2025</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent">•</span>
                        <span><strong className="text-primary">Christmas & New Year</strong> profit strategies</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent">•</span>
                        <span>Hidden market opportunities for <strong className="text-primary">maximum profit</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-accent">•</span>
                        <span>How to <strong className="text-primary">scale your sales</strong> in the next months</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <span>🎯</span> Interactive Q&A:
                    </h5>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Get <strong className="text-accent">personalized advice</strong> for your situation</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Ask <strong className="text-accent">any questions</strong> about reselling</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Learn from <strong className="text-primary">other members' experiences</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>Get <strong className="text-primary">unstuck</strong> and start making real money</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200 text-center">
                  <p className="text-xl font-bold text-gray-900 mb-2">
                    📅 <span className="text-primary">November 25, 2025</span> - Google Meet
                  </p>
                  <p className="text-lg text-gray-900 mb-4">
                    Whether you haven't made your first sale yet or you're already selling - this call will help you <strong className="text-primary">sell MORE</strong> and <strong className="text-primary">profit BIGGER</strong>!
                  </p>
                  <div className="bg-white rounded-lg p-4 border-2 border-gray-200 inline-block">
                    <p className="text-gray-900 font-semibold text-lg">
                      🔒 <span className="text-primary">Meeting Link:</span> <span className="text-primary">SECRET</span>
                    </p>
                    <p className="text-gray-600 text-sm mt-2">
                      The exclusive link will be revealed closer to the date. Stay tuned!
                    </p>
                  </div>
                </div>

                <div className="text-center bg-gray-50 rounded-lg p-6 border-2 border-gray-200">
                  <p className="text-2xl font-black text-primary">
                    This is YOUR chance to get ahead of the competition! 🚀
                  </p>
                  <p className="text-gray-600 mt-3">
                    Mark your calendar and prepare your questions. This call will change your reselling game!
                  </p>
                </div>
              </div>
            </div>
          </Card>
          ) : packType === 'starter' ? (
            <Card className="premium-card border-2 border-gray-100 p-8 md:p-12 mt-8">
              <div className="text-center space-y-6">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-50 to-orange-50 rounded-full border-2 border-gray-200">
                  <Crown className="w-10 h-10 text-primary" />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-3xl font-bold text-gray-900">🎯 Exclusive VIP Call - November 25, 2025</h3>
                  <div className="inline-block bg-red-50 border-2 border-red-200 rounded-full px-6 py-2">
                    <p className="text-gray-900 font-semibold">
                      🔒 Content Locked
                    </p>
                  </div>
                </div>

                <div className="max-w-2xl mx-auto space-y-4">
                  <p className="text-gray-900 text-lg">
                    The exclusive VIP call with secret 2025 reselling insights is not available with your STARTER package.
                  </p>
                  
                  <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg p-6 border-2 border-red-200">
                    <div className="flex items-center justify-center gap-2 mb-3">
                      <Zap className="w-6 h-6 text-primary" />
                      <p className="text-gray-900 font-bold text-lg">Upgrade Required</p>
                    </div>
                    <p className="text-gray-900 text-base mb-3">
                      Upgrade to <strong className="text-primary">ALL IN ONE Bundle</strong> or <strong className="text-primary">VIP DIAMOND</strong> to access:
                    </p>
                    <ul className="text-gray-600 text-left space-y-2">
                      <li>• Secret 2025 reselling strategies</li>
                      <li>• Christmas & New Year profit opportunities</li>
                      <li>• Interactive Q&A with Pedro Fonseca</li>
                      <li>• Learn from other members' experiences</li>
                    </ul>
                  </div>

                  <div className="pt-4">
                    <div className="flex items-center justify-center gap-2 text-gray-600 text-sm">
                      <Crown className="w-4 h-4" />
                      <span>Available in: ALL IN ONE Bundle & VIP DIAMOND</span>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ) : null}
        </div>

        {/* Upgrade Notice Footer */}
        <div className="mt-12 mb-8">
          <Card className="border-2 border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50">
            <div className="p-6 space-y-6">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-full border-2 border-amber-300 mb-2">
                  <Crown className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Purchased a Different Package?
                </h3>
                <p className="text-gray-700 max-w-2xl mx-auto">
                  If you purchased the <strong>ALL IN ONE Bundle</strong> or <strong>VIP DIAMOND</strong> package, enter your upgrade code below to unlock your full access.
                </p>
              </div>

              {/* Upgrade Code Input */}
              <div className="max-w-md mx-auto space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter your upgrade code"
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
                    id="upgradeCodeInput"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const input = e.currentTarget as HTMLInputElement;
                        handleUpgradeCode(input.value);
                      }
                    }}
                  />
                  <Button 
                    onClick={() => {
                      const input = document.getElementById('upgradeCodeInput') as HTMLInputElement;
                      handleUpgradeCode(input.value);
                    }}
                    className="bg-amber-600 hover:bg-amber-700 px-6"
                  >
                    <Zap className="w-4 h-4 mr-2" />
                    Upgrade
                  </Button>
                </div>
                <p className="text-xs text-gray-600 text-center">
                  Your upgrade code was sent to your email after purchase
                </p>
              </div>

              <div className="border-t-2 border-amber-200 pt-4 text-center">
                <p className="text-gray-600 text-sm mb-3">
                  Don't have your code? Contact support:
                </p>
                <Button 
                  onClick={() => window.open('https://wa.me/14374735348', '_blank')}
                  variant="outline"
                  className="border-green-600 text-green-600 hover:bg-green-50"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  WhatsApp Support
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Video Masterclass - Members Only */}
        <VideoMasterclass />
      </main>
    </div>
  );
};

export default Suppliers;