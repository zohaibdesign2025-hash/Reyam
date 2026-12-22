import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  MapPin,
  Store,
  Truck,
} from 'lucide-react';
import {
  BRANCHES,
  DELIVERY_AREAS,
  FREE_DELIVERY_THRESHOLD,
  PICKUP_SLOTS,
  formatBHD,
} from '../data/reyamCatalog';
import type { FulfillmentState, Lang } from '../types';

interface OrderOptionsStageProps {
  lang: Lang;
  fulfillment: FulfillmentState;
  onChange: (next: FulfillmentState) => void;
  onDone: () => void;
}

export function OrderOptionsStage({
  lang,
  fulfillment,
  onChange,
  onDone,
}: OrderOptionsStageProps) {
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  return (
    <div className="animate-stage-in flex h-full min-h-0 w-full flex-col bg-[#FFFFFF]">
      {/* Header */}
      <div className="shrink-0 border-b border-[#E6E6E2] px-4 pt-2 pb-3 sm:px-6 sm:py-4">
        <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-[#D8D8D2] lg:hidden" aria-hidden="true" />
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onDone}
            className="btn-press inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#666660] hover:text-[#141413]"
          >
            <BackIcon className="h-4 w-4" strokeWidth={1.75} />
            <span>{lang === 'ar' ? 'العودة' : 'Back'}</span>
          </button>

          <h2 className="font-display text-xl font-medium text-[#141413] sm:text-2xl">
            {lang === 'ar' ? 'خيارات الطلب' : 'Order Options'}
          </h2>

          <span className="w-12 sm:w-16" aria-hidden="true" />
        </div>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-6 py-6 sm:px-10">
        <div className="mx-auto max-w-[560px] space-y-6">
          {/* Method Toggle */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-[#ECECE9] p-1.5">
            <button
              type="button"
              onClick={() => onChange({ ...fulfillment, method: 'pickup' })}
              className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all ${
                fulfillment.method === 'pickup'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#666660] hover:text-[#141413]'
              }`}
            >
              <Store className="h-4 w-4" strokeWidth={1.85} />
              <span>{lang === 'ar' ? 'استلام من الفرع' : 'Pickup'}</span>
            </button>

            <button
              type="button"
              onClick={() => onChange({ ...fulfillment, method: 'delivery' })}
              className={`flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all ${
                fulfillment.method === 'delivery'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#666660] hover:text-[#141413]'
              }`}
            >
              <Truck className="h-4 w-4" strokeWidth={1.85} />
              <span>{lang === 'ar' ? 'توصيل' : 'Delivery'}</span>
            </button>
          </div>

          {fulfillment.method === 'pickup' ? (
            <div className="animate-expand-down space-y-6">
              <section>
                <p className="text-xs font-semibold text-[#141413]">
                  {lang === 'ar' ? 'اختر الفرع' : 'Choose a boutique'}
                </p>
                <div className="mt-3 space-y-2.5">
                  {BRANCHES.map((branch) => {
                    const active = fulfillment.branchId === branch.id;
                    return (
                      <button
                        key={branch.id}
                        type="button"
                        onClick={() => onChange({ ...fulfillment, branchId: branch.id })}
                        className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-2xl border p-4 text-start transition-colors ${
                          active
                            ? 'border-[#3F5A48] bg-[#EDF2EE]'
                            : 'border-[#E6E6E2] bg-white hover:border-[#AEB9B1]'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <MapPin
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              active ? 'text-[#3F5A48]' : 'text-[#8C8C85]'
                            }`}
                            strokeWidth={1.8}
                          />
                          <div>
                            <p className="text-sm font-semibold text-[#141413]">
                              {lang === 'ar' ? branch.nameAr : branch.nameEn}
                            </p>
                            <p className="mt-1 text-xs text-[#666660]">
                              {lang === 'ar' ? branch.addressAr : branch.addressEn}
                            </p>
                            <p className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#3F5A48]">
                              <Clock className="h-3 w-3" />
                              <span>{lang === 'ar' ? branch.hoursAr : branch.hoursEn}</span>
                            </p>
                          </div>
                        </div>

                        <span
                          className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            active ? 'bg-[#3F5A48] text-white' : 'border border-[#C8C8C2]'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" strokeWidth={2.5} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <p className="text-xs font-semibold text-[#141413]">
                  {lang === 'ar' ? 'موعد الاستلام المفضل' : 'Scheduled pickup slot'}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  {PICKUP_SLOTS.map((slot) => {
                    const active = fulfillment.pickupSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => onChange({ ...fulfillment, pickupSlot: slot.id })}
                        className={`flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl border px-4 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#141413] bg-[#141413] text-white'
                            : 'border-[#E6E6E2] bg-white text-[#141413] hover:border-[#3F5A48]'
                        }`}
                      >
                        <span>{lang === 'ar' ? slot.labelAr : slot.labelEn}</span>
                        {active && <Check className="h-3.5 w-3.5" strokeWidth={2.25} />}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          ) : (
            <section className="animate-expand-down">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-[#141413]">
                  {lang === 'ar' ? 'منطقة التوصيل في البحرين' : 'Select delivery area'}
                </p>
                <span className="text-[11px] font-medium text-[#3F5A48]">
                  {lang === 'ar'
                    ? `مجاني فوق ${FREE_DELIVERY_THRESHOLD} د.ب`
                    : `Free over ${FREE_DELIVERY_THRESHOLD} BD`}
                </span>
              </div>

              <div className="mt-3 space-y-2">
                {DELIVERY_AREAS.map((area) => {
                  const active = fulfillment.areaId === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => onChange({ ...fulfillment, areaId: area.id })}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl border px-4 py-3.5 text-start transition-colors ${
                        active
                          ? 'border-[#3F5A48] bg-[#EDF2EE]'
                          : 'border-[#E6E6E2] bg-white hover:border-[#AEB9B1]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#141413]">
                          {lang === 'ar' ? area.nameAr : area.nameEn}
                        </p>
                        <p className="mt-0.5 text-[11px] text-[#666660]">
                          {lang === 'ar' ? area.etaAr : area.etaEn}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="tabular-nums text-xs font-semibold text-[#141413]">
                          {formatBHD(area.fee)} {lang === 'ar' ? 'د.ب' : 'BD'}
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full ${
                            active ? 'bg-[#3F5A48] text-white' : 'border border-[#C8C8C2]'
                          }`}
                        >
                          {active && <Check className="h-3 w-3" strokeWidth={2.5} />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Confirm Footer */}
      <div className="shrink-0 border-t border-[#E6E6E2] bg-white/95 px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:px-6 sm:py-4">
        <div className="mx-auto max-w-[560px]">
          <button
            type="button"
            onClick={onDone}
            className="btn-press flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#3F5A48] text-sm font-semibold text-white hover:bg-[#314738]"
          >
            <Check className="h-4 w-4" strokeWidth={2} />
            <span>{lang === 'ar' ? 'حفظ الخيارات' : 'Confirm options'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
