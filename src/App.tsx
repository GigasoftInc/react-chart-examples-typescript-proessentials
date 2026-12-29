import { useEffect, useState } from 'react';
import { EXAMPLES, GROUPS, type Example } from './gallery';
import { SourceCode } from './SourceCode';

/** The part of the address after #, for example line-chart. */
function useHash() {
  const [hash, setHash] = useState(location.hash.slice(1));
  useEffect(() => {
    const changed = () => setHash(location.hash.slice(1));
    window.addEventListener('hashchange', changed);
    return () => window.removeEventListener('hashchange', changed);
  }, []);
  return hash;
}

export function App() {
  const hash = useHash();
  const example = EXAMPLES.find(({ address }) => address === hash);
  useEffect(() => { window.scrollTo(0, 0); }, [example]);

  return (
    <main>
      <header>
        <h1><a href="#">React Chart Examples</a></h1>
        <nav>
          <a href="https://gigasoft.com/react-chart-library">React chart library by Gigasoft</a>
          <a href="https://github.com/GigasoftInc/react-chart-examples-typescript-proessentials">Source on GitHub</a>
        </nav>
      </header>
      {example ? <ExamplePage key={example.address} example={example} /> : <Overview />}
    </main>
  );
}

function Overview() {
  return (
    <>
      <p>{EXAMPLES.length} charts in TypeScript, each in one file. Open a chart, use it, and copy its code.</p>
      {GROUPS.map(({ name, examples }) => (
        <section key={name}>
          <h2>{name}</h2>
          <div className="cards">
            {examples.map(({ address, name, text }) => (
              <a key={address} href={`#${address}`}>
                <img src={`./pictures/${address}.jpg`} width={450} height={260} alt={`React ${name}`} />
                <strong>{name}</strong>
                <span>{text}</span>
              </a>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}

/** On a phone the list is one line, and the open chart has to be in it. */
function intoView(link: HTMLElement | null) {
  link?.scrollIntoView({ block: 'nearest', inline: 'center' });
}

function ExamplePage({ example }: { example: Example }) {
  const { name, file, Chart, text, webGpu, drag } = example;

  return (
    <div className="example">
      <nav className="list">
        {GROUPS.map(({ name, examples }) => (
          <div key={name}>
            <h3>{name}</h3>
            {examples.map(({ address, name }) => address === example.address
              ? <a key={address} href={`#${address}`} aria-current="page" ref={intoView}>{name}</a>
              : <a key={address} href={`#${address}`}>{name}</a>)}
          </div>
        ))}
      </nav>
      <article>
        <h2>{name}</h2>
        <p>{text}.</p>
        {webGpu && !('gpu' in navigator)
          ? <p role="alert">This chart needs WebGPU, and this browser does not offer it.</p>
          : <div className={drag ? 'plot drag' : 'plot'}><Chart /></div>}
        <SourceCode file={file} />
      </article>
    </div>
  );
}
