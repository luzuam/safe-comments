const NAME_MIN = 2;
const NAME_MAX = 30;
const TEXT_MIN = 1;
const TEXT_MAX = 200;

const form = document.getElementById("comment-form");
const nameInput = document.getElementById("name");
const textInput = document.getElementById("text");
const errorEl = document.getElementById("error");
const listEl = document.getElementById("comments");
const totalEl = document.getElementById("total");
const charCounterEl = document.getElementById("char-counter");

let comments = [];
let nextId = 1;

function length(str) {
  return Array.from(str).length;
}

function validate(name, text) {
  if (length(name) < NAME_MIN) {
    return `Имя должно содержать минимум ${NAME_MIN} символа (без пробелов по краям).`;
  }
  if (length(name) > NAME_MAX) {
    return `Имя слишком длинное: максимум ${NAME_MAX} символов.`;
  }
  if (length(text) < TEXT_MIN) {
    return "Комментарий не может быть пустым.";
  }
  if (length(text) > TEXT_MAX) {
    return `Комментарий слишком длинный: максимум ${TEXT_MAX} символов (сейчас ${length(text)}).`;
  }
  return "";
}

function showError(message) {
  errorEl.textContent = message;
}

function createCommentElement(comment, index) {
  const li = document.createElement("li");
  li.className = "comment";
  li.dataset.id = String(comment.id);

  const head = document.createElement("div");
  head.className = "comment__head";

  const num = document.createElement("span");
  num.className = "comment__num";
  num.textContent = `#${index + 1}`;

  const name = document.createElement("span");
  name.className = "comment__name";
  name.textContent = comment.name;

  const time = document.createElement("span");
  time.className = "comment__time";
  time.textContent = comment.time;

  head.append(num, name, time);

  const text = document.createElement("p");
  text.className = "comment__text";
  text.textContent = comment.text;

  const del = document.createElement("button");
  del.type = "button";
  del.className = "comment__delete";
  del.textContent = "Удалить";

  li.append(head, text, del);
  return li;
}

function render() {
  totalEl.textContent = String(comments.length);

  if (comments.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Комментариев пока нет. Будьте первым!";
    listEl.replaceChildren(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  comments.forEach((comment, index) => {
    fragment.append(createCommentElement(comment, index));
  });
  listEl.replaceChildren(fragment);
}

function addComment(name, text) {
  comments.push({
    id: nextId++,
    name,
    text,
    time: new Date().toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit"
    })
  });
  render();
}

function deleteComment(id) {
  comments = comments.filter((comment) => comment.id !== id);
  render();
}

function updateCharCounter() {
  const len = length(textInput.value.trim());
  charCounterEl.textContent = `${len} / ${TEXT_MAX}`;
  charCounterEl.classList.toggle("over", len > TEXT_MAX);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = nameInput.value.trim();
  const text = textInput.value.trim();

  const error = validate(name, text); 
  if (error) {
    showError(error);
    return;
  }

  showError("");
  addComment(name, text);
  form.reset();
  updateCharCounter();
  nameInput.focus();
});

listEl.addEventListener("click", (event) => {
  const button = event.target.closest(".comment__delete");
  if (!button) return;

  const item = button.closest(".comment");
  deleteComment(Number(item.dataset.id));
});

nameInput.addEventListener("input", () => showError(""));
textInput.addEventListener("input", () => {
  showError("");
  updateCharCounter();
});

render();
