import type { CustomerModel } from './CustomerModel';

export interface EsimRedemptionModel {
    id: string;
    customer_id: string;
    order_id: string;
    client_order_no: string;
    iccid: string;
    activation_id: string;
    quota_mb: number;
    remaining_mb: number;
    sku: string;
    network: string;
    expiry_date: string;
    status: string;
    created_at: string;
    updated_at: string;
    customer: CustomerModel;
    order_plan?: string;
}