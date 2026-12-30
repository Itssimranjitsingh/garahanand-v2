const LIST_CLASSES = 'ml-6 space-y-2';

function RuleBlock(props: { block: string }) {
  const lines = props.block.split('\n');
  const isBulleted = props.block.startsWith('- ');
  const isNumbered = props.block.startsWith('1. ');

  if (!isBulleted && !isNumbered) {
    return <p>{props.block}</p>;
  }

  const items = lines.map((line) => {
    const text = line.replace(/^(?:-|\d+\.) /u, '');
    return <li key={text}>{text}</li>;
  });

  return isNumbered ? (
    <ol className={`${LIST_CLASSES} list-decimal`}>{items}</ol>
  ) : (
    <ul className={`${LIST_CLASSES} list-disc`}>{items}</ul>
  );
}

/**
 * Renders the text of one rule. Blank lines separate blocks; a block whose
 * lines start with `- ` or `1. ` becomes a list.
 *
 * @param props Translated rule text.
 * @returns The rule text as paragraphs and lists.
 */
export function RuleBody(props: { body: string }) {
  return (
    <div className="space-y-6 text-xl leading-[1.8] text-charcoal/85">
      {props.body.split('\n\n').map((block) => (
        <RuleBlock key={block} block={block} />
      ))}
    </div>
  );
}
