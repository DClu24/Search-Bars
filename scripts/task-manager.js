// Heap class (can be min or max heap)
class Heap {
    constructor(isMaxHeap = true) {
        this.heap = [];
        this.isMaxHeap = isMaxHeap;
    }

    // Get parent, left child, right child indices
    getParentIndex(i) { return Math.floor((i - 1) / 2); }
    getLeftChildIndex(i) { return 2 * i + 1; }
    getRightChildIndex(i) { return 2 * i + 2; }

    // Compare function based on heap type
    compare(a, b) {
        if (this.isMaxHeap) {
            return a.priority > b.priority;
        } else {
            return a.priority < b.priority;
        }
    }

    // Swap elements
    swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    // Insert element
    insert(task) {
        this.heap.push(task);
        this.bubbleUp(this.heap.length - 1);
    }

    // Bubble up (after insertion)
    bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this.getParentIndex(index);
            if (this.compare(this.heap[index], this.heap[parentIndex])) {
                this.swap(index, parentIndex);
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    // Extract top element (max or min)
    extract() {
        if (this.heap.length === 0) return null;
        if (this.heap.length === 1) return this.heap.pop();

        const top = this.heap[0];
        this.heap[0] = this.heap.pop();
        this.bubbleDown(0);
        return top;
    }

    // Bubble down (after extraction)
    bubbleDown(index) {
        while (true) {
            let targetIndex = index;
            const leftIndex = this.getLeftChildIndex(index);
            const rightIndex = this.getRightChildIndex(index);

            if (leftIndex < this.heap.length && 
                this.compare(this.heap[leftIndex], this.heap[targetIndex])) {
                targetIndex = leftIndex;
            }

            if (rightIndex < this.heap.length && 
                this.compare(this.heap[rightIndex], this.heap[targetIndex])) {
                targetIndex = rightIndex;
            }

            if (targetIndex !== index) {
                this.swap(index, targetIndex);
                index = targetIndex;
            } else {
                break;
            }
        }
    }

    // Peek at top element
    peek() {
        return this.heap.length > 0 ? this.heap[0] : null;
    }

    // Get size
    size() {
        return this.heap.length;
    }

    // Check if empty
    isEmpty() {
        return this.heap.length === 0;
    }

    // Get all elements (for display)
    getAll() {
        return [...this.heap];
    }

    // Clear heap
    clear() {
        this.heap = [];
    }

    // Change heap type and rebuild
    changeType(isMaxHeap) {
        this.isMaxHeap = isMaxHeap;
        // Rebuild heap
        const elements = [...this.heap];
        this.heap = [];
        elements.forEach(el => this.insert(el));
    }
}

// Task class
class Task {
    constructor(name, priority) {
        this.id = Date.now() + Math.random();
        this.name = name;
        this.priority = parseInt(priority);
        this.timestamp = new Date();
    }

