export const groupTotalByMonth = (items, valueKey, dateKey = "date") => {
  const buckets = new Map();

  items.forEach((item) => {
    const date = new Date(item[dateKey]);
    const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
    const entry = buckets.get(key) || { label: date.toLocaleString("en-US", { month: "short" }), value: 0 };
    entry.value += Number(item[valueKey] || 0);
    buckets.set(key, entry);
  });

  return [...buckets.values()];
};
