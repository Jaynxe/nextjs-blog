import Image from "next/image";
import { useMDXComponent } from "next-contentlayer/hooks";

const components = {
  Image,
  pre: ({ children, ...props }: React.HTMLAttributes<HTMLPreElement>) => (
    <pre
      {...props}
      className="overflow-x-auto rounded-lg bg-slate-100 p-0 dark:bg-slate-900"
    >
      {children}
    </pre>
  ),
  code: ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => {
    const isInline = !className?.includes('language-');
    
    if (isInline) {
      return (
        <code
          {...props}
          className="rounded bg-slate-100 px-1 py-0.5 text-sm font-medium text-slate-900 dark:bg-slate-800 dark:text-slate-100"
        >
          {children}
        </code>
      );
    }
    
    return (
      <code {...props} className={className}>
        {children}
      </code>
    );
  },
};

interface MdxProps {
  code: string;
}

export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code);

  return <Component components={components} />;
}
