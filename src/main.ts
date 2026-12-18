import './style.css';
import { categories, filterTracks, type Category } from './roadmap.js';
import { sources } from './sources.js';

function getElement<T extends HTMLElement>(id: string, type: { new(): T }): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) throw new Error('Missing ' + id);
  return element;
}

const search = getElement('search', HTMLInputElement);
const filters = getElement('filters', HTMLDivElement);
const summary = getElement('summary', HTMLParagraphElement);
const list = getElement('tracks', HTMLUListElement);
const evidence = getElement('sources', HTMLUListElement);
let selection: Category | 'All' = 'All';

function render() {
  const results = filterTracks(selection, search.value);
  summary.textContent = results.length ? results.length + (results.length === 1 ? ' skill' : ' skills') : 'No matching skills.';
  list.replaceChildren(...results.map(track => {
    const item = document.createElement('li');
    const title = document.createElement('h2');
    title.textContent = track.title;
    const learn = document.createElement('p');
    learn.textContent = track.learn;
    const proof = document.createElement('p');
    proof.textContent = track.proof;
    const label = document.createElement('strong');
    label.textContent = 'Portfolio evidence';
    item.append(title, learn, label, proof);
    return item;
  }));
}

for (const category of ['All', ...categories] as const) {
  const control = document.createElement('input');
  control.type = 'radio';
  control.name = 'track';
  control.checked = category === selection;
  control.addEventListener('change', () => {
    selection = category;
    render();
  });
  const label = document.createElement('label');
  label.append(control, document.createTextNode(category));
  filters.append(label);
}
search.addEventListener('input', render);

for (const source of sources) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = source.url;
  link.textContent = source.title;
  const detail = document.createElement('p');
  detail.textContent = source.summary;
  item.append(link, detail);
  evidence.append(item);
}
render();
