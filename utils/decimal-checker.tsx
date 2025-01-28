function formatValue(value: number) {
  const isNegative = value < 0;
  const absoluteValue = Math.abs(value);

  let formattedValue: string;

  if (absoluteValue === 0) {
    formattedValue = absoluteValue.toFixed(2);
  } else if (absoluteValue >= 1) {
    formattedValue = (Math.floor(absoluteValue * 100) / 100).toFixed(2);
  } else if (absoluteValue >= 0.1) {
    formattedValue = (Math.floor(absoluteValue * 10000) / 10000).toFixed(4);
  } else if (absoluteValue >= 0.001) {
    formattedValue = (Math.floor(absoluteValue * 1000000) / 1000000).toFixed(6);
  } else if (absoluteValue >= 0.0001) {
    formattedValue = (Math.floor(absoluteValue * 10000000) / 10000000).toFixed(7);
  } else {
    // Handle values smaller than 0.0001
    const valueString = absoluteValue.toString();
    const leadingZeros = -Math.floor(Math.log(Number(valueString)) / Math.log(10) + 1);
    const significantDigits = String(Number(valueString) * 10 ** leadingZeros)
      .replace("0.", "")
      .slice(0, 3);

    formattedValue = `0.0${
      leadingZeros > 0
        ? `<sub style="font-size: 0.8em; font-style:italic; vertical-align: sub; color: #D6FC32;">${leadingZeros}</sub>`
        : ""
    }${significantDigits}`;
  }

  // Add the negative sign back if the original value was negative
  return isNegative ? `${formattedValue}` : formattedValue;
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
