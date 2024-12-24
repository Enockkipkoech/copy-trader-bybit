function formatValue(value: number) {
  if (value == 0) {
    return value.toFixed(2);
  }
  if (value >= 1) {
    return Math.floor(value * 100) / 100;
  }
  if (value >= 0.1) {
    return Math.floor(value * 10000) / 10000;
  }

  if (value >= 0.001) {
    return Math.floor(value * 1000000) / 1000000;
  }

  if (value >= 0.0001) {
    return Math.floor(value * 10000000) / 10000000;
  }

  // Handle values that are smaller than 1
  const valueString = value.toString();

  // Get the number of leading zeros after the decimal point
  const leadingZeros = -Math.floor(
    Math.log(Number(valueString)) / Math.log(10) + 1
  );
  // Display up to 3 significant digits after the leading zeros
  const significantDigits = String(Number(valueString) * 10 ** leadingZeros)
    .replace("0.", "")
    .slice(0, 3);

  // Format the value with subscript for leading zeros
  return `0.0${
    leadingZeros > 0
      ? `<sub style="font-size: 0.8em; font-style:italic; vertical-align: sub; color: #D6FC32;">${leadingZeros}</sub>`
      : ""
  }${significantDigits}`;
}

// Reusable component to display the formatted value
interface FormattedValueProps {
  /**
   * The numeric value to be formatted and displayed.
   */
  value: number;
}

/**
 * React component to display a formatted value with subscript zeros.
 * Uses `dangerouslySetInnerHTML` to inject the subscript HTML for leading zeros.
 * @param  value  - The numeric value to be formatted and displayed.
 * @returns A JSX element displaying the formatted value.
 */
const FormatWithSubscriptZeros: React.FC<FormattedValueProps> = ({ value }) => {
  //throw error if value if not defined
  if (value === undefined) {
    throw new Error("Value is not defined");
  }

  const formattedValue = formatValue(Number(value));

  return <span dangerouslySetInnerHTML={{ __html: String(formattedValue) }} />;
};

export default FormatWithSubscriptZeros;
