export const attempts: Record<
  string,
  {
    count: number;
    blockedUntil: number | null;
  }
> = {};
