// Grid configuration
const ROWS = 20;
const COLS = 30;
let grid = [];
let startNode = null;
let endNode = null;
let isDrawing = false;
let isRunning = false;
let animationSpeed = 50;

// Node class
class Node {
    constructor(row, col) {
        this.row = row;
        this.col = col;
        this.isWall = false;
        this.isStart = false;
        this.isEnd = false;
        this.isVisited = false;
        this.isPath = false;
        this.g = Infinity; // Cost from start
        this.h = 0; // Heuristic cost to end
        this.f = Infinity; // Total cost
        this.parent = null;
    }

    reset() {
        this.isVisited = false;
        this.isPath = false;
        this.g = Infinity;
        this.h = 0;
        this.f = Infinity;
        this.parent = null;
    }
}

// Initialize grid
function initGrid() {
    grid = [];
    const gridElement = document.getElementById('grid');
    gridElement.innerHTML = '';
    gridElement.style.gridTemplateColumns = `repeat(${COLS}, 25px)`;
    gridElement.style.gridTemplateRows = `repeat(${ROWS}, 25px)`;

    for (let row = 0; row < ROWS; row++) {
        const currentRow = [];
        for (let col = 0; col < COLS; col++) {
            const node = new Node(row, col);
            currentRow.push(node);

            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.id = `cell-${row}-${col}`;
            cell.addEventListener('mousedown', () => handleCellClick(row, col));
            cell.addEventListener('mouseenter', () => handleCellEnter(row, col));
            cell.addEventListener('mouseup', () => isDrawing = false);
            gridElement.appendChild(cell);
        }
        grid.push(currentRow);
    }
}

// Handle cell click
function handleCellClick(row, col) {
    if (isRunning) return;
    
    const node = grid[row][col];
    const cell = document.getElementById(`cell-${row}-${col}`);

    // Place start node
    if (!startNode && !node.isEnd) {
        startNode = node;
        node.isStart = true;
        cell.classList.add('start');
    }
    // Place end node
    else if (startNode && !endNode && !node.isStart) {
        endNode = node;
        node.isEnd = true;
        cell.classList.add('end');
    }
    // Toggle wall
    else if (startNode && endNode && !node.isStart && !node.isEnd) {
        isDrawing = true;
        toggleWall(row, col);
    }
}

// Handle cell enter (for drawing walls)
function handleCellEnter(row, col) {
    if (!isDrawing || isRunning) return;
    toggleWall(row, col);
}

// Toggle wall
function toggleWall(row, col) {
    const node = grid[row][col];
    const cell = document.getElementById(`cell-${row}-${col}`);

    if (!node.isStart && !node.isEnd) {
        node.isWall = !node.isWall;
        cell.classList.toggle('wall');
    }
}

// Reset grid
function resetGrid() {
    startNode = null;
    endNode = null;
    isDrawing = false;
    isRunning = false;
    initGrid();
    updateStats(0, 0, 0);
}

// Clear path only
function clearPath() {
    if (isRunning) return;
    
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            const node = grid[row][col];
            const cell = document.getElementById(`cell-${row}-${col}`);
            
            node.reset();
            cell.classList.remove('visited', 'path', 'current');
        }
    }
    updateStats(0, 0, 0);
}

// Manhattan distance heuristic
function heuristic(node1, node2) {
    return Math.abs(node1.row - node2.row) + Math.abs(node1.col - node2.col);
}

// Get neighbors
function getNeighbors(node) {
    const neighbors = [];
    const { row, col } = node;

    // Up, Right, Down, Left
    const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]];

    for (const [dr, dc] of directions) {
        const newRow = row + dr;
        const newCol = col + dc;

        if (newRow >= 0 && newRow < ROWS && newCol >= 0 && newCol < COLS) {
            const neighbor = grid[newRow][newCol];
            if (!neighbor.isWall) {
                neighbors.push(neighbor);
            }
        }
    }

    return neighbors;
}

// A* Algorithm
async function aStar() {
    if (!startNode || !endNode) {
        alert('Please set both start and end points!');
        return;
    }

    isRunning = true;
    const startTime = performance.now();
    
    // Initialize start node
    startNode.g = 0;
    startNode.h = heuristic(startNode, endNode);
    startNode.f = startNode.h;

    const openSet = [startNode];
    const closedSet = new Set();
    let nodesExplored = 0;

    while (openSet.length > 0) {
        // Find node with lowest f score
        let currentIndex = 0;
        for (let i = 1; i < openSet.length; i++) {
            if (openSet[i].f < openSet[currentIndex].f) {
                currentIndex = i;
            }
        }

        const current = openSet[currentIndex];
        
        // Visualize current node
        const currentCell = document.getElementById(`cell-${current.row}-${current.col}`);
        if (!current.isStart && !current.isEnd) {
            currentCell.classList.add('current');
            await sleep(101 - animationSpeed);
            currentCell.classList.remove('current');
        }

        // Check if we reached the end
        if (current === endNode) {
            const endTime = performance.now();
            await reconstructPath(current);
            updateStats(nodesExplored, getPathLength(current), (endTime - startTime).toFixed(2));
            isRunning = false;
            return;
        }

        // Move current from open to closed
        openSet.splice(currentIndex, 1);
        closedSet.add(current);
        current.isVisited = true;
        nodesExplored++;

        // Visualize visited node
        if (!current.isStart && !current.isEnd) {
            currentCell.classList.add('visited');
        }

        // Check all neighbors
        const neighbors = getNeighbors(current);
        for (const neighbor of neighbors) {
            if (closedSet.has(neighbor)) continue;

            const tentativeG = current.g + 1;

            if (!openSet.includes(neighbor)) {
                openSet.push(neighbor);
            } else if (tentativeG >= neighbor.g) {
                continue;
            }

            // This path is the best so far
            neighbor.parent = current;
            neighbor.g = tentativeG;
            neighbor.h = heuristic(neighbor, endNode);
            neighbor.f = neighbor.g + neighbor.h;
        }
    }

    // No path found
    const endTime = performance.now();
    updateStats(nodesExplored, 0, (endTime - startTime).toFixed(2));
    alert('No path found!');
    isRunning = false;
}

