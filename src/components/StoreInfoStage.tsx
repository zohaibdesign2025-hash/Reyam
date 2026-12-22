import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Camera,
  Check,
  Clock,
  CreditCard,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { BRANCHES, COPY } from '../data/reyamCatalog';
import type { Lang } from '../types';

interface StoreInfoStageProps {
  lang: Lang;
  onBack: () => void;
}

export function StoreInfoStage({ lang, onBack }: StoreInfoStageProps) {
  const t = COPY[lang];
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyAction = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Safe fallback
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  const contactItems = [
    {
      id: 'call',
      labelEn: 'Call us',
      labelAr: 'اتصل بنا',
      value: '+973 1758 1981',
      Icon: Phone,
      tint: 'text-[#3F5A48] bg-[#EDF2EE]',
    },
    {
      id: 'support',
      labelEn: 'Customer service',
      labelAr: 'خدمة العملاء',
      value: '+973 3358 1981',
      Icon: Headphones,
      tint: 'text-[#C45C3E] bg-[#F7ECE7]',
    },
    {
      id: 'whatsapp',
      labelEn: 'WhatsApp',
      labelAr: 'واتساب',
      value: '+973 3358 1981',
      Icon: MessageCircle,
      tint: 'text-[#2F6A4A] bg-[#EAF4EE]',
    },
    {
      id: 'email',
      labelEn: 'Email',
      labelAr: 'البريد الإلكتروني',
      value: 'orders@reyam.bh',
      Icon: Mail,
      tint: 'text-[#4C5C68] bg-[#EEF1F3]',
    },
    {
      id: 'instagram',
      labelEn: 'Instagram',
      labelAr: 'إنستغرام',
      value: '@reyam_bh',
      Icon: Instagram,
      tint: 'text-[#A64B6B] bg-[#F8ECF0]',
    },
    {
      id: 'snapchat',
      labelEn: 'Snapchat',
      labelAr: 'سناب شات',
      value: '@reyam_bh',
      Icon: Camera,
      tint: 'text-[#8C7016] bg-[#FAF4DE]',
    },
  ];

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
            <span>{lang === 'ar' ? 'العودة' : 'Back'}</span>
          </button>

          <h2 className="font-display text-xl font-medium text-[#141413] sm:text-2xl">
            {lang === 'ar' ? 'معلومات المتجر' : 'Store Information'}
          </h2>

          <span className="w-12 sm:w-16" aria-hidden="true" />
        </div>
      </div>

      <div className="no-scrollbar flex-1 overflow-y-auto px-4 py-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-10 sm:py-6">
        <div className="mx-auto max-w-[640px] space-y-6">
          {/* Heritage Brand Card */}
          <div className="rounded-2xl border border-[#E6E6E2] bg-white p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-[#141413] px-2">
                <img
                  src="/assets/reyam-logo-white.svg"
                  alt="Reyam"
                  className="h-auto w-12 select-none object-contain"
                  draggable={false}
                />
                <span className="mt-1 text-[8px] font-medium tracking-[0.14em] text-white/65">
                  1981
                </span>
              </div>

              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#6D6D67]">
                  {lang === 'ar' ? 'مملكة البحرين' : 'Kingdom of Bahrain'} · {t.since}
                </p>
                <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#141413]">
                  {lang === 'ar' ? 'بوتيك ريام لمستلزمات المواليد' : 'Reyam Baby & Gifting Atelier'}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#666660]">
                  {lang === 'ar'
                    ? 'متخصصون في تجهيزات المواليد، استقبال المستشفى، والتطريز الفاخر بالأسماء العربية.'
                    : 'Bespoke newborn knitwear, hospital reception styling, and custom Arabic name embroidery.'}
                </p>
              </div>
            </div>

            {/* Accepted Payments */}
            <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[#E6E6E2] pt-4 text-xs text-[#666660]">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-3.5 w-3.5 text-[#3F5A48]" strokeWidth={1.8} />
                <span>BenefitPay</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard className="h-3.5 w-3.5 text-[#3F5A48]" strokeWidth={1.8} />
                <span>Card / Apple Pay</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Banknote className="h-3.5 w-3.5 text-[#3F5A48]" strokeWidth={1.8} />
                <span>{lang === 'ar' ? 'الدفع عند الاستلام' : 'Cash on delivery'}</span>
              </span>
            </div>
          </div>

          {/* Branches */}
          <section>
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'فروعنا' : 'Our branches'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {BRANCHES.map((branch) => {
                const isCopied = copiedId === `branch-${branch.id}`;
                return (
                  <div
                    key={branch.id}
                    className="rounded-2xl border border-[#E6E6E2] bg-white p-4"
                  >
                    <div className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3F5A48]"
                        strokeWidth={1.8}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#141413]">
                          {lang === 'ar' ? branch.nameAr : branch.nameEn}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#666660]">
                          {lang === 'ar' ? branch.addressAr : branch.addressEn}
                        </p>
                        <p className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#3F5A48]">
                          <Clock className="h-3.5 w-3.5" strokeWidth={1.8} />
                          <span>{lang === 'ar' ? branch.hoursAr : branch.hoursEn}</span>
                        </p>
                      </div>
                    </div>

                    <div className="mt-3.5 flex gap-2 border-t border-[#E6E6E2] pt-3">
                      <button
                        type="button"
                        onClick={() => handleCopyAction(`branch-${branch.id}`, branch.phone)}
                        className="flex h-8 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#F4F4F2] text-[11px] font-semibold text-[#141413] transition-colors hover:bg-[#ECECE9]"
                      >
                        {isCopied ? (
                          <Check className="h-3 w-3 text-[#3F5A48]" />
                        ) : (
                          <Phone className="h-3 w-3" />
                        )}
                        <span dir="ltr" className="tabular-nums">
                          {isCopied
                            ? lang === 'ar'
                              ? 'تم النسخ'
                              : 'Copied'
                            : branch.phone}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Connect With Us Grid */}
          <section>
            <p className="text-xs font-semibold text-[#141413]">
              {lang === 'ar' ? 'تواصل معنا' : 'Connect with us'}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {contactItems.map(({ id, labelEn, labelAr, value, Icon, tint }) => {
                const isCopied = copiedId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleCopyAction(id, value)}
                    className="flex min-h-[56px] cursor-pointer items-center gap-3 rounded-xl border border-[#E6E6E2] bg-white px-4 py-3 text-start transition-colors hover:border-[#3F5A48]"
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${tint}`}
                    >
                      {isCopied ? (
                        <Check className="h-4 w-4 text-[#3F5A48]" strokeWidth={2} />
                      ) : (
                        <Icon className="h-4 w-4" strokeWidth={1.85} />
                      )}
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#141413]">
                        {lang === 'ar' ? labelAr : labelEn}
                      </p>
                      <p dir="ltr" className="truncate text-[11px] text-[#6D6D67]">
                        {isCopied
                          ? lang === 'ar'
                            ? 'تم نسخ البيانات'
                            : 'Copied to clipboard'
                          : value}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
