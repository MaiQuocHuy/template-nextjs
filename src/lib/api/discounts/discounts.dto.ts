/**
 * DTO for creating a new discount
 */
export interface CreateDiscountDto {
  code: string;
  discountPercent: number;
  description?: string;
  type: "REFERRAL" | "GENERAL";
  startDate?: string;
  endDate?: string;
  usageLimit?: number;
  perUserLimit?: number;
  isActive?: boolean;
}

/**
 * DTO for updating an existing discount
 */
export interface UpdateDiscountDto {
  code?: string;
  discountPercent?: number;
  description?: string;
  type?: "REFERRAL" | "GENERAL";
  startDate?: string;
  endDate?: string;
  usageLimit?: number;
  perUserLimit?: number;
  isActive?: boolean;
}