    getPriorityLabel() {
        const labels = {
            5: '🔴 Critical',
            4: '🟠 High',
            3: '🟡 Medium',
            2: '🔵 Low',
            1: '⚪ Very Low'
        };
        return labels[this.priority] || 'Unknown';
    }
}

// Initialize
let taskHeap = new Heap(true); // Max heap by default
let completedTasks = [];

// Add task
function addTask() {
    const nameInput = document.getElementById('taskName');
    const priorityInput = document.getElementById('taskPriority');
    
    const name = nameInput.value.trim();
    const priority = priorityInput.value;

    if (!name) {
        alert('Please enter a task name!');
        return;
    }

    const task = new Task(name, priority);
    taskHeap.insert(task);

    nameInput.value = '';
    priorityInput.value = '3';

    updateDisplay();
}

// Complete top task
function completeTask() {
    const task = taskHeap.extract();
    if (task) {
        task.completedAt = new Date();
        completedTasks.unshift(task);
        updateDisplay();
    }
}

// Clear all tasks
function clearAllTasks() {
    if (confirm('Are you sure you want to clear all tasks?')) {
        taskHeap.clear();
        updateDisplay();
    }
}

// Change heap type
function changeHeapType() {
    const isMaxHeap = document.querySelector('input[name="heapType"]:checked').value === 'max';
    taskHeap.changeType(isMaxHeap);
    updateDisplay();
}

// Update all displays
function updateDisplay() {
    updateStats();
    updateNextTask();
    updateTaskList();
    updateCompletedList();
    updateHeapVisualization();
}

// Update statistics
function updateStats() {
    document.getElementById('totalTasks').textContent = taskHeap.size();
    document.getElementById('completedCount').textContent = completedTasks.length;
    
    const nextTask = taskHeap.peek();
    if (nextTask) {
        document.getElementById('nextPriority').textContent = nextTask.priority;
    } else {
        document.getElementById('nextPriority').textContent = '-';
    }
}

// Update next task display
function updateNextTask() {
    const container = document.getElementById('nextTask');
    const completeBtn = document.getElementById('completeBtn');
    const nextTask = taskHeap.peek();

    if (nextTask) {
        container.innerHTML = `
            <div class="task-name">${nextTask.name}</div>
            <div class="task-priority">${nextTask.getPriorityLabel()} - Priority: ${nextTask.priority}</div>
        `;
        completeBtn.disabled = false;
    } else {
        container.innerHTML = '<p class="placeholder-text">Add tasks to see them prioritized!</p>';
        completeBtn.disabled = true;
    }
}

// Update task list
function updateTaskList() {
    const container = document.getElementById('taskList');
    const tasks = taskHeap.getAll();

    if (tasks.length === 0) {
        container.innerHTML = '';
        return;
    }

    // Sort for display (showing heap order)
    container.innerHTML = tasks.map((task, index) => `
        <div class="task-item priority-${task.priority}">
            <div class="task-info">
                <div class="task-name">${task.name}</div>
                <div class="task-meta">Position in heap: ${index + 1}</div>
            </div>
            <div class="priority-badge priority-${task.priority}">
                ${task.getPriorityLabel()}
            </div>
        </div>
    `).join('');
}

// Update completed list
function updateCompletedList() {
    const container = document.getElementById('completedList');

    if (completedTasks.length === 0) {
        container.innerHTML = '<p class="placeholder-text">No tasks completed yet</p>';
        return;
    }

    container.innerHTML = completedTasks.map(task => `
        <div class="completed-item">
            <div>
                <div class="task-name">${task.name}</div>
                <span class="priority-badge priority-${task.priority}">
                    ${task.getPriorityLabel()}
                </span>
            </div>
            <div class="timestamp">
                ${formatTime(task.completedAt)}
            </div>
        </div>
    `).join('');
}

// Update heap visualization
function updateHeapVisualization() {
    const container = document.getElementById('heapVisualization');
    const tasks = taskHeap.getAll();

    if (tasks.length === 0) {
        container.innerHTML = '<p class="placeholder-text">Add tasks to see the heap structure</p>';
        return;
    }

    // Build tree structure (limited to first 7 elements for clarity)
    const displayTasks = tasks.slice(0, 7);
    let html = '<div class="heap-tree">';

    // Level 0 (root)
    if (displayTasks[0]) {
        html += '<div class="heap-level">';
        html += createHeapNode(displayTasks[0], true);
        html += '</div>';
    }

    // Level 1
    if (displayTasks[1] || displayTasks[2]) {
        html += '<div class="heap-level">';
        if (displayTasks[1]) html += createHeapNode(displayTasks[1], false);
        if (displayTasks[2]) html += createHeapNode(displayTasks[2], false);
        html += '</div>';
    }

    // Level 2
    if (displayTasks.length > 3) {
        html += '<div class="heap-level">';
        for (let i = 3; i < Math.min(7, displayTasks.length); i++) {
            html += createHeapNode(displayTasks[i], false);
        }
        html += '</div>';
    }

    if (tasks.length > 7) {
        html += '<p style="text-align: center; color: var(--text-secondary); margin-top: 1rem;">...and ' + (tasks.length - 7) + ' more tasks</p>';
    }

    html += '</div>';
    container.innerHTML = html;
}

// Create heap node HTML
function createHeapNode(task, isRoot) {
    return `
        <div class="heap-node">
            <div class="heap-node-circle ${isRoot ? 'root' : ''}">
                <div class="heap-node-priority">${task.priority}</div>
            </div>
            <div class="heap-node-label">${task.name}</div>
        </div>
    `;
}

// Format time
function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
}

// Allow adding task with Enter key
document.getElementById('taskName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Initialize display
updateDisplay();

// Add some sample tasks on load for demo
setTimeout(() => {
    const samples = [
        { name: 'Fix critical production bug', priority: 5 },
        { name: 'Review pull requests', priority: 4 },
        { name: 'Update documentation', priority: 2 },
        { name: 'Team meeting notes', priority: 3 }
    ];
    
    samples.forEach(s => {
        const task = new Task(s.name, s.priority);
        taskHeap.insert(task);
    });
    
    updateDisplay();
}, 500);
