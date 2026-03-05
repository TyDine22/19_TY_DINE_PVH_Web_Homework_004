const dialog = document.getElementById('modal-dialog');
const deleteDialog = document.getElementById('delete-modal');
const displayList = document.getElementById('display-list');
let selectedPriority = null;
let selectedStatus = null;

let tasks = [
    {id: 1, name: "Java Homework", priority: "High", status: "Done"},
    {id: 2, name: "Web Homework", priority: "Medium", status: "Progress"},
    {id: 3, name: "Database Homework", priority: "Low", status: "To Do"},
];

function renderTasks() {
    let htmlContent = "";
    
    tasks.forEach(task => {
        htmlContent += `
    <div id="task-${task.id}" class="w-full bg-white rounded-tl-2xl rounded-br-2xl px-10 py-5 shadow-sm flex justify-between items-center">
        <div class="w-1/3">
          <h1 class="task-display-name text-2xl font-bold">${task.name}</h1>
        </div>
        <div class="w-2/3 grid grid-cols-3 items-center">
          <h1 class="task-display-priority text-2xl font-bold ${getPriorityClass(task.priority)}">${task.priority}</h1>
          <h1 class="task-display-status text-2xl font-bold ">${task.status}</h1>
            <div class="flex gap-4 justify-end">
                <button onclick="openEditModal(${task.id})" class="w-10 h-10" id="edit-task-btn">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="#ffffff"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path fill-rule="evenodd" clip-rule="evenodd" d="M21.1213 2.70705C19.9497 1.53548 18.0503 1.53547 16.8787 2.70705L15.1989 4.38685L7.29289 12.2928C7.16473 12.421 7.07382 12.5816 7.02986 12.7574L6.02986 16.7574C5.94466 17.0982 6.04451 17.4587 6.29289 17.707C6.54127 17.9554 6.90176 18.0553 7.24254 17.9701L11.2425 16.9701C11.4184 16.9261 11.5789 16.8352 11.7071 16.707L19.5556 8.85857L21.2929 7.12126C22.4645 5.94969 22.4645 4.05019 21.2929 2.87862L21.1213 2.70705ZM18.2929 4.12126C18.6834 3.73074 19.3166 3.73074 19.7071 4.12126L19.8787 4.29283C20.2692 4.68336 20.2692 5.31653 19.8787 5.70705L18.8622 6.72357L17.3068 5.10738L18.2929 4.12126ZM15.8923 6.52185L17.4477 8.13804L10.4888 15.097L8.37437 15.6256L8.90296 13.5112L15.8923 6.52185ZM4 7.99994C4 7.44766 4.44772 6.99994 5 6.99994H10C10.5523 6.99994 11 6.55223 11 5.99994C11 5.44766 10.5523 4.99994 10 4.99994H5C3.34315 4.99994 2 6.34309 2 7.99994V18.9999C2 20.6568 3.34315 21.9999 5 21.9999H16C17.6569 21.9999 19 20.6568 19 18.9999V13.9999C19 13.4477 18.5523 12.9999 18 12.9999C17.4477 12.9999 17 13.4477 17 13.9999V18.9999C17 19.5522 16.5523 19.9999 16 19.9999H5C4.44772 19.9999 4 19.5522 4 18.9999V7.99994Z" fill="#8000ff"></path> </g></svg>
                </button>
                <button onclick="openDeleteConfirm(${task.id})" class="w-10 h-10" id="delete-task-btn">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M18 6L17.1991 18.0129C17.129 19.065 17.0939 19.5911 16.8667 19.99C16.6666 20.3412 16.3648 20.6235 16.0011 20.7998C15.588 21 15.0607 21 14.0062 21H9.99377C8.93927 21 8.41202 21 7.99889 20.7998C7.63517 20.6235 7.33339 20.3412 7.13332 19.99C6.90607 19.5911 6.871 19.065 6.80086 18.0129L6 6M4 6H20M16 6L15.7294 5.18807C15.4671 4.40125 15.3359 4.00784 15.0927 3.71698C14.8779 3.46013 14.6021 3.26132 14.2905 3.13878C13.9376 3 13.523 3 12.6936 3H11.3064C10.477 3 10.0624 3 9.70951 3.13878C9.39792 3.26132 9.12208 3.46013 8.90729 3.71698C8.66405 4.00784 8.53292 4.40125 8.27064 5.18807L8 6M14 10V17M10 10V17" stroke="#ff0006" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>
                </button>
            </div>
        </div>
    </div>
    `;
    });
    
    displayList.innerHTML = htmlContent;
}

