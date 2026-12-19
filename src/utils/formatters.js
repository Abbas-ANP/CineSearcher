export const formatYear = year =>
  year?.endsWith("–") || year?.endsWith("-") ? `${year}Present` : year;