// Reconstruct path
async function reconstructPath(endNode) {
    const path = [];
    let current = endNode;

    while (current.parent) {
        path.unshift(current);
        current = current.parent;
    }

    // Animate path
    for (const node of path) {
        if (!node.isEnd) {
            const cell = document.getElementById(`cell-${node.row}-${node.col}`);
            cell.classList.add('path');
            await sleep(50);
        }
    }
}

// Get path length
function getPathLength(endNode) {
    let length = 0;
    let current = endNode;
    while (current.parent) {
        length++;
        current = current.parent;
    }
    return length;
}

// Sleep function for animation
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Start pathfinding
function startPathfinding() {
    if (isRunning) return;
    clearPath();
    aStar();
}

// Update statistics
function updateStats(explored, pathLength, time) {
    document.getElementById('nodesExplored').textContent = explored;
    document.getElementById('pathLength').textContent = pathLength;
    document.getElementById('executionTime').textContent = time + 'ms';
}

// Generate mazes
function generateMaze(type) {
    if (isRunning) return;
    
    resetGrid();
    
    switch(type) {
        case 'random':
            generateRandomMaze();
            break;
        case 'vertical':
            generateVerticalMaze();
            break;
        case 'horizontal':
            generateHorizontalMaze();
            break;
        case 'spiral':
            generateSpiralMaze();
            break;
    }
    
    // Set default start and end
    if (!startNode) {
        handleCellClick(1, 1);
    }
    if (!endNode) {
        handleCellClick(ROWS - 2, COLS - 2);
    }
}

function generateRandomMaze() {
    for (let row = 0; row < ROWS; row++) {
        for (let col = 0; col < COLS; col++) {
            if (Math.random() < 0.3) {
                const node = grid[row][col];
                const cell = document.getElementById(`cell-${row}-${col}`);
                node.isWall = true;
                cell.classList.add('wall');
            }
        }
    }
}

function generateVerticalMaze() {
    for (let col = 4; col < COLS; col += 6) {
        const gap = Math.floor(Math.random() * ROWS);
        for (let row = 0; row < ROWS; row++) {
            if (row !== gap) {
                const node = grid[row][col];
                const cell = document.getElementById(`cell-${row}-${col}`);
                node.isWall = true;
                cell.classList.add('wall');
            }
        }
    }
}

function generateHorizontalMaze() {
    for (let row = 4; row < ROWS; row += 6) {
        const gap = Math.floor(Math.random() * COLS);
        for (let col = 0; col < COLS; col++) {
            if (col !== gap) {
                const node = grid[row][col];
                const cell = document.getElementById(`cell-${row}-${col}`);
                node.isWall = true;
                cell.classList.add('wall');
            }
        }
    }
}

function generateSpiralMaze() {
    let top = 2, bottom = ROWS - 3, left = 2, right = COLS - 3;
    
    while (top <= bottom && left <= right) {
        // Top row
        for (let col = left; col <= right; col++) {
            const node = grid[top][col];
            const cell = document.getElementById(`cell-${top}-${col}`);
            node.isWall = true;
            cell.classList.add('wall');
        }
        top += 3;
        
        // Right column
        for (let row = top; row <= bottom; row++) {
            const node = grid[row][right];
            const cell = document.getElementById(`cell-${row}-${right}`);
            node.isWall = true;
            cell.classList.add('wall');
        }
        right -= 3;
        
        // Bottom row
        if (top <= bottom) {
            for (let col = right; col >= left; col--) {
                const node = grid[bottom][col];
                const cell = document.getElementById(`cell-${bottom}-${col}`);
                node.isWall = true;
                cell.classList.add('wall');
            }
            bottom -= 3;
        }
        
        // Left column
        if (left <= right) {
            for (let row = bottom; row >= top; row--) {
                const node = grid[row][left];
                const cell = document.getElementById(`cell-${row}-${left}`);
                node.isWall = true;
                cell.classList.add('wall');
            }
            left += 3;
        }
    }
}

// Speed slider
document.getElementById('speedSlider').addEventListener('input', (e) => {
    animationSpeed = parseInt(e.target.value);
    const label = document.getElementById('speedLabel');
    if (animationSpeed < 33) label.textContent = 'Slow';
    else if (animationSpeed < 66) label.textContent = 'Medium';
    else label.textContent = 'Fast';
});

// Prevent text selection while dragging
document.addEventListener('mouseup', () => {
    isDrawing = false;
});

// Initialize
initGrid();
