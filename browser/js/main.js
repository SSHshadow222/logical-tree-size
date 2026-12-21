import NonRecursiveTemplate from '../templates/non-recursive.html';
import RecursiveTemplate from '../templates/recursive.html';

import { Formatter } from '../formatter/formatter.js';
import { LazyTreeView } from './lazy-tree-view.js';

const formatter = new Formatter([NonRecursiveTemplate, RecursiveTemplate]);

const lazyTreeViewElement = document.createElement('div');

lazyTreeViewElement.id = 'lazy-tree-view';

const data = JSON.parse(
  document.getElementById('scan-data').textContent
);

document.body.append(lazyTreeViewElement);

const lazyTreeView = new LazyTreeView(
  lazyTreeViewElement,
  data,
  formatter
)

lazyTreeView.render();
