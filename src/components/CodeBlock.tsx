import React from 'react';

interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const highlightSQL = (code: string) => {
    const keywords = [
      'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER', 'LEFT', 'RIGHT', 'CROSS', 'ON',
      'GROUP BY', 'ORDER BY', 'HAVING', 'WITH', 'AS', 'CASE', 'WHEN', 'THEN', 'ELSE', 'END',
      'AND', 'OR', 'NOT', 'IN', 'EXISTS', 'BETWEEN', 'LIKE', 'IS', 'NULL', 'ISNULL', 'COALESCE',
      'COUNT', 'SUM', 'AVG', 'MAX', 'MIN', 'DISTINCT', 'UNION', 'ALL', 'ANY', 'SOME',
      'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'ALTER', 'DROP', 'TABLE', 'INDEX', 'VIEW',
      'ROW_NUMBER', 'RANK', 'DENSE_RANK', 'LAG', 'LEAD', 'FIRST_VALUE', 'LAST_VALUE',
      'OVER', 'PARTITION BY', 'ROWS', 'RANGE', 'PRECEDING', 'FOLLOWING', 'CURRENT ROW',
      'UNBOUNDED', 'PERCENT_RANK', 'NTILE', 'RECURSIVE', 'CTE', 'WINDOW',
      'EXTRACT', 'DATE_TRUNC', 'INTERVAL', 'CAST', 'CONVERT', 'SUBSTRING', 'CONCAT',
      'ROUND', 'FLOOR', 'CEIL', 'ABS', 'POWER', 'SQRT', 'MOD',
      'IF', 'IFNULL', 'NULLIF', 'GREATEST', 'LEAST'
    ];

    let highlightedCode = code;

    // Highlight SQL keywords
    keywords.forEach(keyword => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
      highlightedCode = highlightedCode.replace(regex, `<span class="sql-keyword">${keyword.toUpperCase()}</span>`);
    });

    // Highlight strings
    highlightedCode = highlightedCode.replace(/'([^']*)'/g, '<span class="sql-string">\'$1\'</span>');

    // Highlight numbers
    highlightedCode = highlightedCode.replace(/\b(\d+\.?\d*)\b/g, '<span class="sql-number">$1</span>');

    // Highlight comments
    highlightedCode = highlightedCode.replace(/--([^\n]*)/g, '<span class="sql-comment">--$1</span>');
    highlightedCode = highlightedCode.replace(/\/\*([^*]|\*(?!\/))*\*\//g, '<span class="sql-comment">$&</span>');

    return highlightedCode;
  };

  return (
    <div className="relative">
      <pre className="code-block">
        <code dangerouslySetInnerHTML={{ __html: highlightSQL(code) }} />
      </pre>
    </div>
  );
};

export default CodeBlock;