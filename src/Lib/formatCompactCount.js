const compactNumber = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

// 7620 → "7.6K", 1061 → "1.1K", 950 → "950".
export const formatCompactCount = (count) => compactNumber.format(count);
