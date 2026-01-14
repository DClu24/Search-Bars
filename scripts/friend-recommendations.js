// Graph class using adjacency list
class Graph {
    constructor() {
        this.adjacencyList = new Map();
        this.people = new Map();
    }

    // Add person (vertex)
    addPerson(name) {
        if (!this.adjacencyList.has(name)) {
            this.adjacencyList.set(name, new Set());
            this.people.set(name, {
                name: name,
                avatar: getRandomAvatar(),
                x: Math.random() * 600 + 50,
                y: Math.random() * 300 + 50
            });
            return true;
        }
        return false;
    }

    // Add friendship (edge)
    addFriendship(person1, person2) {
        if (person1 === person2) return false;
        if (!this.adjacencyList.has(person1) || !this.adjacencyList.has(person2)) return false;
        
        this.adjacencyList.get(person1).add(person2);
        this.adjacencyList.get(person2).add(person1);
        return true;
    }

    // Get friends
    getFriends(person) {
        return this.adjacencyList.get(person) || new Set();
    }

    // BFS for friend recommendations
    bfsFindRecommendations(person, maxDepth = 2) {
        if (!this.adjacencyList.has(person)) return [];

        const visited = new Set([person]);
        const queue = [[person, 0]];
        const recommendations = new Map();
        const directFriends = this.getFriends(person);

        while (queue.length > 0) {
            const [current, depth] = queue.shift();

            if (depth >= maxDepth) continue;

            const friends = this.getFriends(current);
            for (const friend of friends) {
                if (!visited.has(friend)) {
                    visited.add(friend);
                    queue.push([friend, depth + 1]);

                    // Recommend if not direct friend and depth > 0
                    if (depth > 0 && !directFriends.has(friend)) {
                        if (!recommendations.has(friend)) {
                            recommendations.set(friend, []);
                        }
                        recommendations.get(friend).push(current);
                    }
                }
            }
        }

        // Convert to array with mutual friends info
        return Array.from(recommendations.entries()).map(([name, mutualFriends]) => ({
            name,
            mutualFriends: mutualFriends.length,
            through: mutualFriends
        })).sort((a, b) => b.mutualFriends - a.mutualFriends);
    }

    // DFS for friend recommendations
    dfsFindRecommendations(person, maxDepth = 2) {
        if (!this.adjacencyList.has(person)) return [];

        const visited = new Set([person]);
        const recommendations = new Map();
        const directFriends = this.getFriends(person);

        const dfs = (current, depth, path) => {
            if (depth >= maxDepth) return;

            const friends = this.getFriends(current);
            for (const friend of friends) {
                if (!visited.has(friend)) {
                    visited.add(friend);
                    
                    // Recommend if not direct friend and depth > 0
                    if (depth > 0 && !directFriends.has(friend)) {
                        if (!recommendations.has(friend)) {
                            recommendations.set(friend, []);
                        }
                        recommendations.get(friend).push(current);
                    }

                    dfs(friend, depth + 1, [...path, friend]);
                }
            }
        };

        dfs(person, 0, [person]);

        return Array.from(recommendations.entries()).map(([name, mutualFriends]) => ({
            name,
            mutualFriends: mutualFriends.length,
            through: mutualFriends
        })).sort((a, b) => b.mutualFriends - a.mutualFriends);
    }

    // BFS to find shortest path
    findPath(start, end) {
        if (!this.adjacencyList.has(start) || !this.adjacencyList.has(end)) return null;
        if (start === end) return [start];

        const visited = new Set([start]);
        const queue = [[start, [start]]];

        while (queue.length > 0) {
            const [current, path] = queue.shift();

            const friends = this.getFriends(current);
            for (const friend of friends) {
                if (friend === end) {
                    return [...path, friend];
                }

                if (!visited.has(friend)) {
                    visited.add(friend);
                    queue.push([friend, [...path, friend]]);
                }
            }
        }

        return null;
    }

    // Get all people
    getAllPeople() {
        return Array.from(this.people.keys());
    }

    // Get person info
    getPerson(name) {
        return this.people.get(name);
    }

    // Get connection count
    getConnectionCount() {
        let count = 0;
        for (const friends of this.adjacencyList.values()) {
            count += friends.size;
        }
        return count / 2; // Each connection counted twice
    }

