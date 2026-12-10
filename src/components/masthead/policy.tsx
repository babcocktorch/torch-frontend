import ReactMarkdown from "react-markdown";

export default function Policy({ markdown }: { markdown: string }) {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6">
      <ReactMarkdown
        components={{
          h1: ({ ...props }) => (
            <h1
              className="text-3xl sm:text-4xl font-miller font-bold mb-4 text-foreground"
              {...props}
            />
          ),
          h2: ({ children, ...props }) => {
            const text = String(children);
            let id = undefined;
            if (text.includes("ACCURACY")) id = "corrections";
            else if (text.includes("ETHICS")) id = "ethics";
            else if (text.includes("LICENSING")) id = "licensing";
            else if (text.includes("LEGAL")) id = "legal";
            else if (text.includes("PRIVACY")) id = "privacy";

            return (
              <h2
                id={id}
                className="text-xl sm:text-2xl font-miller font-bold mt-10 mb-2 text-gold tracking-wide uppercase border-b border-border pb-2"
                {...props}
              >
                {children}
              </h2>
            );
          },
          h3: ({ ...props }) => (
            <h3
              className="text-lg sm:text-xl font-semibold mt-6 mb-3 text-foreground"
              {...props}
            />
          ),
          p: ({ ...props }) => (
            <p
              className="mb-6 text-foreground/85 leading-relaxed text-base sm:text-lg"
              {...props}
            />
          ),
          ul: ({ ...props }) => (
            <ul
              className="list-disc pl-6 mb-6 text-foreground/85 space-y-2 text-base sm:text-lg"
              {...props}
            />
          ),
          li: ({ ...props }) => <li {...props} />,
          a: ({ ...props }) => (
            <a className="text-gold hover:underline font-medium" {...props} />
          ),
          strong: ({ ...props }) => (
            <strong
              className="font-semibold text-foreground text-lg mb-1 block"
              {...props}
            />
          ),
          em: ({ ...props }) => (
            <em className="text-foreground/80 italic" {...props} />
          ),
          hr: ({ ...props }) => (
            <hr className="my-10 border-border" {...props} />
          ),
        }}
      >
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
