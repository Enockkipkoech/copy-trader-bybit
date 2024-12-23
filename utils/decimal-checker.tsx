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
  value: number;
}

const FormatWithSubscriptZeros: React.FC<FormattedValueProps> = ({ value }) => {
  const formattedValue = formatValue(Number(value));

  return <span dangerouslySetInnerHTML={{ __html: String(formattedValue) }} />;
};

export default FormatWithSubscriptZeros;
