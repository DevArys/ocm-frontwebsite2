export type CouponEligibility =
  | "NEW_USER"
  | "REPEAT_USER"
  | "FIRST_ORDER"
  | "ALL_USERS";

export interface Coupon {
  code: string;
  discountType: "PERCENTAGE" | "FLAT";
  discountValue: number;
  eligibility: CouponEligibility;
  minOrderValue?: number;
  maxDiscountAmount?: number;
  maxUsagePerUser?: number;
  expiresAt?: string;
}
