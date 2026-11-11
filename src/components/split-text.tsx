type SplitTextProps = {
  text: string;
  className?: string;
};

export function SplitText({ text, className = "" }: SplitTextProps) {
  return (
    <span className={`split-text${className ? ` ${className}` : ""}`} aria-label={text}>
      {text.split(/(\s+)/).map((segment, index) => {
        const isSpace = segment.trim().length === 0;

        if (isSpace) {
          return <span key={`${segment}-${index}`} className="split-word split-word--space">{segment}</span>;
        }

        return (
          <span className="split-word" key={`${segment}-${index}`}>
            {segment}
          </span>
        );
      })}
    </span>
  );
}
