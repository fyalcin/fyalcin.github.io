import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import App from '../App';

const renderApp = () => render(<App />);

const getSectionIds = () =>
  Array.from(document.querySelectorAll('section[id]')).map((s) => s.id);

const getTargetIds = () =>
  new Set(
    Array.from(document.querySelectorAll('[id]')).map((el) => el.id)
  );

const getHashes = (scope = document) =>
  Array.from(scope.querySelectorAll('a[href]'))
    .map((a) => a.getAttribute('href'))
    .filter((href) => href.startsWith('#'));

const getExternalHrefs = () =>
  Array.from(document.querySelectorAll('a[href]'))
    .map((a) => a.getAttribute('href'))
    .filter((href) => href.startsWith('http'));

describe('App', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    cleanup();
  });

  it('renders without crashing and shows the hero heading', () => {
    renderApp();
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading.textContent).toMatch(/software/i);
  });

  it('renders every content section', () => {
    renderApp();
    for (const id of ['home', 'about', 'projects', 'publications', 'experience']) {
      expect(document.getElementById(id)).not.toBeNull();
    }
  });

  it('renders every nav link, section, and project/publication item', () => {
    renderApp();
    expect(screen.getByRole('navigation')).not.toBeNull();
    expect(screen.getByRole('navigation').children.length).toBe(5);
    expect(document.querySelectorAll('article.project-item').length).toBe(2);
    expect(document.querySelectorAll('article.publication-item').length).toBe(3);
    expect(document.querySelectorAll('.timeline-item').length).toBe(6);
    expect(document.querySelectorAll('.skill-item').length).toBe(4);
  });

  it('keeps every in-page hash link pointing at an existing element id', () => {
    renderApp();
    const targetIds = getTargetIds();
    const hashes = getHashes();
    expect(hashes.length).toBeGreaterThan(0);
    for (const href of hashes) {
      expect(targetIds, `broken in-page anchor: ${href}`).toContain(href.slice(1));
    }
  });

  it('exposes nav entries for every section id', () => {
    renderApp();
    const sectionIds = getSectionIds().filter((id) => id !== 'home');
    const navHashes = getHashes(screen.getByRole('navigation'));
    for (const id of sectionIds) {
      expect(navHashes, `nav link missing for section: #${id}`).toContain(`#${id}`);
    }
  });

  it('uses well-formed external URLs, with GitHub links owned by fyalcin', () => {
    renderApp();
    const externals = getExternalHrefs();
    expect(externals.length).toBeGreaterThan(0);
    for (const href of externals) {
      expect(() => new URL(href)).not.toThrow();
    }
    const githubLinks = externals.filter((h) => new URL(h).hostname === 'github.com');
    for (const href of githubLinks) {
      expect(href).toMatch(/^https:\/\/github\.com\/fyalcin(\/|$)/);
    }
  });

  it('back-to-top button scrolls to top on click', () => {
    renderApp();
    const button = screen.getByRole('button', { name: /navigate to top/i });
    fireEvent.click(button);
    expect(window.scrollTo).toHaveBeenCalledWith(
      expect.objectContaining({ top: 0, behavior: 'smooth' })
    );
  });
});