    // Clear graph
    clear() {
        this.adjacencyList.clear();
        this.people.clear();
    }
}

// Random avatar generator
function getRandomAvatar() {
    const avatars = ['👨', '👩', '👦', '👧', '🧑', '👴', '👵', '👨‍💼', '👩‍💼', '👨‍🎓', '👩‍🎓', '👨‍🔬', '👩‍🔬'];
    return avatars[Math.floor(Math.random() * avatars.length)];
}

// Initialize graph
const socialGraph = new Graph();
let selectedPerson = null;
let firstSelection = null;

// Add person
function addPerson() {
    const input = document.getElementById('personName');
    const name = input.value.trim();

    if (!name) {
        alert('Please enter a name!');
        return;
    }

    if (socialGraph.addPerson(name)) {
        input.value = '';
        updateDisplay();
        updatePersonSelectors();
    } else {
        alert('This person already exists!');
    }
}

// Load sample network
function loadSampleNetwork() {
    socialGraph.clear();
    
    const people = ['Alice', 'Bob', 'Charlie', 'David', 'Emma', 'Frank', 'Grace', 'Henry', 'Iris', 'Jack'];
    people.forEach(name => socialGraph.addPerson(name));

    // Create friendships
    const friendships = [
        ['Alice', 'Bob'], ['Alice', 'Charlie'], ['Alice', 'David'],
        ['Bob', 'Emma'], ['Bob', 'Frank'],
        ['Charlie', 'Grace'], ['Charlie', 'Henry'],
        ['David', 'Emma'], ['Emma', 'Frank'],
        ['Grace', 'Iris'], ['Henry', 'Iris'], ['Iris', 'Jack']
    ];

    friendships.forEach(([p1, p2]) => socialGraph.addFriendship(p1, p2));

    // Position people in a circle for better visualization
    const people_list = socialGraph.getAllPeople();
    people_list.forEach((name, i) => {
        const person = socialGraph.getPerson(name);
        const angle = (i / people_list.length) * 2 * Math.PI;
        person.x = 350 + Math.cos(angle) * 250;
        person.y = 250 + Math.sin(angle) * 180;
    });

    selectedPerson = null;
    firstSelection = null;
    updateDisplay();
    updatePersonSelectors();
}

// Clear network
function clearNetwork() {
    if (confirm('Are you sure you want to clear the network?')) {
        socialGraph.clear();
        selectedPerson = null;
        firstSelection = null;
        updateDisplay();
        updatePersonSelectors();
    }
}

// Handle person click
function handlePersonClick(name) {
    if (!firstSelection) {
        // First selection - select person
        firstSelection = name;
        selectedPerson = name;
        updateDisplay();
        showRecommendations(name);
    } else if (firstSelection === name) {
        // Clicking same person - deselect
        firstSelection = null;
        selectedPerson = null;
        updateDisplay();
        document.getElementById('recommendations').innerHTML = 
            '<p class="placeholder-text">Select a person from the network to see recommendations</p>';
    } else {
        // Second selection - create friendship
        if (socialGraph.addFriendship(firstSelection, name)) {
            console.log(`Friendship created between ${firstSelection} and ${name}`);
        }
        firstSelection = null;
        selectedPerson = name;
        updateDisplay();
        showRecommendations(name);
    }
}

// Show recommendations
function showRecommendations(person) {
    const algorithm = document.querySelector('input[name="algorithm"]:checked').value;
    const recommendations = algorithm === 'bfs' 
        ? socialGraph.bfsFindRecommendations(person)
        : socialGraph.dfsFindRecommendations(person);

    const container = document.getElementById('recommendations');

    if (recommendations.length === 0) {
        container.innerHTML = '<p class="placeholder-text">No recommendations available. Add more connections!</p>';
        return;
    }

    container.innerHTML = recommendations.map(rec => {
        const personInfo = socialGraph.getPerson(rec.name);
        return `
            <div class="recommendation-card" onclick="handlePersonClick('${rec.name}')">
                <div class="avatar">${personInfo.avatar}</div>
                <div class="name">${rec.name}</div>
                <div class="reason">Friend of: ${rec.through[0]}</div>
                <div class="mutual-friends">${rec.mutualFriends} mutual connection${rec.mutualFriends > 1 ? 's' : ''}</div>
            </div>
        `;
    }).join('');
}