renderTasks();

function openAddModal() {
    resetModalUI();
    dialog.showModal();
}

function openEditModal(id) {
    currentEditId = id;
    const task = tasks.find(t => t.id === id);
    
    document.getElementById('task-name').value = task.name;
    document.getElementById('modal-header').classList.add('hidden');
    document.getElementById('edit-cancel-btn').classList.remove('hidden');
    document.querySelector('#task-form button[type="submit"]').innerText = "Update";

    selectedPriority = task.priority;
    selectedStatus = task.status;
    
    autoSelectButtons(task.priority, 'priority-group');
    autoSelectButtons(task.status, 'status-group');
    dialog.showModal();
}

function closeTaskModal() {
    dialog.close();
    resetModalUI();
}

function autoSelectButtons(value, groupId) {
    const btns = document.querySelectorAll(`#${groupId} button`);
    btns.forEach(btn => { if (btn.innerText.trim() === value) selectButton(btn, groupId); });
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
}


document.getElementById('task-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('task-name').value.trim();
    if (!nameInput) return alert("Please enter a name");

    const finalPriority = selectedPriority || "Medium";
    const finalStatus = selectedStatus || "To Do";

    if (currentEditId) {
        const index = tasks.findIndex(t => t.id === currentEditId);
        tasks[index] = { ...tasks[index], name: nameInput, priority: finalPriority, status: finalStatus };
    } else {
        tasks.unshift({ id: Date.now(), name: nameInput, priority: finalPriority, status: finalStatus });
    }

    renderTasks();
    closeTaskModal();
});

function openDeleteConfirm(id) {
    taskToDeleteId = id;
    deleteDialog.showModal();
}

function closeDeleteModal() {
    taskToDeleteId = null;
    deleteDialog.close();
}

document.getElementById('confirm-delete-btn').addEventListener('click', () => {
    tasks = tasks.filter(t => t.id !== taskToDeleteId);
    renderTasks();
    closeDeleteModal();
});

function selectButton(element, groupId) {
    const buttons = document.querySelectorAll(`#${groupId} button`);
    buttons.forEach(btn => {
        btn.classList.remove('bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-cyan-500', 'text-white');
        
        const text = btn.innerText.trim();

        if (text === 'High') btn.classList.add('text-red-500');
        else if (text === 'Medium') btn.classList.add('text-yellow-500');
        else if (text === 'Low') btn.classList.add('text-green-500');
        else if (['To Do', 'Progress', 'Done'].includes(text)) btn.classList.add('text-cyan-500');
    });

    element.classList.remove('text-red-500', 'text-yellow-500', 'text-green-500', 'text-cyan-500');
    element.classList.add('text-white');
    const val = element.innerText.trim();

    if (groupId === 'priority-group') {
        selectedPriority = val;
        if (val === 'High') element.classList.add('bg-red-500');
        else if (val === 'Medium') element.classList.add('bg-yellow-500');
        else if (val === 'Low') element.classList.add('bg-green-500');
    } else {
        selectedStatus = val;
        element.classList.add('bg-cyan-500');
    }
}


function resetSelectionStyles() {
    selectedPriority = null;
    selectedStatus = null;
    const allButtons = document.querySelectorAll('#priority-group button, #status-group button');
    allButtons.forEach(btn => {
        btn.classList.remove('bg-red-500', 'bg-yellow-500', 'bg-green-500', 'bg-cyan-500', 'text-white');
        const text = btn.innerText.trim();
        if (text === 'High') btn.classList.add('text-red-500');
        else if (text === 'Medium') btn.classList.add('text-yellow-500');
        else if (text === 'Low') btn.classList.add('text-green-500');
        else btn.classList.add('text-cyan-500');
    });
}

function getPriorityClass(p) {
    if (p === "High") return 'text-red-500';
    if (p === "Medium") return 'text-yellow-500';
    return 'text-green-500';
}

function resetModalUI() {
    currentEditId = null;
    document.getElementById('task-name').value = '';
    document.getElementById('modal-header').classList.remove('hidden');
    document.getElementById('edit-cancel-btn').classList.add('hidden');
    document.querySelector('#task-form button[type="submit"]').innerText = "Add";
    resetSelectionStyles();
}

document.getElementById('edit-cancel-btn').addEventListener('click', closeTaskModal);