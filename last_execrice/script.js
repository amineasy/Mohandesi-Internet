// ---- تمرین ۱: ماشین حساب ----
function calculate() {
  const a = parseFloat(document.getElementById("num1").value);
  const b = parseFloat(document.getElementById("num2").value);
  const op = document.getElementById("op").value;
  const out = document.getElementById("result");

  if (isNaN(a) || isNaN(b)) {
    out.textContent = "لطفاً دو عدد معتبر وارد کنید.";
    return;
  }

  let r;
  if (op === "+") r = a + b;
  else if (op === "-") r = a - b;
  else if (op === "*") r = a * b;
  else {
    if (b === 0) {
      out.textContent = "تقسیم بر صفر ممکن نیست.";
      return;
    }
    r = a / b;
  }
  out.textContent = "نتیجه: " + r;
}

// ---- تمرین ۲: لیست کارها ----
const input = document.getElementById("taskInput");
const list = document.getElementById("list");

function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;

  // کلیک روی کار: خط کشیدن / برداشتن خط
  li.addEventListener("click", () => li.classList.toggle("done"));

  // دکمه حذف
  const del = document.createElement("button");
  del.textContent = "حذف";
  del.className = "delete-btn";
  del.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
  });

  li.append(span, del);
  list.appendChild(li);
  input.value = "";
  input.focus();
}

input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});