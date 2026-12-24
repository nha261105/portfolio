/** Renders **marked** words from data.ts in a stronger ink. */
const RichText = ({ text }: { text: string }) =>
  text.split('**').map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-fg">
        {part}
      </strong>
    ) : (
      part
    )
  );

export default RichText;
