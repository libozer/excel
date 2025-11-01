class Dom {}

export function $() {
  return new Dom();
}

$.create = (tagName, classes = "") => {
  const tag = document.createElement(tagName);
  if (classes) {
    tag.classList.add(classes);
  }
  return tag;
};
