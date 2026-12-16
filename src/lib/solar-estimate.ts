export const PROPERTY_TYPES = [
  "Residential",
  "Commercial",
  "Industrial",
  "Agriculture",
  "Institution",
] as const;

export type PropertyType = (typeof PROPERTY_TYPES)[number];

export type SolarEstimate = {
  systemKw: number;
  cost: number;
  subsidy: number;
  net: number;
  monthlySavings: number;
  paybackYears: number;
  annualKwh: number;
  co2: number;
  batteryKwh: number;
};

export const ESTIMATE_ASSUMPTIONS = {
  tariffPerKwh: 8,
  peakSunHours: 4.5,
  billOffsetFraction: 0.9,
  co2KgPerKwh: 0.82,
} as const;

const RATE_PER_KW: Record<PropertyType, number> = {
  Residential: 55000,
  Commercial: 48000,
  Industrial: 42000,
  Agriculture: 50000,
  Institution: 50000,
};

export function subsidyFor(kw: number) {
  if (kw <= 0) return 0;
  if (kw < 2) return 30000;
  if (kw < 3) return 60000;
  return 78000;
}

export function buildEstimate(
  billRupees: number,
  propertyType: PropertyType,
  backup: string,
): SolarEstimate | null {
  if (!Number.isFinite(billRupees) || billRupees < 500) return null;

  const { tariffPerKwh, peakSunHours, billOffsetFraction, co2KgPerKwh } =
    ESTIMATE_ASSUMPTIONS;
  const monthlyKwh = billRupees / tariffPerKwh;
  const dailyKwh = monthlyKwh / 30;
  const systemKw = Math.max(1, Math.round((dailyKwh / peakSunHours) * 2) / 2);
  const cost = Math.round(systemKw * RATE_PER_KW[propertyType]);
  const subsidy = propertyType === "Residential" ? subsidyFor(systemKw) : 0;
  const net = Math.max(0, cost - subsidy);
  const monthlySavings = Math.round(billRupees * billOffsetFraction);
  const paybackYears = Math.max(2, +(net / (monthlySavings * 12)).toFixed(1));
  const annualKwh = Math.round(systemKw * peakSunHours * 365);
  const co2 = +((annualKwh * co2KgPerKwh) / 1000).toFixed(2);
  const batteryKwh =
    backup === "No backup"
      ? 0
      : backup === "Critical loads only"
        ? 5
        : backup === "Whole home"
          ? 10
          : 25;

  return {
    systemKw,
    cost,
    subsidy,
    net,
    monthlySavings,
    paybackYears,
    annualKwh,
    co2,
    batteryKwh,
  };
}
