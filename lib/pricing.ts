export type SizeId = "small" | "medium" | "large" | "xl"

export const SIZES: Record<SizeId, { label: string; dimensions: string; price: number }> = {
  small: { label: "Small", dimensions: '12" × 12"', price: 150 },
  medium: { label: "Medium", dimensions: '16" × 16"', price: 250 },
  large: { label: "Large", dimensions: '20" × 20"', price: 400 },
  xl: { label: "XL", dimensions: '24"+ custom', price: 600 },
}

export function isValidSize(value: string): value is SizeId {
  return value in SIZES
}
