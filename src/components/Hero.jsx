import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import CellularCanvas from './CellularCanvas';

const EMAIL = 'firat.yalcin@univie.ac.at';

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    if (window.navigator.clipboard) {
      window.navigator.clipboard.writeText(EMAIL).then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }).catch(() => {});
    }
  };

  return (
    <section id="home" className="section hero-section">
      <CellularCanvas className="hero-canvas" />
      <div className="hero-content animate-fade-in">
        <p className="mono-kicker">Firat Yalcin — Vienna, Austria</p>
        <h1 className="display">
          I build<br />
          <span className="hero-dim">software for</span><br />
          <span className="hero-accent">complex systems.</span>
        </h1>
        <p className="hero-lede">
          Computational physicist and backend developer turning rigorous research
          workflows into reliable, useful software.
        </p>

        <div className="terminal">
          <div className="terminal-head">
            <span className="terminal-title">~/contact</span>
            <span className="terminal-title">mailto</span>
          </div>
          <div className="terminal-body">
            <span className="terminal-prompt">$</span>
            <a className="terminal-cmd" href={`mailto:${EMAIL}`}>echo {EMAIL}</a>
            <button
              type="button"
              className={`terminal-copy ${copied ? 'copied' : ''}`}
              onClick={copyEmail}
            >
              {copied ? 'copied ✓' : 'copy'}
            </button>
          </div>
        </div>

        <div className="hero-meta">
          <span>Python / DFT / HPC / APIs</span>
          <a className="hero-scroll" href="#about">
            Scroll to explore <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
