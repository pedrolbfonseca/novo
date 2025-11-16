// Shopify Buy Button Integration
declare global {
  interface Window {
    ShopifyBuy?: any;
  }
}

// Initialize Shopify Buy SDK
const initShopifyBuySDK = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    if (window.ShopifyBuy) {
      resolve(window.ShopifyBuy);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://sdks.shopifycdn.com/buy-button/latest/buy-button-storefront.min.js';
    script.async = true;
    
    script.onload = () => {
      if (window.ShopifyBuy) {
        resolve(window.ShopifyBuy);
      } else {
        reject(new Error('ShopifyBuy not loaded'));
      }
    };
    
    script.onerror = () => reject(new Error('Failed to load Shopify SDK'));
    
    document.head.appendChild(script);
  });
};

// Product ID from your Shopify store
const PRODUCT_ID = '9997079773469'; // Atualize com o ID do produto da nova loja
const SHOPIFY_DOMAIN = '1zrhzn-dn.myshopify.com';
const STOREFRONT_ACCESS_TOKEN = '523a2070ecd1fdf627a736465facde11';

// Open Shopify checkout
export const openShopifyCheckout = async () => {
  // Track Facebook Pixel InitiateCheckout event
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', 'InitiateCheckout');
  }
  
  try {
    const ShopifyBuy = await initShopifyBuySDK();
    
    const client = ShopifyBuy.buildClient({
      domain: SHOPIFY_DOMAIN,
      storefrontAccessToken: STOREFRONT_ACCESS_TOKEN,
    });

    // Fetch the product to get the variant ID
    const product = await client.product.fetch(PRODUCT_ID);
    
    if (!product || !product.variants || product.variants.length === 0) {
      throw new Error('Product not found or has no variants');
    }

    // Get the first variant ID (usually the default variant)
    const variantId = product.variants[0].id;

    // Create a checkout with the product
    const checkout = await client.checkout.create();
    const lineItemsToAdd = [
      {
        variantId: variantId,
        quantity: 1
      }
    ];
    
    const updatedCheckout = await client.checkout.addLineItems(checkout.id, lineItemsToAdd);
    
    // Redirect to checkout
    window.location.href = updatedCheckout.webUrl;
  } catch (error) {
    console.error('Shopify checkout error:', error);
    // Fallback to direct URL if SDK fails
    window.location.href = 'https://theresellersecrets.com/checkouts/cn/hWN1uo1Wk6KLyVGMhmOJGdc2?auto_redirect=false&edge_redirect=true&locale=en-CA&preview_theme_id=145278107785&skip_shop_pay=true';
  }
};
