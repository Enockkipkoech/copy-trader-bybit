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

//formattedDate function to format the date in the format "dd/mm/yyyy" or "mm/dd/yyyy"
export const formattedDateTime = (
  dateInput: string | number,
  format: "24-hour" | "12-hour" | "date"
) => {
  const date =
    typeof dateInput === "string" ? new Date(dateInput) : new Date(dateInput);

  if (format === "date") {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "2-digit",
    }).format(date);
  }

  return new Intl.DateTimeFormat("en-GB", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: format === "12-hour",
  }).format(date);
};
