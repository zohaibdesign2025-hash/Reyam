export type Lang = 'en' | 'ar';

export type CategoryId = 'all' | 'knitwear' | 'named' | 'reception' | 'keepsakes';

export type StageView =
  | 'product'
  | 'checkout'
  | 'confirmed'
  | 'filters'
  | 'info'
  | 'options';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'name-asc'
  | 'name-desc'
  | 'ready';

export type PriceRange = 'all' | 'under-35' | '35-60' | 'over-60';

export type FulfillmentMethod = 'pickup' | 'delivery';

export type PaymentMethod = 'benefit' | 'card' | 'cod';

export interface FulfillmentState {
  method: FulfillmentMethod;
  branchId: string;
  pickupSlot: string;
  areaId: string;
}

export interface ProductVariant {
  id: string;
  labelEn: string;
  labelAr: string;
  priceDelta: number;
}

export interface ThreadColor {
  id: string;
  labelEn: string;
  labelAr: string;
  hex: string;
}

export interface Product {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  nameEn: string;
  nameAr: string;
  shortEn: string;
  shortAr: string;
  descriptionEn: string;
  descriptionAr: string;
  specEn: string;
  specAr: string;
  leadTimeEn: string;
  leadTimeAr: string;
  price: number;
  images: string[];
  personalizable: boolean;
  defaultNameSample?: string;
  variants: ProductVariant[];
}

export interface CartItem {
  key: string;
  productId: string;
  nameEn: string;
  nameAr: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variantLabelEn: string;
  variantLabelAr: string;
  customName: string;
  threadLabelEn?: string;
  threadLabelAr?: string;
}

export interface Branch {
  id: string;
  nameEn: string;
  nameAr: string;
  addressEn: string;
  addressAr: string;
  hoursEn: string;
  hoursAr: string;
  phone: string;
}

export interface DeliveryArea {
  id: string;
  nameEn: string;
  nameAr: string;
  fee: number;
  etaEn: string;
  etaAr: string;
}

export interface OrderReceipt {
  id: string;
  createdAt: string;
  items: CartItem[];
  method: FulfillmentMethod;
  branchId?: string;
  pickupSlot?: string;
  areaId?: string;
  address?: {
    block: string;
    road: string;
    house: string;
  };
  customerName: string;
  customerPhone: string;
  payment: PaymentMethod;
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  promoCode?: string;
}
