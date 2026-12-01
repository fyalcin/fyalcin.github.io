import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { cwd } from 'node:process';
import { describe, expect, it } from 'vitest';

const root = cwd();
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const page = new window.DOMParser().parseFromString(html, 'text/html');

describe('Static personal page', () => {
  it('delivers the research, papers, software and contact without executing JavaScript', () => {
    expect(page.querySelector('h1').textContent).toContain('Fırat Yalçın');
    for (const id of ['research', 'publications', 'software', 'background', 'contact']) {
      expect(page.querySelector(`#${id} h2`)?.textContent).toMatch(/\S/);
    }
    expect(page.querySelectorAll('script')).toHaveLength(0);
    expect(page.querySelectorAll('#publications li')).toHaveLength(3);
    expect(page.querySelectorAll('#software li')).toHaveLength(2);
    expect(page.querySelector('#contact a').getAttribute('href')).toBe('mailto:firat.yalcin@univie.ac.at');
  });

  it('keeps every anchor and local page asset resolvable', () => {
    for (const link of page.querySelectorAll('a[href^="#"]')) {
      expect(page.getElementById(link.getAttribute('href').slice(1)), link.outerHTML).not.toBeNull();
    }
    for (const link of page.querySelectorAll('link[href^="/"]')) {
      const asset = resolve(root, `public${link.getAttribute('href')}`);
      expect(existsSync(asset), link.outerHTML).toBe(true);
    }
    for (const link of page.querySelectorAll('a[href^="https:"]')) {
      expect(() => new URL(link.getAttribute('href'))).not.toThrow();
    }
  });

  it('keeps research ownership and the unfinished degree explicit', () => {
    expect(page.querySelector('#background').textContent).toMatch(/PhD in Physics \(in progress\)/);
    expect(page.querySelector('#software').textContent).toContain('collaborators contributed the machine-learning components');
    expect(page.title).toBe('Fırat Yalçın');
  });
});
