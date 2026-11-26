import { cn } from "../lib/utils";

/** Editor/terminal-style window with traffic-light dots and a title. */
export const CodeWindow = ({ title, children, className, bodyClassName }) => {
  return (
    <div className={cn("window text-left", className)}>
      <div className="window-bar">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate">{title}</span>
      </div>
      <div className={cn("p-5", bodyClassName)}>{children}</div>
    </div>
  );
};

/** Section heading styled like a code comment + function name. */
export const SectionHeading = ({ index, name, comment }) => {
  return (
    <div className="mb-12 text-left font-mono">
      <p className="text-sm text-syn-comment mb-2">
        // {index}. {comment}
      </p>
      <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
        <span className="text-syn-keyword">function</span>{" "}
        <span className="text-syn-fn">{name}</span>
        <span className="text-muted-foreground">() {"{"}</span>
      </h2>
    </div>
  );
};

/** Closing brace that pairs with SectionHeading. */
export const SectionEnd = () => (
  <p className="mt-12 text-left font-mono text-3xl md:text-4xl font-bold text-muted-foreground">
    {"}"}
  </p>
);
