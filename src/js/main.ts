const taskTitle: HTMLInputElement = document.querySelector("#taskTitle")!;
const selectPriority: HTMLSelectElement =
  document.querySelector("#selectPriority")!;
const date: HTMLInputElement = document.querySelector("#date")!;
const description: HTMLTextAreaElement =
  document.querySelector("#description")!;
const form: HTMLFormElement = document.querySelector("#form")!;
const clickAdd = document.getElementById("clickAdd");
const clickAddProgress = document.getElementById("clickAddProgress");
const model = document.getElementById("model");
const addBtn = document.getElementById("addBtn");
const closeBtn = document.getElementById("closeBtn");
const cancel = document.getElementById("cancel");
const updateBtn = document.getElementById("update");
const titleRegex = /^.{3,}$/;
let indexItem: number | null = null;
interface task {
  title: string;
  select: string;
  date: string;
  description: string;
  createdAt: number;
}

let allTask: task[] = [];
let allProgress: task[] = [];
const clickAddComplete = document.getElementById("clickAddComplete");
let allComplete: task[] = [];
if (localStorage.getItem("all") !== null) {
  allTask = JSON.parse(localStorage.getItem("all")!);
  displaytaskDo();
}
if (localStorage.getItem("progress") !== null) {
  allProgress = JSON.parse(localStorage.getItem("progress")!);
  displayProgrss();
}
if (localStorage.getItem("complete") !== null) {
  allComplete = JSON.parse(localStorage.getItem("complete")!);
  displayComplete();
}
//!event---------
addBtn?.addEventListener("click", () => {
  indexItem = null;
  form.reset();
  model?.classList.replace("hidden", "flex");
  document.getElementById("add")?.classList.remove("hidden");
  updateBtn?.classList.add("hidden");
});
closeBtn?.addEventListener("click", () => {
  model?.classList.replace("flex", "hidden");
});
cancel?.addEventListener("click", () => {
  model?.classList.replace("flex", "hidden");
});
model?.addEventListener("click", (e: MouseEvent) => {
  if (e.target === model) {
    model?.classList.replace("flex", "hidden");
  }
});
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (indexItem !== null) {
    update(indexItem);
    return;
  }
  if (getTaskDo()) {
    model?.classList.replace("flex", "hidden");
  }
});
updateBtn?.addEventListener("click", () => {
  if (indexItem !== null) update(indexItem);
});

