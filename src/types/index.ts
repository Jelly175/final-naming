export type UserRole = 'customer' | 'admin';

export interface User {
  id: number;
  email: string;
  name: string;
  phone?: string;
  role: UserRole;
  is_active: boolean;
  created_at: string;
}

export type NamingFor = 'boy' | 'girl' | 'twins';
export type BabyBorn = 'yes' | 'expected';
export type Priority = 'browse' | 'personalized' | 'complete';
export type AstrologyIncluded = 'yes' | 'no';

export interface AssessmentAnswers {
  namingFor: NamingFor;
  babyBorn: BabyBorn;
  priority: Priority;
  astrologyIncluded: AstrologyIncluded;
}

export interface PackageScore {
  slug: string;
  score: number;
  reasons: string[];
}

export interface RecommendationResult {
  recommendedPackage: string;
  scores: PackageScore[];
  confidence: number;
}

export interface Package {
  id: number;
  slug: string;
  name: string;
  description: string;
  price_paise: number;
  features: string[];
  is_popular: boolean;
  is_active: boolean;
}

export interface Addon {
  id: number;
  slug: string;
  name: string;
  description: string;
  price_paise: number;
  is_active: boolean;
}

export type OrderStatus = 'pending' | 'paid' | 'processing' | 'delivered' | 'cancelled';
export type PaymentStatus = 'created' | 'authorized' | 'captured' | 'failed' | 'refunded';
export type ReportStatus = 'pending' | 'generating' | 'ready' | 'delivered';
export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';

export interface Order {
  id: number;
  order_number: string;
  user_id?: number;
  package_id: number;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  subtotal_paise: number;
  total_paise: number;
  status: OrderStatus;
  delivery_expected_at?: string;
  created_at: string;
  package?: Package;
  addons?: Addon[];
}

export interface Payment {
  id: number;
  order_id: number;
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  amount_paise: number;
  status: PaymentStatus;
  paid_at?: string;
}

export interface Report {
  id: number;
  order_id: number;
  title: string;
  description?: string;
  file_path?: string;
  file_name?: string;
  status: ReportStatus;
  delivered_at?: string;
}

export interface SupportTicket {
  id: number;
  ticket_number: string;
  subject: string;
  message: string;
  status: TicketStatus;
  priority: 'low' | 'medium' | 'high';
  created_at: string;
}

export interface JWTPayload {
  userId: number;
  email: string;
  role: UserRole;
}
