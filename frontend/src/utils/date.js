export const formatDate = (value, options = {}) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        ...options
      })
    : "No date";

export const isToday = (value) => {
  const target = new Date(value);
  const now = new Date();
  return target.toDateString() === now.toDateString();
};
