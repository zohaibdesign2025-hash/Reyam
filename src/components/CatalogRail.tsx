import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Globe,
  Info,
  Menu,
  Minus,
  Plus,
  Receipt,
  RotateCcw,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Truck,
  X,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  BRANCHES,
  CATEGORIES,
  COPY,
  DELIVERY_AREAS,
  PICKUP_SLOTS,
  formatBHD,
} from '../data/reyamCatalog';
import type { CategoryId, FulfillmentState, Lang, Product, StageView } from '../types';

interface CatalogRailProps {
  lang: Lang;
  category: CategoryId;
  searchQuery: string;
  products: Product[];
  activeProductId: string;
  stageView: StageView;
  bagCount: number;
  subtotal: number;
  activeFilterCount: number;
  hasLastReceipt: boolean;
  fulfillment: FulfillmentState;
  getQtyInBag: (productId: string) => number;
  onToggleLang: () => void;
  onChangeCategory: (id: CategoryId) => void;
  onChangeSearch: (q: string) => void;
  onSelectProduct: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onQuickDecrement: (product: Product) => void;
  onOpenCheckout: () => void;
  onOpenFilters: () => void;
  onOpenInfo: () => void;
  onOpenOptions: () => void;
  onOpenLastReceipt: () => void;
  onResetFilters: () => void;
}

