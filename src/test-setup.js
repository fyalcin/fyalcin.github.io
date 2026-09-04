class IntersectionObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.IntersectionObserver = IntersectionObserverMock;
window.scrollTo = () => {};

if (window.HTMLCanvasElement) {
  window.HTMLCanvasElement.prototype.getContext = () => null;
}
