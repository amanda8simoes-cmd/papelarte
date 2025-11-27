
// types.ts
export type View = 'centro-de-operacoes' | 'materials' | 'movements' | 'map' | 'suppliers' | 'users' | 'chat' | 'reports' | 'purchaseOrders' | 'invoices' | 'forecasting';

export interface Material {
  id: string;
  name: string;
  description: string;
  quantity: number;
  minQuantity: number;
  price: number;
  sellingPrice: number;
  createdAt: string;
  currentLocation?: string;
}

export enum MovementType {
  In = 'Entrada',
  Out = 'Saída',
}

export interface Location {
  latitude: number;
  longitude: number;
}

export interface Movement {
  id:string;
  materialId: string;
  userId: string;
  type: MovementType;
  quantity: number;
  timestamp: string;
  location?: Location;
  invoiceNumber?: string;
  invoicePhoto?: string;
  supplierId?: string;
  storeLocation?: string;
  purchaseOrderId?: string; // Link to PO
}

export interface Alert {
  type: 'low' | 'stale' | 'overstock' | 'high-consumption' | 'anomaly';
  materialName: string;
  message: string;
}

export enum Role {
  Admin = 'Administrador',
  Manager = 'Supervisor',
  Viewer = 'Operador',
}

export interface User {
  id: string;
  name: string;
  role: Role;
  password: string;
}

export interface SupplierRating {
  price: number;
  delivery: number;
  quality: number;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  address: string;
  rating: SupplierRating;
  location?: Location;
}

export interface ChatMessage {
    role: 'user' | 'model';
    parts: { text: string }[];
}

export interface ABCReportItem {
    material: Material;
    totalValue: number;
    percentage: number;
    cumulativePercentage: number;
    classification: 'A' | 'B' | 'C';
}

// Purchase Order Types
export enum POStatus {
    Pending = 'Pendente',
    Approved = 'Aprovado',
    Ordered = 'Enviado ao Fornecedor',
    Received = 'Recebido',
    Cancelled = 'Cancelado',
}

export interface PurchaseOrderItem {
    materialId: string;
    quantity: number;
    unitPrice: number;
}

export interface PurchaseOrder {
    id: string;
    supplierId: string;
    items: PurchaseOrderItem[];
    status: POStatus;
    createdAt: string;
    totalValue: number;
}

export interface AIPurchaseOrderSuggestion {
    supplierId: string;
    items: PurchaseOrderItem[];
    reasoning: string;
}

export interface AILayoutSuggestion {
    materialName: string;
    materialId: string;
    suggestedLocation: string;
    reasoning: string;
}

// Fix: Add missing Kit and KitComponent types to resolve errors in components/Kits.tsx
export interface KitComponent {
    materialId: string;
    quantity: number;
}

export interface Kit {
    id: string;
    name: string;
    description: string;
    components: KitComponent[];
    price: number;
}