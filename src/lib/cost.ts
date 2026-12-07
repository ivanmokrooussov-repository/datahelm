export interface CostInput {
  pages: number;
  requestsPerPage: number;
  requestsPerSecond: number;
  credits: number;
  pricePerCredit: number;
}

export interface CostEstimate {
  totalRequests: number;
  seconds: number;
  cost: number;
  costPerPage: number | null;
}

export function estimateScrape(input: CostInput): CostEstimate {
  const pages = requireNumber(input.pages, "Pages");
  const perPage = requireNumber(input.requestsPerPage, "Requests per page");
  const rate = requireNumber(input.requestsPerSecond, "Requests per second");
  const credits = requireNumber(input.credits, "Credits");
  const price = requireNumber(input.pricePerCredit, "Price per credit");
  if (pages < 0 || perPage < 0 || credits < 0 || price < 0) throw new Error("Use zero or a positive number.");
  if (rate <= 0) throw new Error("Requests per second must be greater than zero.");
  const totalRequests = pages * perPage;
  const seconds = totalRequests / rate;
  const cost = credits * price;
  return {
    totalRequests,
    seconds,
    cost,
    costPerPage: pages > 0 ? cost / pages : null,
  };
}

function requireNumber(value: number, label: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) throw new Error(`${label} must be a number.`);
  return value;
}
