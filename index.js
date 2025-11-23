const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todo-list");
const todoForm = document.querySelector(".todo-form");

// 最初の deadline にもイベント付与
attachDeadlineEvent(todoForm);

addBtn.addEventListener("click", () => {
  const clone = todoForm.cloneNode(true);

  // input初期化
  clone.querySelectorAll("input").forEach((input) => {
    input.value = "";
  });

  // 「追加」ボタンを消す
  const addBtnInClone = clone.querySelector("button");
  if (addBtnInClone) addBtnInClone.replaceWith(document.createElement("div"));

  // ❗ 削除ボタンを追加
  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.textContent = "X";
  deleteBtn.className = "delete-btn";

  clone.appendChild(deleteBtn);

  // ❗ 削除処理（これだけで良い）
  deleteBtn.addEventListener("click", () => {
    clone.remove();
  });

  // 新しい行を追加
  todoList.appendChild(clone);

  // 締切イベントを付け直す
  attachDeadlineEvent(clone);
});

// 🔽 日数計算イベントを仕込む関数
function attachDeadlineEvent(form) {
  const deadlineInput = form.querySelector(".deadline");
  const diffSpan = form.querySelector(".diff");

  if (!deadlineInput || !diffSpan) return;

  deadlineInput.addEventListener("change", () => {
    const v = deadlineInput.value;
    if (!v) {
      diffSpan.textContent = "--- 日";
      return;
    }
    const [y, m, d] = v.split(`-`).map(Number);
    const target = new Date(y, m - 1, d);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    target.setHours(0, 0, 0, 0);

    const diffMs = target.getTime() - today.getTime();
    const diffDays = Math.floor(diffMs / 1000 / 60 / 60 / 24);

    diffSpan.textContent = isNaN(diffDays) ? `--- 日` : diffDays + `日`;
  });
}

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("status-text")) {
    const statusList = ["未着手", "進行中", "完了"];
    let now = e.target.dataset.status;
    let nextIndex = (statusList.indexOf(now) + 1) % statusList.length;
    let next = statusList[nextIndex];
    e.target.textContent = next;
    e.target.dataset.status = next;
  }
});
