import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import hljs from 'highlight.js';
import 'highlight.js/styles/atom-one-dark.css';
import { Copy, Check } from 'lucide-react';
import { useState } from 'react';

interface MarkdownRendererProps {
  content: string;
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="prose prose-sm max-w-none text-gray-900">
      <ReactMarkdown 
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({children}) => (
            <h1 className="text-2xl font-bold text-gray-900 mt-4 mb-3">{children}</h1>
          ),
          h2: ({children}) => (
            <h2 className="text-xl font-bold text-gray-900 mt-4 mb-2">{children}</h2>
          ),
          h3: ({children}) => (
            <h3 className="text-lg font-bold text-gray-800 mt-3 mb-2">{children}</h3>
          ),
          h4: ({children}) => (
            <h4 className="text-base font-bold text-gray-800 mt-2 mb-1">{children}</h4>
          ),
          p: ({children}) => (
            <p className="text-gray-900 text-[14px] leading-relaxed mb-2">{children}</p>
          ),
          blockquote: ({children}) => (
            <blockquote className="border-l-4 border-gray-300 pl-4 py-1 my-2 bg-gray-50 text-gray-700 italic">
              {children}
            </blockquote>
          ),
          ul: ({children}) => (
            <ul className="list-disc list-inside text-gray-900 text-[14px] mb-2 space-y-1">
              {children}
            </ul>
          ),
          ol: ({children}) => (
            <ol className="list-decimal list-inside text-gray-900 text-[14px] mb-2 space-y-1">
              {children}
            </ol>
          ),
          li: ({children}) => (
            <li className="text-gray-900">{children}</li>
          ),
          code: ({children, className}) => {
            const language = className?.replace('language-', '') || 'plaintext';
            const codeString = String(children).replace(/\n$/, '');
            const codeId = `code-${Math.random().toString(36).substr(2, 9)}`;
            let highlighted = codeString;
            
            try {
              if (hljs.getLanguage(language)) {
                highlighted = hljs.highlight(codeString, { language }).value;
              } else {
                highlighted = hljs.highlightAuto(codeString).value;
              }
            } catch (err) {
              console.error('Highlight error:', err);
            }

            return (
              <div className="relative group mb-4 rounded-xl overflow-hidden bg-[#ffffff77]">
                {/* Header with language label and copy button */}
                <div className="flex items-center justify-between bg-[#ffffff77]  px-4 py-2.5 ">
                  <span className="text-xs font-medium text-gray-600 uppercase tracking-wide flex items-center gap-2">
                    <span className="inline-block text-gray-500">{'</>'}</span>
                    {language}
                  </span>
                  <button
                    onClick={() => handleCopyCode(codeString, codeId)}
                    className="ml-auto p-1.5 hover:bg-gray-300 rounded transition-colors"
                    title="Copy code"
                  >
                    {copiedId === codeId ? (
                      <Check size={16} className="text-green-400" />
                    ) : (
                      <Copy size={16} className="text-gray-400 hover:text-gray-200" />
                    )}
                  </button>
                </div>
                
                {/* Code content */}
                <pre className="bg-transparent! p-0! m-0! overflow-x-auto">
                  <code 
                    className="block text-gray-700 p-4 font-mono text-[13px] leading-tight"
                    dangerouslySetInnerHTML={{ __html: highlighted }}
                  />
                </pre>
              </div>
            );
          },
          pre: ({children}) => (
            <div>{children}</div>
          ),
          table: ({children}) => (
            <table className="border-collapse border border-gray-300 w-full mb-2 text-[13px]">
              {children}
            </table>
          ),
          thead: ({children}) => (
            <thead className="bg-gray-100">{children}</thead>
          ),
          tbody: ({children}) => (
            <tbody>{children}</tbody>
          ),
          tr: ({children}) => (
            <tr className="border-b border-gray-300">{children}</tr>
          ),
          th: ({children}) => (
            <th className="border border-gray-300 px-3 py-2 text-left font-semibold text-gray-800">
              {children}
            </th>
          ),
          td: ({children}) => (
            <td className="border border-gray-300 px-3 py-2 text-gray-700">
              {children}
            </td>
          ),
          a: ({href, children}) => (
            <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
              {children}
            </a>
          ),
          strong: ({children}) => (
            <strong className="font-bold text-gray-900">{children}</strong>
          ),
          em: ({children}) => (
            <em className="italic text-gray-800">{children}</em>
          ),
          hr: () => (
            <hr className="my-3 border-t border-gray-300" />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
