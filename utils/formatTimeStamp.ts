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

/**
 * Formats a given date input into a specified format.
 *
 * @param dateInput - The date input to format, either as a string or a number.
 * @param format - The format to use for the output. Can be "24-hour", "12-hour", or "date".
 *   - "24-hour": Formats the date and time in 24-hour format.
 *   - "12-hour": Formats the date and time in 12-hour format.
 *   - "date": Formats the date only.
 * @returns The formatted date string based on the specified format.
 */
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
