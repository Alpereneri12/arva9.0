import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-invert prose-sm sm:prose-base max-w-none 
      prose-headings:text-sky-300 prose-headings:font-semibold
      prose-a:text-blue-400 prose-a:no-underline hover:prose-a:underline
      prose-strong:text-white prose-code:text-pink-300 prose-code:bg-gray-800 prose-code:px-1 prose-code:rounded
      prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-700
      prose-th:border prose-th:border-gray-600 prose-th:p-2 prose-th:bg-gray-800 prose-th:text-gray-200
      prose-td:border prose-td:border-gray-700 prose-td:p-2
      prose-table:border-collapse prose-table:w-full prose-table:text-sm">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownRenderer;