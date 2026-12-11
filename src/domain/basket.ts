export const total = (rows: { price: number }[]) =>
  rows.reduce((s, x) => s + x.price, 0);