// Find connection path
function findPath() {
    const person1 = document.getElementById('person1').value;
    const person2 = document.getElementById('person2').value;
    const resultContainer = document.getElementById('pathResult');

    if (!person1 || !person2) {
        resultContainer.innerHTML = '<p class="no-path">Please select both people</p>';
        return;
    }

    const path = socialGraph.findPath(person1, person2);

    if (!path) {
        resultContainer.innerHTML = `<p class="no-path">No connection found between ${person1} and ${person2}</p>`;
        return;
    }

    let html = '<div class="path-chain">';
    path.forEach((name, i) => {
        const personInfo = socialGraph.getPerson(name);
        html += `
            <div class="path-person">
                <div class="path-person-circle">${personInfo.avatar}</div>
                <div class="path-person-name">${name}</div>
            </div>
        `;
        if (i < path.length - 1) {
            html += '<div class="path-arrow">→</div>';
        }
    });
    html += '</div>';
    html += `<div class="path-info">Degrees of separation: <strong>${path.length - 1}</strong></div>`;
    
    resultContainer.innerHTML = html;
}

// Update all displays
function updateDisplay() {
    updateStats();
    updateNetworkVisualization();
}

// Update statistics
function updateStats() {
    document.getElementById('totalPeople').textContent = socialGraph.getAllPeople().length;
    document.getElementById('totalConnections').textContent = socialGraph.getConnectionCount();
    document.getElementById('selectedPerson').textContent = selectedPerson || 'None';
}

// Update network visualization
function updateNetworkVisualization() {
    const container = document.getElementById('networkVisualization');
    const people = socialGraph.getAllPeople();

    if (people.length === 0) {
        container.innerHTML = '<p class="placeholder-text">Add people to build your social network</p>';
        return;
    }

    // Draw connections first
    let html = '';
    const drawn = new Set();
    
    people.forEach(person => {
        const friends = Array.from(socialGraph.getFriends(person));
        const personInfo = socialGraph.getPerson(person);

        friends.forEach(friend => {
            const key = [person, friend].sort().join('-');
            if (!drawn.has(key)) {
                drawn.add(key);
                const friendInfo = socialGraph.getPerson(friend);
                const length = Math.sqrt(
                    Math.pow(friendInfo.x - personInfo.x, 2) + 
                    Math.pow(friendInfo.y - personInfo.y, 2)
                );
                const angle = Math.atan2(
                    friendInfo.y - personInfo.y,
                    friendInfo.x - personInfo.x
                ) * 180 / Math.PI;

                html += `<div class="connection-line" style="
                    left: ${personInfo.x}px;
                    top: ${personInfo.y}px;
                    width: ${length}px;
                    transform: rotate(${angle}deg);
                "></div>`;
            }
        });
    });

    // Draw people nodes
    people.forEach(name => {
        const person = socialGraph.getPerson(name);
        const isSelected = name === selectedPerson || name === firstSelection;
        
        html += `
            <div class="person-node ${isSelected ? 'selected' : ''}" 
                 style="left: ${person.x - 40}px; top: ${person.y - 40}px;"
                 onclick="handlePersonClick('${name}')">
                <div class="person-avatar">${person.avatar}</div>
                <div class="person-name">${name}</div>
            </div>
        `;
    });

    container.innerHTML = html;
}

// Update person selectors
function updatePersonSelectors() {
    const people = socialGraph.getAllPeople();
    const select1 = document.getElementById('person1');
    const select2 = document.getElementById('person2');

    const options = '<option value="">Select person</option>' + 
        people.map(name => `<option value="${name}">${name}</option>`).join('');

    select1.innerHTML = options;
    select2.innerHTML = options;
}

// Allow adding person with Enter
document.getElementById('personName').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addPerson();
    }
});

// Update recommendations when algorithm changes
document.querySelectorAll('input[name="algorithm"]').forEach(radio => {
    radio.addEventListener('change', () => {
        if (selectedPerson) {
            showRecommendations(selectedPerson);
        }
    });
});

// Initialize
updateDisplay();
updatePersonSelectors();
