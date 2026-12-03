const compactNumber = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

// 7620 → "7.6K views", 1061 → "1.1K views", 950 → "950 views".
export const formatViews = (views) => `${compactNumber.format(views)} views`;
