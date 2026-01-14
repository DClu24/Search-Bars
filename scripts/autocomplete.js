// Trie Node class
class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
        this.word = null;
    }
}

// Trie class
class Trie {
    constructor() {
        this.root = new TrieNode();
        this.wordCount = 0;
    }

    // Insert a word into the trie
    insert(word) {
        word = word.toLowerCase().trim();
        if (!word) return;

        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) {
                node.children[char] = new TrieNode();
            }
            node = node.children[char];
        }
        
        if (!node.isEndOfWord) {
            node.isEndOfWord = true;
            node.word = word;
            this.wordCount++;
        }
    }

    // Search for words with given prefix
    searchPrefix(prefix) {
        const startTime = performance.now();
        prefix = prefix.toLowerCase().trim();
        
        if (!prefix) {
            return { suggestions: [], time: 0 };
        }

        let node = this.root;
        
        // Navigate to the prefix
        for (let char of prefix) {
            if (!node.children[char]) {
                const endTime = performance.now();
                return { suggestions: [], time: (endTime - startTime).toFixed(3) };
            }
            node = node.children[char];
        }

        // Collect all words with this prefix
        const suggestions = [];
        this._collectWords(node, suggestions);
        
        const endTime = performance.now();
        return { 
            suggestions: suggestions.slice(0, 10), // Limit to 10 suggestions
            time: (endTime - startTime).toFixed(3)
        };
    }

    // Helper method to collect all words from a node
    _collectWords(node, words) {
        if (node.isEndOfWord) {
            words.push(node.word);
        }

        for (let char in node.children) {
            this._collectWords(node.children[char], words);
        }
    }

    // Clear all words
    clear() {
        this.root = new TrieNode();
        this.wordCount = 0;
    }

    // Get all words in the trie
    getAllWords() {
        const words = [];
        this._collectWords(this.root, words);
        return words;
    }
}

// Initialize the trie
const trie = new Trie();
let currentHighlight = -1;

// Sample datasets
const datasets = {
    products: [
        'iPhone', 'iPad', 'MacBook', 'AirPods', 'Apple Watch', 'iMac',
        'Samsung Galaxy', 'Samsung TV', 'Sony Playstation', 'Sony Camera',
        'Dell Laptop', 'Dell Monitor', 'HP Printer', 'HP Laptop',
        'Lenovo Thinkpad', 'Logitech Mouse', 'Logitech Keyboard',
        'Canon Camera', 'Nikon Camera', 'Microsoft Surface',
        'Nike Shoes', 'Adidas Sneakers', 'Puma Trainers',
        'Coffee Maker', 'Blender', 'Toaster', 'Microwave',
        'Headphones', 'Speaker', 'Smartwatch', 'Tablet'
    ],
    cities: [
        'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix',
        'Philadelphia', 'San Antonio', 'San Diego', 'Dallas', 'San Jose',
        'Austin', 'Jacksonville', 'San Francisco', 'Seattle', 'Denver',
        'Washington', 'Boston', 'Nashville', 'Portland', 'Las Vegas',
        'Detroit', 'Memphis', 'Louisville', 'Milwaukee', 'Baltimore',
        'London', 'Paris', 'Tokyo', 'Berlin', 'Madrid', 'Rome',
        'Amsterdam', 'Barcelona', 'Vienna', 'Prague', 'Dublin'
    ],
    programming: [
        'JavaScript', 'Python', 'Java', 'TypeScript', 'C++', 'C#',
        'Ruby', 'Go', 'Rust', 'Swift', 'Kotlin', 'PHP',
        'Algorithm', 'Array', 'Binary Tree', 'Graph', 'Hash Table',
        'Stack', 'Queue', 'Linked List', 'Heap', 'Trie',
        'Sorting', 'Searching', 'Recursion', 'Dynamic Programming',
        'Big O Notation', 'Time Complexity', 'Space Complexity',
        'Frontend', 'Backend', 'Full Stack', 'API', 'Database',
        'React', 'Angular', 'Vue', 'Node.js', 'Express', 'Django'
    ]
};

// Load sample data
function loadSampleData() {
    const allWords = [...datasets.products, ...datasets.cities, ...datasets.programming];
    allWords.forEach(word => trie.insert(word));
    updateStats();
    updateVisualization();
    showNotification('Sample data loaded!');
}

// Load specific dataset
function loadDataset(type) {
    trie.clear();
    datasets[type].forEach(word => trie.insert(word));
    updateStats();
    updateVisualization();
    showNotification(`${type.charAt(0).toUpperCase() + type.slice(1)} dataset loaded!`);
}

