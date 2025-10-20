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