//!function -------------------
function getTaskDo(): boolean {
  if (!isValidTitle()) return false;
  if (!isValidDate()) return false;
  let task: task = {
    title: taskTitle.value,
    select: selectPriority.value,
    date: date.value,
    description: description.value,
    createdAt: Date.now(),
  };
  allTask.push(task);
  localStorage.setItem("all", JSON.stringify(allTask));
  displaytaskDo();
  form.reset();
  document.getElementById("alert2")?.classList.add("hidden");
  document.getElementById("alert")?.classList.add("hidden");
  return true;
}
function getProgress(index: number) {
  let task: task = {
    title: allTask[index].title,
    select: allTask[index].select,
    date: allTask[index].date,
    description: allTask[index].description,
    createdAt: allTask[index].createdAt,
  };
  allProgress.push(task);
  localStorage.setItem("progress", JSON.stringify(allProgress));
  console.log(allProgress);
  displayProgrss();
  deleteItem(index, allTask);
}
function displaytaskDo() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;
  let con: string = "";
  if (allTask.length !== 0) {
    clickAdd?.classList.replace("flex", "hidden");
  }

  for (let i = 0; i < allTask.length; i++) {
    con += `
    <div class="card group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 mb-3">
      <div class="top flex justify-between items-center mb-3">
        <div class="text flex gap-1.5 items-center">
          <span class="h-2 w-2 block rounded-full bg-slate-300"></span>
          <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#${String(
            i + 1
          ).padStart(3, "0")}</span>
        </div>
        <div class="icon flex items-center gap-1">
          <button type="button" onclick="updateSelect(${i},allTask)"
            class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#EEF2FF] hover:text-[#6563FF]">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button type="button" onclick="deleteItem(${i},allTask)"
            class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#FEF2F2] hover:text-[#FB2C36]">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>

      <h3 class="font-semibold text-slate-800 mb-2 leading-snug">${
        allTask[i].title
      }</h3>

      <div class="level  flex gap-2 mb-4">
      <span class="uppercase ${
        priorityColor(allTask[i].select).badge
      } flex items-center gap-2 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
      <span class="h-2 w-2 block rounded-full ${
        priorityColor(allTask[i].select).dot
      }"></span>
      ${allTask[i].select}
    </span>
    ${
      allTask[i].date && allTask[i].date < today
        ? `<span class="uppercase text-[#E7000B] bg-[#FEF2F2] flex items-center gap-1 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
            <i class="fa-solid fa-triangle-exclamation"></i> Overdue
          </span>`
        : ""
    }
      </div>

      <div class="flex items-center gap-4 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
        ${
          allTask[i].date
            ? `
        <div class="flex items-center gap-1.5 ${
          allTask[i].date == today ? "text-[#FB454F]" : ""
        }">
          <i class="fa-regular fa-calendar"></i>
          <span  >${formatDate(allTask[i].date)}</span>
        </div>`
            : ""
        }
        <div class="flex items-center gap-1.5">
          <i class="fa-regular fa-clock"></i>
          <span>${timeAgo(allTask[i].createdAt)}</span>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <button type="button" onclick="getProgress(${i})"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-amber-100 text-amber-700 text-[11px] font-semibold hover:bg-[#FEE685] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-play"></i></span>
          <span>Start</span>
        </button>
        <button type="button" onclick="getComplete(${i},allTask)"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-emerald-100 text-emerald-700 text-[11px] font-semibold hover:bg-[#A4F4CF] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-check"></i></span>
          <span>Complete</span>
        </button>
      </div>
    </div>
    `;
  }
  const task = document.getElementById("task");
  if (task) task.innerHTML = con;
  const taskCount = document.getElementById("taskCount");
  if (taskCount) taskCount.innerText = `${allTask.length} task`;
}
function displayProgrss() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;
  let con: string = "";
  if (allProgress.length !== 0) {
    clickAddProgress?.classList.replace("flex", "hidden");
  }

  for (let i = 0; i < allProgress.length; i++) {
    con += `
    <div class="card group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 mb-3">
      <div class="top flex justify-between items-center mb-3">
        <div class="text flex gap-1.5 items-center">
          <span class="h-2 w-2 block rounded-full bg-[#FFB900]"></span>
          <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#${String(
            i + 1
          ).padStart(3, "0")}</span>
        </div>
        <div class="icon flex items-center gap-1">
          <button type="button" onclick="updateSelect(${i},allProgress)"
            class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#EEF2FF] hover:text-[#6563FF]">
            <i class="fa-solid fa-pen"></i>
          </button>
          <button type="button" onclick="deleteItem(${i},allProgress)"
            class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#FEF2F2] hover:text-[#FB2C36]">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>

      <h3 class="font-semibold text-slate-800 mb-2 leading-snug">${
        allProgress[i].title
      }</h3>

      <div class="level flex gap-2 mb-4">
      <span class="uppercase ${
        priorityColor(allProgress[i].select).badge
      } flex items-center gap-2 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
        <span class="h-2 w-2 block rounded-full ${
          priorityColor(allProgress[i].select).dot
        }"></span>
        ${allProgress[i].select}
      </span>
      ${
        allProgress[i].date && allProgress[i].date < today
          ? `<span class="uppercase text-[#E7000B] bg-[#FEF2F2] flex items-center gap-1 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
              <i class="fa-solid fa-triangle-exclamation"></i> Overdue
            </span>`
          : ""
      }
    </div>
      <div class="flex items-center gap-4 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
        ${
          allProgress[i].date
            ? `
        <div class="flex items-center gap-1.5 ${
          allProgress[i].date == today ? "text-[#FB454F]" : ""
        }">
          <i class="fa-regular fa-calendar"></i>
          <span  >${formatDate(allProgress[i].date)}</span>
        </div>`
            : ""
        }
        <div class="flex items-center gap-1.5">
          <i class="fa-regular fa-clock"></i>
          <span>${timeAgo(allProgress[i].createdAt)}</span>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <button type="button" onclick="moveToTodo(${i})"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-slate-100 text-[#314158] text-[11px] font-semibold hover:bg-[#E2E8F0] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-rotate-left"></i></span>
          <span>todo</span>
        </button>
        <button type="button" onclick="getComplete(${i},allProgress)"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-emerald-100 text-emerald-700 text-[11px] font-semibold hover:bg-[#A4F4CF] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-check"></i></span>
          <span>Complete</span>
        </button>
      </div>
    </div>
    `;
  }
  const taskprogress = document.getElementById("taskprogress");
  if (taskprogress) taskprogress.innerHTML = con;
  const taskProgressCon = document.getElementById("taskProgressCon");
  if (taskProgressCon) taskProgressCon.innerText = `${allProgress.length} task`;
}
function displayComplete() {
  let con: string = "";
  if (allComplete.length !== 0) {
    clickAddComplete?.classList.replace("flex", "hidden");
  } else {
    clickAddComplete?.classList.replace("hidden", "flex");
  }

  for (let i = 0; i < allComplete.length; i++) {
    con += `
    <div class="card group bg-white rounded-xl p-4 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all duration-200 mb-3">
      <div class="top flex justify-between items-center mb-3">
        <div class="text flex gap-1.5 items-center">
          <span class="h-2 w-2 block rounded-full bg-emerald-400"></span>
          <span class="text-[10px] font-medium text-slate-400 uppercase tracking-wider">#${String(
            i + 1
          ).padStart(3, "0")}</span>
        </div>
        <div class="icon flex items-center gap-1">
        <button type="button" onclick="updateSelect(${i},allComplete)"
  class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#EEF2FF] hover:text-[#6563FF]">
  <i class="fa-solid fa-pen"></i>
</button>
          <button type="button" onclick="deleteItem(${i},allComplete)"
            class="w-7 h-7 text-[10px] rounded-lg text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-[#FEF2F2] hover:text-[#FB2C36]">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>

      <h3 class="font-semibold text-[#545E6D] line-through mb-2 leading-snug">${
        allComplete[i].title
      }</h3>

      <div class="level flex gap-2 mb-4">
        <span class="uppercase ${
          priorityColor(allComplete[i].select).badge
        } flex items-center gap-2 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
  <span class="h-2 w-2 block rounded-full ${
    priorityColor(allComplete[i].select).dot
  }"></span>
  ${allComplete[i].select}
</span>
        <span class="uppercase text-emerald-600 flex items-center gap-1 bg-emerald-100 w-fit text-[10px] py-1 px-2 rounded-2xl font-bold">
          <i class="fa-solid fa-check"></i> Done
        </span>
      </div>

      <div class="flex items-center gap-4 text-xs text-slate-400 pb-3 mb-3 border-b border-slate-100">
        ${
          allComplete[i].date
            ? `
        <div class="flex items-center gap-1.5">
          <i class="fa-regular fa-calendar"></i>
          <span  >${formatDate(allComplete[i].date)}</span>
        </div>`
            : ""
        }
        <div class="flex items-center gap-1.5">
          <i class="fa-regular fa-clock"></i>
          <span>${timeAgo(allComplete[i].createdAt)}</span>
        </div>
      </div>

      <div class="flex items-center gap-2.5">
        <button type="button" onclick="completeToTodo(${i})"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-slate-100 text-[#314158] text-[11px] font-semibold hover:bg-[#E2E8F0] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-rotate-left"></i></span>
          <span>To Do</span>
        </button>
        <button type="button" onclick="completeToProgress(${i})"
          class="w-fit flex items-center py-2 px-3 rounded-lg gap-1.5 bg-amber-100 text-amber-700 text-[11px] font-semibold hover:bg-[#FEE685] hover:scale-[1.05] transition-all duration-300">
          <span><i class="fa-solid fa-play"></i></span>
          <span>Start</span>
        </button>
      </div>
    </div>
    `;
  }
  const taskComplete = document.getElementById("taskComplete");
  if (taskComplete) taskComplete.innerHTML = con;
  const taskCompleteCon = document.getElementById("taskCompleteCon");
  if (taskCompleteCon) taskCompleteCon.innerText = `${allComplete.length} task`;
}
function deleteItem(index: number, array: task[]) {
  array.splice(index, 1);
  const key =
    array === allTask ? "all" : array === allProgress ? "progress" : "complete";
  localStorage.setItem(key, JSON.stringify(array));
  if (array === allTask) {
    displaytaskDo();
    if (array.length == 0) {
      clickAdd?.classList.replace("hidden", "flex");
    }
  } else if (array === allProgress) {
    displayProgrss();
    if (array.length == 0) {
      clickAddProgress?.classList.replace("hidden", "flex");
    }
  } else if (array === allComplete) {
    displayComplete();
  }
}