// Add a word to the trie
function addWord() {
    const input = document.getElementById('newWord');
    const word = input.value.trim();
    
    if (word) {
        trie.insert(word);
        input.value = '';
        updateStats();
        updateVisualization();
        showNotification(`"${word}" added to dictionary!`);
    }
}

// Clear the trie
function clearTrie() {
    trie.clear();
    updateStats();
    updateVisualization();
    document.getElementById('suggestionsBox').classList.remove('active');
    showNotification('Dictionary cleared!');
}

// Update statistics
function updateStats() {
    document.getElementById('wordCount').textContent = trie.wordCount;
}

// Handle search input
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
    const query = e.target.value;
    handleSearch(query);
});

searchInput.addEventListener('keydown', (e) => {
    const suggestionsBox = document.getElementById('suggestionsBox');
    const suggestions = suggestionsBox.querySelectorAll('.suggestion-item');
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        currentHighlight = Math.min(currentHighlight + 1, suggestions.length - 1);
        updateHighlight(suggestions);
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        currentHighlight = Math.max(currentHighlight - 1, -1);
        updateHighlight(suggestions);
    } else if (e.key === 'Enter') {
        e.preventDefault();
        if (currentHighlight >= 0 && suggestions[currentHighlight]) {
            selectSuggestion(suggestions[currentHighlight].textContent);
        }
    } else if (e.key === 'Escape') {
        suggestionsBox.classList.remove('active');
    }
});

// Handle search
function handleSearch(query) {
    const suggestionsBox = document.getElementById('suggestionsBox');
    
    if (!query) {
        suggestionsBox.classList.remove('active');
        document.getElementById('suggestionCount').textContent = '0';
        document.getElementById('searchTime').textContent = '0ms';
        return;
    }

    const result = trie.searchPrefix(query);
    const { suggestions, time } = result;
    
    document.getElementById('searchTime').textContent = `${time}ms`;
    document.getElementById('suggestionCount').textContent = suggestions.length;

    if (suggestions.length > 0) {
        displaySuggestions(suggestions, query);
    } else {
        suggestionsBox.innerHTML = '<div class="no-suggestions">No suggestions found</div>';
        suggestionsBox.classList.add('active');
    }
    
    currentHighlight = -1;
}

// Display suggestions
function displaySuggestions(suggestions, query) {
    const suggestionsBox = document.getElementById('suggestionsBox');
    const queryLower = query.toLowerCase();
    
    suggestionsBox.innerHTML = suggestions.map(word => {
        const index = word.toLowerCase().indexOf(queryLower);
        const before = word.substring(0, index);
        const match = word.substring(index, index + query.length);
        const after = word.substring(index + query.length);
        
        return `<div class="suggestion-item" onclick="selectSuggestion('${word}')">
            ${before}<span class="match">${match}</span>${after}
        </div>`;
    }).join('');
    
    suggestionsBox.classList.add('active');
}

// Update highlight
function updateHighlight(suggestions) {
    suggestions.forEach((item, index) => {
        if (index === currentHighlight) {
            item.classList.add('highlighted');
            item.scrollIntoView({ block: 'nearest' });
        } else {
            item.classList.remove('highlighted');
        }
    });
}

// Select suggestion
function selectSuggestion(word) {
    searchInput.value = word;
    document.getElementById('suggestionsBox').classList.remove('active');
    currentHighlight = -1;
}

// Close suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-section')) {
        document.getElementById('suggestionsBox').classList.remove('active');
    }
});

// Update visualization (simplified version)
function updateVisualization() {
    const container = document.getElementById('trieVisualization');
    const allWords = trie.getAllWords();
    
    if (allWords.length === 0) {
        container.innerHTML = '<p class="placeholder-text">Start typing or add words to see the Trie structure</p>';
        return;
    }

    // Show word count and some example paths
    const examples = allWords.slice(0, 5);
    let html = '<div style="text-align: center;">';
    html += '<h3>Sample Words in Trie:</h3>';
    html += '<div class="trie-level">';
    examples.forEach(word => {
        html += `<div class="trie-branch">`;
        html += `<div class="trie-node word-end">${word}</div>`;
        html += `</div>`;
    });
    html += '</div>';
    if (allWords.length > 5) {
        html += `<p style="color: var(--text-secondary); margin-top: 1rem;">...and ${allWords.length - 5} more words</p>`;
    }
    html += '</div>';
    
    container.innerHTML = html;
}

// Show notification
function showNotification(message) {
    // Simple notification - you can enhance this
    console.log(message);
}

// Initialize
updateStats();

// Allow adding word with Enter key
document.getElementById('newWord').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addWord();
    }
});
