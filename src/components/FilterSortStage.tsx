import { ArrowLeft, ArrowRight, Check, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES } from '../data/reyamCatalog';
import type { CategoryId, Lang, PriceRange, SortOption } from '../types';

interface FilterSortStageProps {
  lang: Lang;
  sortBy: SortOption;
  selectedCategories: Exclude<CategoryId, 'all'>[];
  priceRange: PriceRange;
  readyTodayOnly: boolean;
  personalizableOnly: boolean;
  resultCount: number;
  onChangeSort: (s: SortOption) => void;
  onToggleCategory: (c: Exclude<CategoryId, 'all'>) => void;
  onChangePriceRange: (p: PriceRange) => void;
  onToggleReadyToday: () => void;
  onTogglePersonalizable: () => void;
  onResetAll: () => void;
  onShowResults: () => void;
}

const SORT_OPTIONS: { id: SortOption; labelEn: string; labelAr: string; subEn: string; subAr: string }[] = [
  { id: 'featured', labelEn: 'Featured', labelAr: 'المميزة', subEn: 'Default', subAr: 'الافتراضي' },
  { id: 'ready', labelEn: 'Ready Today', labelAr: 'جاهز اليوم', subEn: 'Fastest', subAr: 'الأسرع' },
  { id: 'price-asc', labelEn: 'Low to High', labelAr: 'الأقل سعراً', subEn: 'Price', subAr: 'السعر' },
  { id: 'price-desc', labelEn: 'High to Low', labelAr: 'الأعلى سعراً', subEn: 'Price', subAr: 'السعر' },
  { id: 'name-asc', labelEn: 'A to Z', labelAr: 'أ إلى ي', subEn: 'Name', subAr: 'الاسم' },
  { id: 'name-desc', labelEn: 'Z to A', labelAr: 'ي إلى أ', subEn: 'Name', subAr: 'الاسم' },
];

const PRICE_RANGES: { id: PriceRange; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All prices', labelAr: 'كل الأسعار' },
  { id: 'under-35', labelEn: 'Under 35 BD', labelAr: 'أقل من 35 د.ب' },
  { id: '35-60', labelEn: '35 – 60 BD', labelAr: '35 – 60 د.ب' },
  { id: 'over-60', labelEn: '60+ BD', labelAr: 'أكثر من 60 د.ب' },
];

