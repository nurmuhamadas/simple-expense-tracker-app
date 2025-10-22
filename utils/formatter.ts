export const formatDate = (
  date: Date | string,
  locale: Intl.LocalesArgument = "en-US"
) => {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatMoney = (amount: number, locale: Intl.LocalesArgument) => {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
  }).format(amount);
};
