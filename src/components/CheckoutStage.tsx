import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Store,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useState } from 'react';
import {
  BRANCHES,
  COPY,
  DELIVERY_AREAS,
  FREE_DELIVERY_THRESHOLD,
  PICKUP_SLOTS,
  PROMO_CODES,
  formatBHD,
} from '../data/reyamCatalog';
import type {
  CartItem,
  FulfillmentState,
  Lang,
  OrderReceipt,
  PaymentMethod,
} from '../types';

interface CheckoutStageProps {
  lang: Lang;
  items: CartItem[];
  fulfillment: FulfillmentState;
  onChangeFulfillment: (next: FulfillmentState) => void;
  onBack: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (receipt: OrderReceipt) => void;
}

export function CheckoutStage({
  lang,
  items,
  fulfillment,
  onChangeFulfillment,
  onBack,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: CheckoutStageProps) {
  const t = COPY[lang];
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const { method, branchId, pickupSlot, areaId } = fulfillment;
  const setMethod = (next: FulfillmentState['method']) =>
    onChangeFulfillment({ ...fulfillment, method: next });
  const setBranchId = (next: string) =>
    onChangeFulfillment({ ...fulfillment, branchId: next });
  const setPickupSlot = (next: string) =>
    onChangeFulfillment({ ...fulfillment, pickupSlot: next });
  const setAreaId = (next: string) =>
    onChangeFulfillment({ ...fulfillment, areaId: next });
  const [block, setBlock] = useState('');
  const [road, setRoad] = useState('');
  const [house, setHouse] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [payment, setPayment] = useState<PaymentMethod>('benefit');
  const [promoOpen, setPromoOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState(false);
  const [validationError, setValidationError] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.unitPrice * i.quantity, 0);
  const area = DELIVERY_AREAS.find((a) => a.id === areaId) ?? DELIVERY_AREAS[0];
  const freeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    method === 'delivery' && items.length > 0 ? (freeDelivery ? 0 : area.fee) : 0;

  let discount = 0;
  if (appliedPromo && PROMO_CODES[appliedPromo]) {
    const val = PROMO_CODES[appliedPromo].discount;
    discount = val < 1 ? subtotal * val : Math.min(subtotal, val);
  }
  const total = Math.max(0, subtotal - discount + deliveryFee);
  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError(false);
    } else {
      setPromoError(true);
    }
  };

  const handleSubmit = () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    const receipt: OrderReceipt = {
      id: `RY-${Math.floor(2400 + Math.random() * 7500)}`,
      createdAt: new Date().toLocaleTimeString(lang === 'ar' ? 'ar-BH' : 'en-BH', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...items],
      method,
      branchId: method === 'pickup' ? branchId : undefined,
      pickupSlot: method === 'pickup' ? pickupSlot : undefined,
      areaId: method === 'delivery' ? areaId : undefined,
      address: method === 'delivery' ? { block, road, house } : undefined,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      payment,
      subtotal,
      discount,
      deliveryFee,
      total,
      promoCode: appliedPromo ?? undefined,
    };
    onPlaceOrder(receipt);
  };

  return (
    <div className="animate-stage-in flex h-full min-h-0 w-full flex-col bg-[#FFFFFF]">
      {/* Header */}
      <div className="shrink-0 border-b border-[#E6E6E2] px-4 pt-2 pb-3 sm:px-6 sm:py-4">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#D8D8D2] lg:hidden" aria-hidden="true" />
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBack}
            className="btn-press inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#666660] hover:text-[#141413]"
          >
            <BackIcon className="h-4 w-4" strokeWidth={1.75} />
            <span>{t.backToShop}</span>
          </button>

          <h2 className="font-display text-xl font-medium text-[#141413] sm:text-2xl">
            {t.checkoutTitle}
          </h2>

          <span className="tabular-nums text-xs font-medium text-[#666660]">
            {t.itemsCount(items.reduce((s, i) => s + i.quantity, 0))}
          </span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
          <h3 className="font-display text-3xl font-medium text-[#141413]">{t.emptyBagTitle}</h3>
          <p className="mt-2 max-w-[34ch] text-sm text-[#666660]">{t.emptyBagDesc}</p>
          <button
            type="button"
            onClick={onBack}
            className="mt-6 inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-[#3F5A48] px-6 text-sm font-semibold text-white hover:bg-[#314738]"
          >
            <BackIcon className="h-4 w-4 shrink-0" strokeWidth={1.85} />
            <span>{t.backToShop}</span>
          </button>
        </div>
      ) : (
        <div className="no-scrollbar grid min-h-0 flex-1 grid-cols-1 overflow-y-auto xl:grid-cols-[1fr_1.05fr]">
          {/* Bag Items Column */}
          <div className="flex flex-col justify-between border-[#E4E4E0] bg-[#F4F4F2]/60 p-4 sm:p-7 xl:border-e">
            <div>
              <p className="text-xs font-semibold text-[#141413]">{t.yourBag}</p>
              <ul className="mt-3 space-y-3">
                {items.map((item) => {
                  const name = lang === 'ar' ? item.nameAr : item.nameEn;
                  const variant = lang === 'ar' ? item.variantLabelAr : item.variantLabelEn;
                  const threadLabel = lang === 'ar' ? item.threadLabelAr : item.threadLabelEn;
                  return (
                    <li
                      key={item.key}
                      className="flex gap-3 rounded-2xl border border-[#E4E4E0] bg-white p-3"
                    >
                      <div className="h-16 w-14 shrink-0 overflow-hidden rounded-xl bg-[#ECECE9]">
                        <img
                          src={item.image}
                          alt={name}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate text-xs font-semibold text-[#141413]">
                              {name}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#666660]">{variant}</p>
                            {item.customName && (
                              <p className="mt-0.5 text-[11px] font-medium text-[#C45C3E]">
                                {item.customName}
                                {threadLabel ? ` · ${threadLabel}` : ''}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remove ${name}`}
                            className="cursor-pointer p-1 text-[#8C8C85] transition-colors hover:text-[#C45C3E]"
                          >
                            <Trash2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-[#E4E4E0] bg-[#F4F4F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, -1)}
                              aria-label="Decrease quantity"
                              className="btn-press flex h-8 w-8 cursor-pointer items-center justify-center text-[#141413] sm:h-6 sm:w-6"
                            >
                              <Minus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                            </button>
                            <span
                              key={item.quantity}
                              className="animate-badge-bump min-w-[24px] text-center tabular-nums text-xs font-semibold sm:min-w-[22px] sm:text-[11px]"
                            >
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.key, 1)}
                              aria-label="Increase quantity"
                              className="btn-press flex h-8 w-8 cursor-pointer items-center justify-center text-[#141413] sm:h-6 sm:w-6"
                            >
                              <Plus className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
                            </button>
                          </div>

                          <span className="tabular-nums text-xs font-semibold text-[#141413]">
                            {formatBHD(item.unitPrice * item.quantity)} {t.currency}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Promo Code */}
            <div className="mt-5 border-t border-[#E4E4E0] pt-4">
              {appliedPromo ? (
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#3F5A48]">
                    <Tag className="h-3.5 w-3.5" />
                    {appliedPromo} ·{' '}
                    {lang === 'ar'
                      ? PROMO_CODES[appliedPromo].labelAr
                      : PROMO_CODES[appliedPromo].labelEn}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setAppliedPromo(null);
                      setPromoInput('');
                    }}
                    className="cursor-pointer text-[#666660] underline"
                  >
                    {t.promoRemove}
                  </button>
                </div>
              ) : !promoOpen ? (
                <button
                  type="button"
                  onClick={() => setPromoOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#666660] hover:text-[#141413]"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>{t.promoToggle}</span>
                </button>
              ) : (
                <div className="animate-expand-down">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError(false);
                      }}
                      placeholder={t.promoPlaceholder}
                      className="h-10 flex-1 rounded-xl border border-[#E4E4E0] bg-white px-3 text-[16px] uppercase focus:border-[#3F5A48] focus:outline-none sm:h-9 sm:text-xs"
                    />
                    <button
                      type="button"
                      onClick={handleApplyPromo}
                      className="btn-press h-10 cursor-pointer rounded-xl border border-[#3F5A48] px-4 text-xs font-semibold text-[#3F5A48] hover:bg-[#EDF2EE] sm:h-9"
                    >
                      {t.promoApply}
                    </button>
                  </div>
                  {promoError && (
                    <p className="mt-1.5 text-[11px] font-medium text-[#C45C3E]">
                      {t.promoInvalid}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Fulfillment + Payment + Live Receipt Column */}
          <div className="flex flex-col justify-between p-4 sm:p-7">
            <div className="space-y-4">
              {/* Segmented Pickup / Delivery */}
              <div>
                <p className="text-xs font-semibold text-[#141413]">{t.fulfillmentLabel}</p>
                <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-[#F4F4F2] p-1">
                  <button
                    type="button"
                    onClick={() => setMethod('pickup')}
                    className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      method === 'pickup'
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#666660] hover:text-[#141413]'
                    }`}
                  >
                    <Store className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{t.pickupLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMethod('delivery')}
                    className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      method === 'delivery'
                        ? 'bg-white text-[#141413] shadow-xs'
                        : 'text-[#666660] hover:text-[#141413]'
                    }`}
                  >
                    <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />
                    <span>{t.deliveryLabel}</span>
                  </button>
                </div>

                {method === 'pickup' ? (
                  <div className="animate-expand-down mt-3 space-y-3">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {BRANCHES.map((branch) => {
                        const active = branch.id === branchId;
                        return (
                          <button
                            key={branch.id}
                            type="button"
                            onClick={() => setBranchId(branch.id)}
                            className={`cursor-pointer rounded-xl border p-3 text-start transition-colors ${
                              active
                                ? 'border-[#3F5A48] bg-[#EDF2EE]'
                                : 'border-[#E4E4E0] bg-white hover:border-[#AEB9B1]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <p className="truncate text-xs font-semibold text-[#141413]">
                                {lang === 'ar' ? branch.nameAr : branch.nameEn}
                              </p>
                              {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#3F5A48]" />}
                            </div>
                            <p className="mt-0.5 truncate text-[11px] text-[#666660]">
                              {lang === 'ar' ? branch.hoursAr : branch.hoursEn}
                            </p>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                      {PICKUP_SLOTS.map((slot) => {
                        const active = slot.id === pickupSlot;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setPickupSlot(slot.id)}
                            className={`h-8 cursor-pointer rounded-lg border px-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                              active
                                ? 'border-[#141413] bg-[#141413] text-white'
                                : 'border-[#E4E4E0] bg-white text-[#666660] hover:border-[#3F5A48]'
                            }`}
                          >
                            {lang === 'ar' ? slot.labelAr : slot.labelEn}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="animate-expand-down mt-3 space-y-2.5">
                    <p className="text-[11px] font-medium text-[#3F5A48]">
                      {freeDelivery ? t.freeUnlocked : t.freeHint(formatBHD(remaining))}
                    </p>
                    <select
                      value={areaId}
                      onChange={(e) => setAreaId(e.target.value)}
                      className="h-11 w-full rounded-xl border border-[#E4E4E0] bg-white px-3 text-[16px] font-medium text-[#141413] focus:border-[#3F5A48] focus:outline-none sm:h-10 sm:text-xs"
                    >
                      {DELIVERY_AREAS.map((a) => (
                        <option key={a.id} value={a.id}>
                          {lang === 'ar' ? a.nameAr : a.nameEn} ·{' '}
                          {freeDelivery ? t.free : `${formatBHD(a.fee)} ${t.currency}`}
                        </option>
                      ))}
                    </select>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={block}
                        onChange={(e) => setBlock(e.target.value)}
                        placeholder={t.block}
                        className="h-10 rounded-xl border border-[#E4E4E0] bg-white px-3 text-[16px] focus:border-[#3F5A48] focus:outline-none sm:h-9 sm:text-xs"
                      />
                      <input
                        type="text"
                        value={road}
                        onChange={(e) => setRoad(e.target.value)}
                        placeholder={t.road}
                        className="h-10 rounded-xl border border-[#E4E4E0] bg-white px-3 text-[16px] focus:border-[#3F5A48] focus:outline-none sm:h-9 sm:text-xs"
                      />
                      <input
                        type="text"
                        value={house}
                        onChange={(e) => setHouse(e.target.value)}
                        placeholder={t.house}
                        className="h-10 rounded-xl border border-[#E4E4E0] bg-white px-3 text-[16px] focus:border-[#3F5A48] focus:outline-none sm:h-9 sm:text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Contact */}
              <div className="border-t border-[#E4E4E0] pt-3.5">
                <p className="text-xs font-semibold text-[#141413]">{t.contactLabel}</p>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (validationError) setValidationError(false);
                    }}
                    placeholder={t.namePlaceholder}
                    className="h-11 rounded-xl border border-[#E4E4E0] bg-white px-3.5 text-[16px] text-[#141413] focus:border-[#3F5A48] focus:outline-none sm:h-10 sm:text-xs"
                  />
                  <input
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      if (validationError) setValidationError(false);
                    }}
                    placeholder={t.phonePlaceholder}
                    className="h-11 rounded-xl border border-[#E4E4E0] bg-white px-3.5 text-[16px] text-[#141413] focus:border-[#3F5A48] focus:outline-none sm:h-10 sm:text-xs"
                  />
                </div>
                {validationError && (
                  <p className="animate-expand-down mt-1.5 text-[11px] font-medium text-[#C45C3E]">
                    {t.validationError}
                  </p>
                )}
              </div>

              {/* Payment */}
              <div className="border-t border-[#E4E4E0] pt-3.5">
                <p className="text-xs font-semibold text-[#141413]">{t.paymentLabel}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'benefit', label: t.payBenefit, Icon: Smartphone },
                      { id: 'card', label: t.payCard, Icon: CreditCard },
                      { id: 'cod', label: t.payCod, Icon: Banknote },
                    ] as const
                  ).map(({ id, label, Icon }) => {
                    const active = payment === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setPayment(id)}
                        className={`btn-press flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 text-xs font-medium whitespace-nowrap sm:min-h-[38px] ${
                          active
                            ? 'border-[#3F5A48] bg-[#EDF2EE] text-[#141413]'
                            : 'border-[#E4E4E0] bg-white text-[#666660] hover:border-[#AEB9B1]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live transparent BHD receipt */}
            <div className="mt-5 border-t border-[#E4E4E0] pt-4">
              <div className="space-y-1 text-xs text-[#666660]">
                <div className="flex justify-between">
                  <span>{t.subtotal}</span>
                  <span className="tabular-nums">
                    {formatBHD(subtotal)} {t.currency}
                  </span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#3F5A48]">
                    <span>{t.discount}</span>
                    <span className="tabular-nums">
                      -{formatBHD(discount)} {t.currency}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>{t.delivery}</span>
                  <span className="tabular-nums">
                    {deliveryFee === 0 ? t.free : `${formatBHD(deliveryFee)} ${t.currency}`}
                  </span>
                </div>
              </div>

              <div className="mt-2.5 flex items-baseline justify-between border-t border-[#E4E4E0] pt-2.5">
                <span className="text-sm font-semibold text-[#141413]">{t.total}</span>
                <span className="tabular-nums text-lg font-semibold text-[#141413]">
                  {formatBHD(total)} {t.currency}
                </span>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="btn-press mt-3 hidden h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] px-5 text-sm font-semibold text-white hover:bg-[#314738] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3F5A48] focus-visible:ring-offset-2 lg:flex"
              >
                <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.85} />
                <span>
                  {t.placeOrder} · {formatBHD(total)} {t.currency}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sticky Bottom Place Order Bar for Effortless Mobile Checkout */}
      {items.length > 0 && (
        <div className="shrink-0 border-t border-[#E6E6E2] bg-white/95 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md lg:hidden">
          <button
            type="button"
            onClick={handleSubmit}
            className="btn-press flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] px-5 text-sm font-semibold text-white"
          >
            <ShieldCheck className="h-4 w-4 shrink-0" strokeWidth={1.85} />
            <span className="tabular-nums">
              {t.placeOrder} · {formatBHD(total)} {t.currency}
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