export function FilterSortStage({
  lang,
  sortBy,
  selectedCategories,
  priceRange,
  readyTodayOnly,
  personalizableOnly,
  resultCount,
  onChangeSort,
  onToggleCategory,
  onChangePriceRange,
  onToggleReadyToday,
  onTogglePersonalizable,
  onResetAll,
  onShowResults,
}: FilterSortStageProps) {
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const catList = CATEGORIES.filter((c) => c.id !== 'all') as {
    id: Exclude<CategoryId, 'all'>;
    labelEn: string;
    labelAr: string;
  }[];

  return (
    <div className="animate-stage-in flex h-full min-h-0 w-full flex-col bg-[#FFFFFF]">
      {/* Header */}
      <div className="shrink-0 border-b border-[#E6E6E2] px-4 pt-2 pb-3 sm:px-6 sm:py-4">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#D8D8D2] lg:hidden" aria-hidden="true" />
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onShowResults}
            className="btn-press inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#666660] hover:text-[#141413]"
          >
            <BackIcon className="h-4 w-4" strokeWidth={1.75} />
            <span>{lang === 'ar' ? 'العودة' : 'Back'}</span>
          </button>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#3F5A48]" strokeWidth={1.85} />
            <h2 className="font-display text-xl font-medium text-[#141413] sm:text-2xl">
              {lang === 'ar' ? 'الترتيب والتصفية' : 'Filter & Sort'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onResetAll}
            className="btn-press inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#6D6D67] hover:text-[#141413]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.85} />
            <span>{lang === 'ar' ? 'ضبط' : 'Reset'}</span>
          </button>
        </div>
      </div>

      {/* Centered clean filter workspace */}
      <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-6 sm:px-10">
        <div className="mx-auto max-w-[600px] space-y-7">
          {/* Sort Grid */}
          <section>
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'الترتيب حسب' : 'Sort by'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {SORT_OPTIONS.map((opt) => {
                const active = sortBy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onChangeSort(opt.id)}
                    className={`cursor-pointer rounded-xl border p-3.5 text-start transition-colors ${
                      active
                        ? 'border-[#3F5A48] bg-[#EDF2EE]'
                        : 'border-[#E6E6E2] bg-white hover:border-[#AEB9B1]'
                    }`}
                  >
                    <p className="text-[11px] text-[#6D6D67]">
                      {lang === 'ar' ? opt.subAr : opt.subEn}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#141413]">
                        {lang === 'ar' ? opt.labelAr : opt.labelEn}
                      </span>
                      {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#3F5A48]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Categories multi-select */}
          <section className="border-t border-[#E6E6E2] pt-6">
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'الأقسام' : 'Categories'}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {catList.map((cat) => {
                const active = selectedCategories.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onToggleCategory(cat.id)}
                    className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border px-4 text-xs font-medium transition-colors ${
                      active
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#E6E6E2] bg-white text-[#141413] hover:border-[#3F5A48]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" strokeWidth={2.25} />}
                    <span>{lang === 'ar' ? cat.labelAr : cat.labelEn}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Price Range */}
          <section className="border-t border-[#E6E6E2] pt-6">
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'نطاق السعر' : 'Price range'}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {PRICE_RANGES.map((range) => {
                const active = priceRange === range.id;
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => onChangePriceRange(range.id)}
                    className={`min-h-[40px] cursor-pointer rounded-xl border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                      active
                        ? 'border-[#3F5A48] bg-[#EDF2EE] text-[#141413]'
                        : 'border-[#E6E6E2] bg-white text-[#666660] hover:border-[#AEB9B1]'
                    }`}
                  >
                    {lang === 'ar' ? range.labelAr : range.labelEn}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Quick Filters */}
          <section className="border-t border-[#E6E6E2] pt-6">
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'خيارات إضافية' : 'Availability & Style'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={onToggleReadyToday}
                className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl border px-4 text-start transition-colors ${
                  readyTodayOnly
                    ? 'border-[#3F5A48] bg-[#EDF2EE]'
                    : 'border-[#E6E6E2] bg-white hover:border-[#AEB9B1]'
                }`}
              >
                <span className="text-xs font-semibold text-[#141413]">
                  {lang === 'ar' ? 'جاهز للتوصيل اليوم فقط' : 'Ready today only'}
                </span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${
                    readyTodayOnly ? 'bg-[#3F5A48] text-white' : 'bg-[#ECECE9]'
                  }`}
                >
                  {readyTodayOnly && <Check className="h-3 w-3" strokeWidth={2.5} />}
                </span>
              </button>

              <button
                type="button"
                onClick={onTogglePersonalizable}
                className={`flex min-h-[48px] cursor-pointer items-center justify-between rounded-xl border px-4 text-start transition-colors ${
                  personalizableOnly
                    ? 'border-[#3F5A48] bg-[#EDF2EE]'
                    : 'border-[#E6E6E2] bg-white hover:border-[#AEB9B1]'
                }`}
              >
                <span className="text-xs font-semibold text-[#141413]">
                  {lang === 'ar' ? 'قابل لتطريز الاسم فقط' : 'Custom name embroidery only'}
                </span>
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full ${
                    personalizableOnly ? 'bg-[#3F5A48] text-white' : 'bg-[#ECECE9]'
                  }`}
                >
                  {personalizableOnly && <Check className="h-3 w-3" strokeWidth={2.5} />}
                </span>
              </button>
            </div>
          </section>
        </div>
      </div>

      {/* Footer CTA */}
      <div className="shrink-0 border-t border-[#E6E6E2] bg-white/95 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-6 sm:py-4">
        <div className="mx-auto max-w-[600px]">
          <button
            type="button"
            onClick={onShowResults}
            className="btn-press flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] text-sm font-semibold text-white hover:bg-[#314738]"
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>
              {lang === 'ar'
                ? `عرض النتائج (${resultCount})`
                : `Show ${resultCount} ${resultCount === 1 ? 'result' : 'results'}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
