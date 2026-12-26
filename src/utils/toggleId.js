export const toggleId = (ids, id) =>
  ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
