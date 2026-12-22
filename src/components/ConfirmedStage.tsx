import { Check, Copy, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { BRANCHES, COPY, PICKUP_SLOTS, formatBHD } from '../data/reyamCatalog';
import type { Lang, OrderReceipt } from '../types';

interface ConfirmedStageProps {
  lang: Lang;
  receipt: OrderReceipt;
  onNewOrder: () => void;
}

export function ConfirmedStage({ lang, receipt, onNewOrder }: ConfirmedStageProps) {
  const t = COPY[lang];
  const [copied, setCopied] = useState(false);

  const branch = BRANCHES.find((b) => b.id === receipt.branchId);
  const slot = PICKUP_SLOTS.find((s) => s.id === receipt.pickupSlot);

  const handleCopy = async () => {
    const lines = receipt.items
      .map((item) => {
        const name = lang === 'ar' ? item.nameAr : item.nameEn;
        const custom = item.customName ? ` [${item.customName}]` : '';
        return `${item.quantity}x ${name}${custom} — ${formatBHD(
          item.unitPrice * item.quantity
        )} ${t.currency}`;
      })
      .join('\n');

    const text = `${t.brand} (${t.since}) · #${receipt.id}\n${lines}\n${t.total}: ${formatBHD(
      receipt.total
    )} ${t.currency}\n${receipt.customerName} · ${receipt.customerPhone}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback confirmation
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="animate-stage-in no-scrollbar flex h-full w-full items-center justify-center overflow-y-auto bg-[#F4F4F2] p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:p-6">
      <div className="w-full max-w-[440px] rounded-3xl border border-[#E4E4E0] bg-white p-6 text-center shadow-sm sm:p-7">
        <div className="animate-check-pop mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF2EE] text-[#3F5A48]">
          <Check className="h-7 w-7" strokeWidth={2.2} />
        </div>

        <h2 className="mt-4 font-display text-3xl font-medium text-[#141413]">
          {t.confirmTitle}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#666660]">{t.confirmDesc}</p>

        <div className="mt-6 rounded-2xl bg-[#F4F4F2] p-4 text-start text-xs">
          <div className="flex items-center justify-between border-b border-[#E4E4E0] pb-2.5">
            <span className="text-[#666660]">{t.orderRef}</span>
            <span className="tabular-nums font-semibold text-[#141413]">#{receipt.id}</span>
          </div>

          <ul className="divide-y divide-[#E4E4E0] py-1.5">
            {receipt.items.map((item) => (
              <li key={item.key} className="flex items-baseline justify-between gap-2 py-2">
                <div className="min-w-0">
                  <p className="truncate font-medium text-[#141413]">
                    <span className="tabular-nums">{item.quantity}×</span>{' '}
                    {lang === 'ar' ? item.nameAr : item.nameEn}
                  </p>
                  {item.customName && (
                    <p className="mt-0.5 text-[11px] text-[#C45C3E]">{item.customName}</p>
                  )}
                </div>
                <span className="tabular-nums shrink-0 text-[#666660]">
                  {formatBHD(item.unitPrice * item.quantity)} {t.currency}
                </span>
              </li>
            ))}
          </ul>

          <div className="space-y-1 border-t border-[#E4E4E0] pt-2.5">
            <div className="flex justify-between text-[#666660]">
              <span>{t.fulfillmentLabel}</span>
              <span className="font-medium text-[#141413]">
                {receipt.method === 'pickup'
                  ? `${lang === 'ar' ? branch?.nameAr : branch?.nameEn}${
                      slot ? ` · ${lang === 'ar' ? slot.labelAr : slot.labelEn}` : ''
                    }`
                  : t.deliveryLabel}
              </span>
            </div>
            <div className="flex justify-between pt-1.5 text-sm font-semibold text-[#141413]">
              <span>{t.total}</span>
              <span className="tabular-nums">
                {formatBHD(receipt.total)} {t.currency}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="btn-press flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#3F5A48] bg-white text-xs font-semibold text-[#3F5A48] hover:bg-[#EDF2EE] sm:h-11"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? t.copied : t.copySummary}</span>
          </button>

          <button
            type="button"
            onClick={onNewOrder}
            className="btn-press flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] text-xs font-semibold text-white hover:bg-[#314738] sm:h-11"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.85} />
            <span>{t.newOrder}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