export function CatalogRail({
  lang,
  category,
  searchQuery,
  products,
  activeProductId,
  stageView,
  bagCount,
  subtotal,
  activeFilterCount,
  hasLastReceipt,
  fulfillment,
  getQtyInBag,
  onToggleLang,
  onChangeCategory,
  onChangeSearch,
  onSelectProduct,
  onQuickAdd,
  onQuickDecrement,
  onOpenCheckout,
  onOpenFilters,
  onOpenInfo,
  onOpenOptions,
  onOpenLastReceipt,
  onResetFilters,
}: CatalogRailProps) {
  const t = COPY[lang];
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const ArrowIcon = lang === 'ar' ? ArrowLeft : ArrowRight;

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const activeBranch =
    BRANCHES.find((b) => b.id === fulfillment.branchId) ?? BRANCHES[0];
  const activeSlot =
    PICKUP_SLOTS.find((s) => s.id === fulfillment.pickupSlot) ?? PICKUP_SLOTS[0];
  const activeArea =
    DELIVERY_AREAS.find((a) => a.id === fulfillment.areaId) ?? DELIVERY_AREAS[0];

  return (
    <aside className="relative flex h-full min-h-0 w-full flex-col border-[#E6E6E2] bg-[#F4F4F2] lg:border-e">
      {/* Calm Atelier Header with Full Quick-Shop Utility Controls */}
      <div className="flex shrink-0 items-center justify-between gap-2 px-4 pt-3.5 pb-2.5 sm:px-5 sm:pt-4">
        <button
          type="button"
          onClick={onOpenInfo}
          aria-label={lang === 'ar' ? 'ريام - معلومات المتجر' : 'Reyam - Store information'}
          className="btn-press group flex min-w-0 cursor-pointer flex-col items-start text-start focus-visible:outline-none"
        >
          <span className="inline-flex items-center gap-1 sm:gap-1.5">
            <img
              src="/assets/reyam-logo.svg"
              alt="Reyam"
              className="h-8 w-auto shrink-0 select-none object-contain sm:h-9"
              draggable={false}
            />
            <ChevronRight
              className={`h-3.5 w-3.5 text-[#8C8C85] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#141413] ${
                lang === 'ar' ? 'rotate-180 group-hover:-translate-x-0.5' : ''
              }`}
              strokeWidth={2}
            />
          </span>
          <span className="mt-0.5 text-[10px] font-medium tracking-[0.02em] text-[#6D6D67]">
            {t.since}
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((prev) => {
                if (prev) onChangeSearch('');
                return !prev;
              });
            }}
            aria-label={t.searchPlaceholder}
            className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
              searchOpen
                ? 'bg-[#141413] text-white'
                : 'bg-[#ECECE9] text-[#141413] hover:bg-[#E0E0DC]'
            }`}
          >
            {searchOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Search className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>

          <button
            type="button"
            onClick={onOpenFilters}
            aria-label={lang === 'ar' ? 'الترتيب والتصفية' : 'Filter & Sort'}
            className={`relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors ${
              stageView === 'filters'
                ? 'bg-[#3F5A48] text-white'
                : 'bg-[#ECECE9] text-[#141413] hover:bg-[#E0E0DC]'
            }`}
          >
            <SlidersHorizontal className="h-4 w-4" strokeWidth={1.75} />
            {activeFilterCount > 0 && stageView !== 'filters' && (
              <span className="absolute -top-0.5 -end-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C45C3E] px-1 tabular-nums text-[9px] font-semibold text-white">
                {activeFilterCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language"
            className="flex h-9 min-w-[36px] cursor-pointer items-center justify-center rounded-full bg-[#ECECE9] px-2 text-xs font-semibold text-[#141413] transition-colors hover:bg-[#E0E0DC]"
          >
            {lang === 'en' ? 'ع' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onOpenCheckout}
            aria-label={`${t.yourBag} (${bagCount})`}
            className={`btn-press flex h-9 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-semibold ${
              stageView === 'checkout'
                ? 'bg-[#3F5A48] text-white'
                : 'bg-[#ECECE9] text-[#141413] hover:bg-[#E0E0DC]'
            }`}
          >
            <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
            <span key={bagCount} className="animate-badge-bump tabular-nums">
              {bagCount}
            </span>
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={lang === 'ar' ? 'القائمة' : 'Menu'}
              className={`btn-press flex h-9 w-9 cursor-pointer items-center justify-center rounded-full ${
                menuOpen
                  ? 'bg-[#141413] text-white'
                  : 'bg-[#ECECE9] text-[#141413] hover:bg-[#E0E0DC]'
              }`}
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.8} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.8} />
              )}
            </button>

            {menuOpen && (
              <div className="animate-dropdown-in absolute top-11 end-0 z-30 w-56 overflow-hidden rounded-2xl border border-[#E6E6E2] bg-white p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenInfo();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#141413] hover:bg-[#F4F4F2]"
                >
                  <Info className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                  <span>{lang === 'ar' ? 'معلومات المتجر والفروع' : 'Store info & branches'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenOptions();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#141413] hover:bg-[#F4F4F2]"
                >
                  <Truck className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                  <span>{lang === 'ar' ? 'الاستلام والتوصيل' : 'Delivery & pickup'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenFilters();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#141413] hover:bg-[#F4F4F2]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                  <span>{lang === 'ar' ? 'الترتيب والتصفية' : 'Filter & sort'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenCheckout();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#141413] hover:bg-[#F4F4F2]"
                >
                  <ShoppingBag className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                  <span>
                    {lang === 'ar' ? `السلة (${bagCount})` : `My bag (${bagCount})`}
                  </span>
                </button>

                {hasLastReceipt && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onOpenLastReceipt();
                    }}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#141413] hover:bg-[#F4F4F2]"
                  >
                    <Receipt className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                    <span>{lang === 'ar' ? 'آخر طلب' : 'Last order receipt'}</span>
                  </button>
                )}

                <div className="my-1 border-t border-[#E6E6E2]" />

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onToggleLang();
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-start text-xs font-medium text-[#666660] hover:bg-[#F4F4F2] hover:text-[#141413]"
                >
                  <Globe className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.8} />
                  <span>{lang === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Live Compact Pickup / Delivery Status Strip */}
      <div className="shrink-0 px-4 pb-2.5 sm:px-5">
        <button
          type="button"
          onClick={onOpenOptions}
          className={`btn-press flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-start ${
            stageView === 'options'
              ? 'bg-[#EDF2EE] ring-1 ring-[#3F5A48]'
              : 'bg-[#ECECE9]/75 hover:bg-[#E3E3DF]'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            {fulfillment.method === 'pickup' ? (
              <Store className="h-4 w-4 shrink-0 text-[#3F5A48]" strokeWidth={1.8} />
            ) : (
              <Truck className="h-4 w-4 shrink-0 text-[#3F5A48]" strokeWidth={1.8} />
            )}
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-[#141413]">
                {fulfillment.method === 'pickup'
                  ? `${lang === 'ar' ? 'استلام' : 'Pickup'} · ${
                      lang === 'ar' ? activeBranch.nameAr : activeBranch.nameEn.replace('Reyam Boutique — ', 'Reyam ').replace('Reyam Atelier — ', 'Reyam ')
                    }`
                  : `${lang === 'ar' ? 'توصيل' : 'Delivery'} · ${
                      lang === 'ar' ? activeArea.nameAr : activeArea.nameEn
                    }`}
              </p>
              <p className="truncate text-[10px] text-[#666660]">
                {fulfillment.method === 'pickup'
                  ? `${lang === 'ar' ? 'موعد' : 'Scheduled'} · ${
                      lang === 'ar' ? activeSlot.labelAr : activeSlot.labelEn
                    }`
                  : lang === 'ar'
                  ? activeArea.etaAr
                  : activeArea.etaEn}
              </p>
            </div>
          </div>

          <span className="shrink-0 text-[11px] font-semibold text-[#3F5A48]">
            {lang === 'ar' ? 'تغيير' : 'Change'}
          </span>
        </button>
      </div>

      {/* Inline Search */}
      {searchOpen && (
        <div className="animate-expand-down shrink-0 px-4 pb-2.5 sm:px-5">
          <input
            type="search"
            autoFocus
            value={searchQuery}
            onChange={(e) => onChangeSearch(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="h-10 w-full rounded-xl bg-white px-3.5 text-[16px] text-[#141413] ring-1 ring-[#E4E4E0] placeholder:text-[#8C8C85] transition-shadow focus:ring-[#3F5A48] focus:outline-none sm:h-9 sm:text-xs"
          />
        </div>
      )}

      {/* Clean Underline Category Tabs */}
      <nav className="no-scrollbar flex shrink-0 items-center justify-between gap-2 overflow-x-auto border-b border-[#E6E6E2] px-4 sm:px-5">
        {CATEGORIES.map((cat) => {
          const active = cat.id === category;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChangeCategory(cat.id)}
              className={`relative cursor-pointer py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                active
                  ? 'font-semibold text-[#141413]'
                  : 'text-[#6D6D67] hover:text-[#141413]'
              }`}
            >
              <span>{lang === 'ar' ? cat.labelAr : cat.labelEn}</span>
              {active && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#3F5A48]" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Borderless Editorial 2-Column Lookbook Grid */}
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-5">
        {products.length === 0 ? (
          <div className="animate-stage-in flex h-44 flex-col items-center justify-center rounded-2xl bg-white/70 p-6 text-center">
            <p className="text-xs text-[#666660]">{t.emptyCatalog}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="btn-press mt-3 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#3F5A48] underline underline-offset-4"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} />
              <span>{t.resetFilter}</span>
            </button>
          </div>
        ) : (
          <div
            key={`${category}-${searchQuery}-${products.length}`}
            className="grid grid-cols-2 gap-x-3 gap-y-5 sm:gap-x-3.5"
          >
            {products.map((product, idx) => {
              const isSelected = stageView === 'product' && activeProductId === product.id;
              const qty = getQtyInBag(product.id);
              const name = lang === 'ar' ? product.nameAr : product.nameEn;

              return (
                <article
                  key={product.id}
                  style={{ animationDelay: `${Math.min(idx * 35, 220)}ms` }}
                  className="animate-card-in group flex flex-col"
                >
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className={`relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-xl bg-[#ECECE9] transition-all duration-200 active:scale-[0.98] focus-visible:outline-none ${
                        isSelected
                          ? 'ring-2 ring-[#3F5A48] ring-offset-2 ring-offset-[#F4F4F2]'
                          : 'hover:opacity-95'
                      }`}
                    >
                      <img
                        src={product.images[0]}
                        alt={name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </button>

                    {/* Corner Quick-Add / Inline Stepper */}
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        aria-label={`Quick add ${name}`}
                        className="btn-press animate-pop-in absolute bottom-2 end-2 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#141413] shadow-sm backdrop-blur-sm hover:bg-[#3F5A48] hover:text-white sm:bottom-2.5 sm:end-2.5 sm:h-8 sm:w-8"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2} />
                      </button>
                    ) : (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="animate-pop-in absolute bottom-2 end-2 flex h-9 items-center rounded-full bg-[#3F5A48] px-0.5 text-white shadow-md sm:bottom-2.5 sm:end-2.5 sm:h-8"
                      >
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickDecrement(product);
                          }}
                          aria-label={`Remove one ${name}`}
                          className="btn-press flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-black/15 sm:h-7 sm:w-7"
                        >
                          <Minus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        </button>
                        <span
                          key={qty}
                          className="animate-badge-bump min-w-[20px] text-center tabular-nums text-xs font-semibold"
                        >
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickAdd(product);
                          }}
                          aria-label={`Add one more ${name}`}
                          className="btn-press flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:bg-black/15 sm:h-7 sm:w-7"
                        >
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.25} />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="mt-2.5 flex cursor-pointer items-baseline justify-between gap-2 text-start focus-visible:outline-none"
                  >
                    <span className="truncate text-[13px] font-medium text-[#141413]">
                      {name}
                    </span>
                    <span className="shrink-0 tabular-nums text-[12px] font-semibold text-[#3F5A48]">
                      {formatBHD(product.price)}
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Architectural Bottom Checkout Bar with Safe-Area Padding */}
      <div className="shrink-0 border-t border-[#E6E6E2]/60 bg-[#F4F4F2]/95 px-4 pt-2.5 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-5 sm:pb-4">
        {bagCount === 0 ? (
          <div className="flex h-11 items-center justify-center rounded-xl bg-[#ECECE9]/75 px-4 text-xs font-medium text-[#666660]">
            {t.bagEmptyHint}
          </div>
        ) : (
          <button
            type="button"
            onClick={onOpenCheckout}
            className="btn-press animate-pop-in flex h-12 w-full cursor-pointer items-center justify-between rounded-xl bg-[#3F5A48] px-4 text-xs font-semibold text-white shadow-sm hover:bg-[#314738] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5A48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F4F4F2]"
          >
            <span className="inline-flex items-center gap-1.5 tabular-nums opacity-95">
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" strokeWidth={1.85} />
              <span>{t.itemsCount(bagCount)}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span>{t.checkoutCta}</span>
              <ArrowIcon className="h-3.5 w-3.5" strokeWidth={2} />
            </span>
            <span className="tabular-nums whitespace-nowrap">
              {formatBHD(subtotal)} {t.currency}
            </span>
          </button>
        )}
      </div>
    </aside>
  );
}
