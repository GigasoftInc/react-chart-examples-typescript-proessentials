import { useEffect, useState } from 'react';

/** The files of this folder as text, each one loaded when it is shown. */
const SOURCES = import.meta.glob<string>('./charts/*.tsx', { query: '?raw', import: 'default' });

export function SourceCode({ file }: { file: string }) {
  const [code, setCode] = useState('');
  const [copied, setCopied] = useState(false);
  useEffect(() => { SOURCES[`./charts/${file}.tsx`]().then(setCode); }, [file]);

  async function copy() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  return (
    <section className="code">
      <p>
        src/charts/{file}.tsx
        <button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </p>
      <pre><code>{code}</code></pre>
    </section>
  );
}
