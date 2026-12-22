import {
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { COPY, THREAD_COLORS, formatBHD } from '../data/reyamCatalog';
import type { Lang, Product, ProductVariant, ThreadColor } from '../types';

interface ProductStageProps {
  product: Product;
  lang: Lang;
  onAdd: (
    product: Product,
    variant: ProductVariant,
    customName: string,
    thread: ThreadColor | undefined,
    goToCheckout: boolean
  ) => void;
  onCloseMobile?: () => void;
}

export function ProductStage({ product, lang, onAdd, onCloseMobile }: ProductStageProps) {
  const t = COPY[lang];
  const [imgIdx, setImgIdx] = useState(0);
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [customName, setCustomName] = useState('');
  const [threadId, setThreadId] = useState(THREAD_COLORS[0].id);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const totalSlides = product.images.length;

  useEffect(() => {
    setImgIdx(0);
    setVariantId(product.variants[0].id);
    setCustomName('');
    setThreadId(THREAD_COLORS[0].id);
    setDragOffset(0);
    setIsDragging(false);
  }, [product]);

  const goPrev = () => {
    if (totalSlides <= 1) return;
    setImgIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    if (totalSlides <= 1) return;
    setImgIdx((prev) => (prev + 1) % totalSlides);
  };

  useEffect(() => {
    if (totalSlides <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (totalSlides <= 1) return;
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || totalSlides <= 1) return;
    const rawDelta = e.clientX - dragStartX.current;
    // Gentle rubber-band resistance past first/last slide
    const atStart = imgIdx === 0 && rawDelta > 0;
    const atEnd = imgIdx === totalSlides - 1 && rawDelta < 0;
    setDragOffset(atStart || atEnd ? rawDelta * 0.28 : rawDelta);
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null || totalSlides <= 1) return;
    const delta = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
    if (Math.abs(delta) > 42) {
      if (delta < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  const thread = THREAD_COLORS.find((c) => c.id === threadId) ?? THREAD_COLORS[0];
  const unitPrice = product.price + variant.priceDelta;
  const name = lang === 'ar' ? product.nameAr : product.nameEn;
  const description = lang === 'ar' ? product.descriptionAr : product.descriptionEn;
  const spec = lang === 'ar' ? product.specAr : product.specEn;
  const leadTime = lang === 'ar' ? product.leadTimeAr : product.leadTimeEn;

  return (
    <div
      key={product.id}
      className="animate-stage-in flex h-full min-h-0 w-full flex-col bg-[#FFFFFF]"
    >
      {/* Mobile close bar with drag handle */}
      {onCloseMobile && (
        <div className="shrink-0 border-b border-[#E6E6E2] px-4 pt-2 pb-2.5 lg:hidden">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#D8D8D2]" aria-hidden="true" />
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-[#6D6D67]">{spec}</span>
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close"
              className="btn-press flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#ECECE9] text-[#141413]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* Unified Calm Atelier Spread */}
      <div className="no-scrollbar grid min-h-0 flex-1 grid-cols-1 items-start gap-5 overflow-y-auto px-4 pt-4 pb-6 sm:px-6 lg:items-center lg:gap-6 lg:p-8 xl:grid-cols-[1.08fr_1fr] xl:gap-10 xl:px-12 xl:py-8">
        {/* Smooth Finger-Tracking Swipeable Photo Slider */}
        <div className="flex w-full flex-col items-center justify-center lg:h-full lg:min-h-0">
          <div
            dir="ltr"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishDrag}
            onPointerCancel={finishDrag}
            onPointerLeave={finishDrag}
            className="group relative aspect-[4/5] max-h-[44dvh] w-full max-w-[490px] touch-pan-y select-none overflow-hidden rounded-2xl bg-[#ECECE9] shadow-[0_18px_48px_-24px_rgba(34,36,32,0.22)] sm:max-h-[52dvh] lg:max-h-[calc(100dvh-96px)]"
          >
            {/* Horizontal sliding track */}
            <div
              className={`flex h-full w-full will-change-transform ${
                isDragging
                  ? 'cursor-grabbing transition-none'
                  : 'cursor-grab transition-transform duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              }`}
              style={{
                transform: `translate3d(calc(-${imgIdx * 100}% + ${dragOffset}px), 0, 0)`,
              }}
            >
              {product.images.map((src, i) => (
                <div key={src} className="h-full w-full shrink-0 overflow-hidden">
                  <img
                    src={src}
                    alt={`${name} ${i + 1}`}
                    draggable={false}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover object-center transition-transform duration-[500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === imgIdx ? 'scale-100' : 'scale-[1.03]'
                    }`}
                  />
                </div>
              ))}
            </div>

            {totalSlides > 1 && (
              <>
                {/* Subtle bottom gradient scrim for legible dots */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />

                {/* Previous Arrow */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="btn-press absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141413] shadow-sm backdrop-blur-sm hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5A48]"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
                </button>

                {/* Next Arrow */}
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="btn-press absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#141413] shadow-sm backdrop-blur-sm hover:scale-105 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5A48]"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
                </button>

                {/* Slide Counter */}
                <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/40 px-2.5 py-1 tabular-nums text-[11px] font-medium text-white backdrop-blur-sm">
                  {imgIdx + 1} / {totalSlides}
                </span>

                {/* Indicator Dots */}
                <div className="absolute inset-x-0 bottom-3.5 flex items-center justify-center gap-1.5">
                  {product.images.map((src, i) => {
                    const active = i === imgIdx;
                    return (
                      <button
                        key={src}
                        type="button"
                        onClick={() => setImgIdx(i)}
                        aria-label={`Go to photo ${i + 1}`}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-200 ${
                          active ? 'w-5 bg-white' : 'w-1.5 bg-white/55 hover:bg-white/85'
                        }`}
                      />
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>

        {/* Calm Vertically-Centered Purchase Module */}
        <div className="mx-auto flex w-full max-w-[400px] flex-col justify-center">
          <div className="flex items-center gap-2 text-xs text-[#6D6D67]">
            <span>{spec}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#3F5A48]">{leadTime}</span>
          </div>

          <h1 className="mt-2.5 font-display text-[clamp(1.85rem,2.7vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#141413]">
            {name}
          </h1>

          <p className="mt-2.5 tabular-nums text-[22px] font-semibold tracking-[-0.02em] text-[#141413]">
            {formatBHD(unitPrice)}{' '}
            <span className="text-xs font-medium tracking-normal text-[#6D6D67]">
              {t.currency}
            </span>
          </p>

          <p className="mt-3 text-[14px] leading-relaxed text-[#666660]">{description}</p>

          {/* Clean Option Selector */}
          <div className="mt-6 border-t border-[#E6E6E2] pt-5">
            <p className="text-xs font-semibold text-[#141413]">{t.variantLabel}</p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.variants.map((v) => {
                const active = v.id === variant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantId(v.id)}
                    className={`btn-press min-h-[42px] cursor-pointer rounded-lg border px-3.5 py-2 text-xs font-medium whitespace-nowrap lg:min-h-[38px] ${
                      active
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#DDDDD8] bg-transparent text-[#141413] hover:border-[#3F5A48]'
                    }`}
                  >
                    <span>{lang === 'ar' ? v.labelAr : v.labelEn}</span>
                    {v.priceDelta !== 0 && (
                      <span
                        className={`ms-1.5 tabular-nums text-[11px] ${
                          active ? 'text-white/80' : 'text-[#6D6D67]'
                        }`}
                      >
                        {v.priceDelta > 0 ? `+${v.priceDelta}` : v.priceDelta}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Signature Live Arabic/English Name Embroidery */}
          {product.personalizable && (
            <div className="mt-5 rounded-xl bg-[#FFFFFF] p-4 ring-1 ring-[#E6E6E2]">
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="reyam-custom-name"
                  className="text-xs font-semibold text-[#141413]"
                >
                  {t.embroideryLabel}
                </label>
                <span className="text-[11px] text-[#6D6D67]">{t.customBadge}</span>
              </div>

              <input
                id="reyam-custom-name"
                type="text"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                placeholder={t.embroideryPlaceholder}
                className="mt-2.5 h-11 w-full rounded-lg bg-[#F4F4F2] px-3.5 text-[16px] text-[#141413] placeholder:text-[#8C8C85] transition-shadow focus:ring-1 focus:ring-[#3F5A48] focus:outline-none sm:h-10 sm:text-sm"
              />

              <div className="mt-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#6D6D67]">{t.threadLabel}</span>
                  <div className="flex items-center gap-1.5">
                    {THREAD_COLORS.map((c) => {
                      const active = c.id === thread.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setThreadId(c.id)}
                          title={lang === 'ar' ? c.labelAr : c.labelEn}
                          aria-label={lang === 'ar' ? c.labelAr : c.labelEn}
                          className={`h-5 w-5 cursor-pointer rounded-full border border-black/10 transition-transform ${
                            active
                              ? 'scale-110 ring-2 ring-[#141413] ring-offset-2 ring-offset-white'
                              : ''
                          }`}
                          style={{ backgroundColor: c.hex }}
                        />
                      );
                    })}
                  </div>
                </div>

                <span
                  className="font-display text-xl font-semibold leading-none transition-colors duration-200"
                  style={{ color: thread.hex }}
                >
                  {customName.trim() || product.defaultNameSample || 'Reyam'}
                </span>
              </div>
            </div>
          )}

          {/* Desktop Inline Action Buttons */}
          <div className="mt-6 hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() =>
                onAdd(
                  product,
                  variant,
                  customName.trim(),
                  product.personalizable ? thread : undefined,
                  false
                )
              }
              className="btn-press flex h-12 flex-[1.2] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] px-5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#314738] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5A48] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              <span>{t.addToBag}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onAdd(
                  product,
                  variant,
                  customName.trim(),
                  product.personalizable ? thread : undefined,
                  true
                )
              }
              className="btn-press flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#141413] bg-transparent px-5 text-sm font-semibold text-[#141413] whitespace-nowrap shrink-0 hover:bg-[#141413] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#141413]"
            >
              <Zap className="h-4 w-4 shrink-0" strokeWidth={1.85} />
              <span>{t.buyNow}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Thumb-Zone Purchase Bar for Effortless Mobile Checkout */}
      <div className="shrink-0 border-t border-[#E6E6E2] bg-white/95 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
        <div className="flex items-center gap-2.5">
          <div className="min-w-0 shrink-0 pe-1">
            <p className="tabular-nums text-[15px] font-bold leading-none text-[#141413]">
              {formatBHD(unitPrice)}
            </p>
            <p className="mt-0.5 text-[10px] font-medium text-[#6D6D67]">{t.currency}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              onAdd(
                product,
                variant,
                customName.trim(),
                product.personalizable ? thread : undefined,
                false
              )
            }
            className="btn-press flex h-12 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#3F5A48] px-3 text-[13px] font-semibold text-white whitespace-nowrap"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.85} />
            <span>{t.addToBag}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onAdd(
                product,
                variant,
                customName.trim(),
                product.personalizable ? thread : undefined,
                true
              )
            }
            className="btn-press flex h-12 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#141413] bg-white px-4 text-[13px] font-semibold text-[#141413] whitespace-nowrap"
          >
            <Zap className="h-4 w-4 shrink-0" strokeWidth={1.85} />
            <span>{t.buyNow}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
