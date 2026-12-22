import { useEffect, useMemo, useState } from 'react';
import { CatalogRail } from './components/CatalogRail';
import { CheckoutStage } from './components/CheckoutStage';
import { ConfirmedStage } from './components/ConfirmedStage';
import { FilterSortStage } from './components/FilterSortStage';
import { OrderOptionsStage } from './components/OrderOptionsStage';
import { ProductStage } from './components/ProductStage';
import { StoreInfoStage } from './components/StoreInfoStage';
import { BRANCHES, COPY, DELIVERY_AREAS, PICKUP_SLOTS, PRODUCTS } from './data/reyamCatalog';
import type {
  CartItem,
  CategoryId,
  FulfillmentState,
  Lang,
  OrderReceipt,
  PriceRange,
  Product,
  ProductVariant,
  SortOption,
  StageView,
  ThreadColor,
} from './types';

const CART_KEY = 'reyam_quickshop_cart_v2';
const LANG_KEY = 'reyam_quickshop_lang_v2';
const FULFILLMENT_KEY = 'reyam_quickshop_fulfillment_v1';
const RECEIPT_KEY = 'reyam_quickshop_last_receipt_v1';

const DEFAULT_FULFILLMENT: FulfillmentState = {
  method: 'pickup',
  branchId: BRANCHES[0].id,
  pickupSlot: PICKUP_SLOTS[0].id,
  areaId: DELIVERY_AREAS[0].id,
};

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [fulfillment, setFulfillment] = useState<FulfillmentState>(() => {
    try {
      const saved = localStorage.getItem(FULFILLMENT_KEY);
      return saved ? (JSON.parse(saved) as FulfillmentState) : DEFAULT_FULFILLMENT;
    } catch {
      return DEFAULT_FULFILLMENT;
    }
  });

  const [receipt, setReceipt] = useState<OrderReceipt | null>(() => {
    try {
      const saved = localStorage.getItem(RECEIPT_KEY);
      return saved ? (JSON.parse(saved) as OrderReceipt) : null;
    } catch {
      return null;
    }
  });

  const [category, setCategory] = useState<CategoryId>('all');
  const [selectedCategories, setSelectedCategories] = useState<
    Exclude<CategoryId, 'all'>[]
  >([]);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceRange, setPriceRange] = useState<PriceRange>('all');
  const [readyTodayOnly, setReadyTodayOnly] = useState(false);
  const [personalizableOnly, setPersonalizableOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProductId, setActiveProductId] = useState<string>(PRODUCTS[0].id);
  const [stageView, setStageView] = useState<StageView>('product');
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const t = COPY[lang];

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(FULFILLMENT_KEY, JSON.stringify(fulfillment));
    } catch {
      // Ignore storage errors
    }
  }, [fulfillment]);

  useEffect(() => {
    try {
      if (receipt) {
        localStorage.setItem(RECEIPT_KEY, JSON.stringify(receipt));
      } else {
        localStorage.removeItem(RECEIPT_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [receipt]);

  const activeFilterCount =
    (sortBy !== 'featured' ? 1 : 0) +
    selectedCategories.length +
    (priceRange !== 'all' ? 1 : 0) +
    (readyTodayOnly ? 1 : 0) +
    (personalizableOnly ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchTab = category === 'all' || product.category === category;
      const matchMultiCat =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);
      const matchPrice =
        priceRange === 'all' ||
        (priceRange === 'under-35' && product.price < 35) ||
        (priceRange === '35-60' && product.price >= 35 && product.price <= 60) ||
        (priceRange === 'over-60' && product.price > 60);
      const matchReady =
        !readyTodayOnly ||
        product.leadTimeEn.toLowerCase().includes('today');
      const matchPersonal = !personalizableOnly || product.personalizable;
      const matchQ =
        !q ||
        product.nameEn.toLowerCase().includes(q) ||
        product.nameAr.includes(q) ||
        product.shortEn.toLowerCase().includes(q) ||
        product.shortAr.includes(q);
      return (
        matchTab &&
        matchMultiCat &&
        matchPrice &&
        matchReady &&
        matchPersonal &&
        matchQ
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'name-asc') {
      return [...list].sort((a, b) =>
        (lang === 'ar' ? a.nameAr : a.nameEn).localeCompare(
          lang === 'ar' ? b.nameAr : b.nameEn
        )
      );
    }
    if (sortBy === 'name-desc') {
      return [...list].sort((a, b) =>
        (lang === 'ar' ? b.nameAr : b.nameEn).localeCompare(
          lang === 'ar' ? a.nameAr : a.nameEn
        )
      );
    }
    if (sortBy === 'ready') {
      return [...list].sort((a, b) => {
        const aReady = a.leadTimeEn.toLowerCase().includes('today') ? 0 : 1;
        const bReady = b.leadTimeEn.toLowerCase().includes('today') ? 0 : 1;
        return aReady - bReady;
      });
    }
    return list;
  }, [
    category,
    selectedCategories,
    priceRange,
    readyTodayOnly,
    personalizableOnly,
    searchQuery,
    sortBy,
    lang,
  ]);

  const activeProduct =
    PRODUCTS.find((p) => p.id === activeProductId) ?? PRODUCTS[0];

  const bagCount = cart.reduce((s, i) => s + i.quantity, 0);
  const subtotal = cart.reduce((s, i) => s + i.unitPrice * i.quantity, 0);

  const getQtyInBag = (productId: string) =>
    cart.filter((i) => i.productId === productId).reduce((s, i) => s + i.quantity, 0);

  const triggerToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 1800);
  };

  const resetAllFilters = () => {
    setCategory('all');
    setSelectedCategories([]);
    setSortBy('featured');
    setPriceRange('all');
    setReadyTodayOnly(false);
    setPersonalizableOnly(false);
    setSearchQuery('');
  };

  const toggleMultiCategory = (c: Exclude<CategoryId, 'all'>) => {
    setSelectedCategories((prev) =>
      prev.includes(c) ? prev.filter((item) => item !== c) : [...prev, c]
    );
  };

  const addToCart = (item: CartItem, goToCheckout: boolean) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.key === item.key);
      if (exists) {
        return prev.map((i) =>
          i.key === item.key ? { ...i, quantity: i.quantity + item.quantity } : i
        );
      }
      return [...prev, item];
    });

    if (goToCheckout) {
      setStageView('checkout');
      setMobileSheetOpen(true);
    } else {
      triggerToast(t.addedToast);
    }
  };

  const handleQuickAdd = (product: Product) => {
    const v = product.variants[0];
    addToCart(
      {
        key: `${product.id}-${v.id}--`,
        productId: product.id,
        nameEn: product.nameEn,
        nameAr: product.nameAr,
        image: product.images[0],
        unitPrice: product.price + v.priceDelta,
        quantity: 1,
        variantLabelEn: v.labelEn,
        variantLabelAr: v.labelAr,
        customName: '',
      },
      false
    );
  };

  const handleQuickDecrement = (product: Product) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id);
      if (idx === -1) return prev;
      const target = prev[idx];
      if (target.quantity <= 1) {
        return prev.filter((_, i) => i !== idx);
      }
      return prev.map((item, i) =>
        i === idx ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const handleStageAdd = (
    product: Product,
    variant: ProductVariant,
    customName: string,
    thread: ThreadColor | undefined,
    goToCheckout: boolean
  ) => {
    addToCart(
      {
        key: `${product.id}-${variant.id}-${customName}-${thread?.id ?? ''}`,
        productId: product.id,
        nameEn: product.nameEn,
        nameAr: product.nameAr,
        image: product.images[0],
        unitPrice: product.price + variant.priceDelta,
        quantity: 1,
        variantLabelEn: variant.labelEn,
        variantLabelAr: variant.labelAr,
        customName,
        threadLabelEn: thread?.labelEn,
        threadLabelAr: thread?.labelAr,
      },
      goToCheckout
    );
  };

  const handleSelectProduct = (product: Product) => {
    setActiveProductId(product.id);
    setStageView('product');
    setMobileSheetOpen(true);
  };

  const handleOpenStage = (view: StageView) => {
    setStageView(view);
    setMobileSheetOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const handlePlaceOrder = (order: OrderReceipt) => {
    setReceipt(order);
    setCart([]);
    setStageView('confirmed');
  };

  const handleNewOrder = () => {
    setStageView('product');
    setMobileSheetOpen(false);
  };

  const renderStage = (onCloseMobile?: () => void) => {
    const closeAndReturn = () => {
      setStageView('product');
      if (onCloseMobile) onCloseMobile();
    };

    if (stageView === 'filters') {
      return (
        <FilterSortStage
          lang={lang}
          sortBy={sortBy}
          selectedCategories={selectedCategories}
          priceRange={priceRange}
          readyTodayOnly={readyTodayOnly}
          personalizableOnly={personalizableOnly}
          resultCount={filteredProducts.length}
          onChangeSort={setSortBy}
          onToggleCategory={toggleMultiCategory}
          onChangePriceRange={setPriceRange}
          onToggleReadyToday={() => setReadyTodayOnly((p) => !p)}
          onTogglePersonalizable={() => setPersonalizableOnly((p) => !p)}
          onResetAll={resetAllFilters}
          onShowResults={closeAndReturn}
        />
      );
    }

    if (stageView === 'info') {
      return <StoreInfoStage lang={lang} onBack={closeAndReturn} />;
    }

    if (stageView === 'options') {
      return (
        <OrderOptionsStage
          lang={lang}
          fulfillment={fulfillment}
          onChange={setFulfillment}
          onDone={closeAndReturn}
        />
      );
    }

    if (stageView === 'confirmed' && receipt) {
      return (
        <ConfirmedStage lang={lang} receipt={receipt} onNewOrder={handleNewOrder} />
      );
    }

    if (stageView === 'checkout') {
      return (
        <CheckoutStage
          lang={lang}
          items={cart}
          fulfillment={fulfillment}
          onChangeFulfillment={setFulfillment}
          onBack={closeAndReturn}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onPlaceOrder={handlePlaceOrder}
        />
      );
    }

    return (
      <ProductStage
        product={activeProduct}
        lang={lang}
        onAdd={handleStageAdd}
        onCloseMobile={onCloseMobile}
      />
    );
  };

  return (
    <div className="relative flex h-[100dvh] w-full overflow-hidden bg-[#FFFFFF]">
      <div className="grid h-full w-full grid-cols-1 lg:grid-cols-[410px_1fr] xl:grid-cols-[430px_1fr]">
        <CatalogRail
          lang={lang}
          category={category}
          searchQuery={searchQuery}
          products={filteredProducts}
          activeProductId={activeProduct.id}
          stageView={stageView}
          bagCount={bagCount}
          subtotal={subtotal}
          activeFilterCount={activeFilterCount}
          hasLastReceipt={Boolean(receipt)}
          fulfillment={fulfillment}
          getQtyInBag={getQtyInBag}
          onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
          onChangeCategory={(cat) => {
            setCategory(cat);
            setSelectedCategories([]);
          }}
          onChangeSearch={setSearchQuery}
          onSelectProduct={handleSelectProduct}
          onQuickAdd={handleQuickAdd}
          onQuickDecrement={handleQuickDecrement}
          onOpenCheckout={() => handleOpenStage('checkout')}
          onOpenFilters={() => handleOpenStage('filters')}
          onOpenInfo={() => handleOpenStage('info')}
          onOpenOptions={() => handleOpenStage('options')}
          onOpenLastReceipt={() => handleOpenStage('confirmed')}
          onResetFilters={resetAllFilters}
        />

        <main className="hidden h-full min-h-0 overflow-hidden bg-[#FFFFFF] lg:block">
          {renderStage()}
        </main>
      </div>

      {mobileSheetOpen && (
        <div className="fixed inset-0 z-40 flex flex-col justify-end lg:hidden">
          <button
            type="button"
            aria-label={lang === 'ar' ? 'إغلاق' : 'Close sheet'}
            onClick={() => setMobileSheetOpen(false)}
            className="animate-backdrop-in absolute inset-0 cursor-pointer bg-black/40 backdrop-blur-[2px]"
          />
          <div className="animate-sheet-up relative z-10 flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-[26px] bg-[#FFFFFF] shadow-[0_-16px_48px_-12px_rgba(20,20,19,0.28)]">
            {renderStage(() => setMobileSheetOpen(false))}
          </div>
        </div>
      )}

      {toast && (
        <div
          key={toast}
          className="animate-toast-in pointer-events-none fixed bottom-[max(5.25rem,calc(env(safe-area-inset-bottom)+4.5rem))] left-1/2 z-50 rounded-full bg-[#141413] px-4 py-2 text-xs font-medium text-white shadow-lg whitespace-nowrap lg:bottom-20"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
