const taskInput = document.getElementById('taskInput');
const priorityInput = document.getElementById('priorityInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const progressBar = document.getElementById('progressBar');
const emptyMessage = document.getElementById('emptyMessage');
const filterBtns = document.querySelectorAll('.filter-btn');
const toastContainer = document.getElementById('toast-container');

function updateUI() {
    const tasks = taskList.querySelectorAll('li');
    const completed = taskList.querySelectorAll('.completed').length;

    emptyMessage.style.display = tasks.length === 0 ? 'block' : 'none';

    const progress = tasks.length === 0 ? 0 : (completed / tasks.length) * 100;
    progressBar.style.width = `${progress}%`;
}

function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.classList.add('hiding');
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, 3000);
}

function createTask(text, priority, completed = false) {
    const li = document.createElement('li');
    li.className = `priority-${priority}`;
    if (completed) li.classList.add('completed');

    li.innerHTML = `
        <span>${text}<span>
        <button class="remove-btn">Excluir<button>
    `;

    li.addEventListener('click', (e) => {
        if (e.target.tagName !== 'BUTTON') {
            li.classList.toggle('completed');

            if (li.classList.contains('completed')) {
                showToast("Tarefa concluída!");
            }

            save();
            updateUI();
        }
    });

    li.querySelector('.remove-btn').onclick = () => {
        li.style.opacity = '0';
        li.style.transform = 'scale(0.8)';
        setTimeout(() => { li.remove(); save(); updateUI(); }, 300);
    };

    return li;
}

addTaskBtn.onclick = () => {
    const val = taskInput.value.trim();
    if (!val) return;
    taskList.appendChild(createTask(val, priorityInput.value));
    taskInput.value = ''; 
    save();
    updateUI();
};

function save() {
    const arr = [];
    taskList.querySelectorAll('li').forEach(li => {
        arr.push({
            text: li.querySelector('span').textContent,
            priority: li.classList.contains('priority-high') ? 'high' :
                      li.classList.contains('priority-low') ? 'low' : 'medium',
            completed: li.classList.contains('completed')
        });
    });
    localStorage.setItem('aesthetic_v2', JSON.stringify(arr));
}

filterBtns.forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        taskList.querySelectorAll('li').forEach(li => {
            const isDone = li.classList.contains('completed');
            li.style.display = (filter === 'all' || (filter === 'completed' && isDone) || (filter === 'pending' && !isDone)) ? 'flex' : 'none';
        });
    };
});

document.getElementById('clearCompletedBtn').onclick = () => {
    const completedTasks = taskList.querySelectorAll('.completed');
    if (completedTasks.length > 0) {
        completedTasks.forEach(li => li.remove());
        save();
        updateUI();
        showToast("Tarefas conluídas limpas!");
    }

};

const saved = JSON.parse(localStorage.getItem('aesthetic_v2') || '[]');
saved.forEach(t => taskList.appendChild(createTask(t.text, t.priority, t.completed)));
updateUI();

