const formatTimestamp = (timestamp: number, format: "24-hour" | "12-hour") => {
  const date = new Date(timestamp);

  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: format === "12-hour",
  }).format(date);
};

export default formatTimestamp;
