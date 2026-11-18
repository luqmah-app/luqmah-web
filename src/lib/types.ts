export type ProductStatus = "UNKNOWN" | "DOUBTFUL" | "HALAL" | "HARAM";

export type Role = "USER" | "ADMIN" | "SCHOLAR";

export interface Product {
  id: number;
  barcode: string;
  name: string;
  company: string;
  manufacturerEmail: string | null;
  ingredients: string;
  status: ProductStatus;
  verdictReason: string | null;
  flaggedIngredients: string[];
  disclaimers: string[];
  reVerifying: boolean;
  dataSource: DataSource | null;
  /** When the verdict is next re-checked. */
  expiresAt: string | null;
}

export type DataSource = "OPEN_FOOD_FACTS" | "MANUFACTURER" | "MANUAL";

export interface PendingReply {
  replyId: number;
  productId: number;
  productName: string;
  company: string;
  currentStatus: ProductStatus;
  subject: string;
  body: string;
  receivedAt: string;
  suggestedStatus: ProductStatus | null;
  suggestedReason: string | null;
}

export interface PendingOutreach {
  productId: number;
  productName: string;
  company: string;
  barcode: string;
  manufacturerEmail: string;
}

export interface NoReplyOutreach {
  productId: number;
  productName: string;
  company: string;
  manufacturerEmail: string;
  sentAt: string;
  daysWaiting: number;
}

export interface MissingContactCompany {
  company: string;
  productCount: number;
  products: { productId: number; productName: string; barcode: string }[];
}

export interface CompanyContact {
  id: number;
  companyName: string;
  market: string;
  email: string;
  source: "HUNTER" | "MANUAL";
  score: number | null;
  updatedAt: string;
}

export interface VerdictHistoryEntry {
  id: number;
  previousStatus: ProductStatus | null;
  newStatus: ProductStatus;
  changedAt: string;
}

export interface Me {
  email: string;
  role: Role;
}
