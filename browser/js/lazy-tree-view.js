export class LazyTreeView {
  #pathData = new Map();

  constructor(element, data, formatter) {
    this.formatter = formatter;
    this.data = data;
    this.element = element;
  }

  render() {
    let rootData;

    if (this.data[3]) {
      rootData = [...this.data.slice(0, 3), []];
    } else {
      rootData = this.data;
    }

    const rootHtml = this.formatter.format(rootData);


    this.element.insertAdjacentHTML('beforeend', rootHtml);

    const root = this.element.firstElementChild;
    root.dataset.path = this.data[1];
    this.#pathData.set(root.dataset.path, this.data);

    this.element.addEventListener('toggle', ({ target }) => {
      this.#toggle(target);
    }, true);
  }

  #toggle(element) {
    if (!element.open) {
      this.#collapse(element);
    } else {
      this.#expand(element);
    }
  }

  #expand(element) {
    const path = element.dataset.path;

    this.#pathData.get(element.dataset.path)[3].forEach((childData, i) => {
      const childPath = `${path}/${childData[1]}`;
      let resultingChildData;

      if (childData[3]) {
        resultingChildData = [...childData.slice(0, 3), []];

        this.#pathData.set(childPath, childData);
      } else {
        resultingChildData = childData;
      }

      const childElementHtml = this.formatter.format(resultingChildData);

      element.insertAdjacentHTML('beforeend', childElementHtml);
      element.children[i + 1].dataset.path = childPath;
    });
  }

  #collapse(element) {
    while (element.children.length > 1) {
      element.lastElementChild.remove();
    }
  }
}