let editList: task[] = [];

function updateSelect(index: number, list: task[]) {
  indexItem = index;
  editList = list;
  taskTitle.value = list[index].title;
  selectPriority.value = list[index].select;
  date.value = list[index].date;
  description.value = list[index].description;
  model?.classList.replace("hidden", "flex");
  document.getElementById("add")?.classList.add("hidden");
  updateBtn?.classList.remove("hidden");
}

function update(index: number) {
  if (!isValidTitle()) return;
  if (!isValidDate()) return;
  let task: task = {
    title: taskTitle.value,
    select: selectPriority.value,
    date: date.value,
    description: description.value,
    createdAt: editList[index].createdAt,
  };
  editList.splice(index, 1, task);

  if (editList === allTask) {
    localStorage.setItem("all", JSON.stringify(allTask));
    displaytaskDo();
  } else if (editList === allProgress) {
    localStorage.setItem("progress", JSON.stringify(allProgress));
    displayProgrss();
  } else {
    localStorage.setItem("complete", JSON.stringify(allComplete));
    displayComplete();
  }

  form.reset();
  document.getElementById("add")?.classList.remove("hidden");
  updateBtn?.classList.add("hidden");
  indexItem = null;
  model?.classList.replace("flex", "hidden");
}

function isValidTitle(): boolean {
  const title = taskTitle.value.trim();
  const isEmpty = title === "";
  const isShort = !isEmpty && !titleRegex.test(title);

  document.getElementById("alert2")?.classList.toggle("hidden", !isEmpty);
  document.getElementById("alert")?.classList.toggle("hidden", !isShort);

  return !isEmpty && !isShort;
}
function isValidDate(): boolean {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const today = `${now.getFullYear()}-${month}-${day}`;

  const valid = date.value >= today || date.value.trim() === "";

  document.getElementById("alert3")?.classList.toggle("hidden", valid);
  return valid;
}
function formatDate(value: string): string {
  return new Date(`${value}T00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

function timeAgo(time: number): string {
  const minutes = Math.floor((Date.now() - time) / 60000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}
function moveToTodo(index: number): void {
  const [task] = allProgress.splice(index, 1);
  allTask.push(task);
  allTask.sort((a, b) => a.createdAt - b.createdAt);

  localStorage.setItem("all", JSON.stringify(allTask));
  localStorage.setItem("progress", JSON.stringify(allProgress));

  displaytaskDo();
  displayProgrss();

  if (allProgress.length === 0) {
    clickAddProgress?.classList.replace("hidden", "flex");
  }
}
function getComplete(index: number, list: task[]) {
  allComplete.push(list[index]);
  localStorage.setItem("complete", JSON.stringify(allComplete));
  displayComplete();
  deleteItem(index, list);
}
function completeToTodo(index: number): void {
  const [task] = allComplete.splice(index, 1);
  allTask.push(task);
  allTask.sort((a, b) => a.createdAt - b.createdAt);
  localStorage.setItem("all", JSON.stringify(allTask));
  localStorage.setItem("complete", JSON.stringify(allComplete));
  displaytaskDo();
  displayComplete();
}
function completeToProgress(index: number): void {
  const [task] = allComplete.splice(index, 1);
  allProgress.push(task);
  localStorage.setItem("progress", JSON.stringify(allProgress));
  localStorage.setItem("complete", JSON.stringify(allComplete));
  displayProgrss();
  displayComplete();
}
function priorityColor(level: string) {
  if (level === "High") {
    return { badge: "text-[#E7000B] bg-[#FEF2F2]", dot: "bg-[#FB2C36]" };
  }
  if (level === "Low") {
    return { badge: "text-[#276AFC] bg-[#EFF6FF]", dot: "bg-[#276AFC]" };
  }
  return { badge: "text-[#E68929] bg-[#FFFBEB]", dot: "bg-[#FEA51D]" };
}
