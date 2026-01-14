# 🎓 Data Structures & Algorithms Visualizations

An interactive collection of 5 web-based projects demonstrating fundamental computer science concepts through engaging visualizations. Perfect for students learning algorithms and data structures!

## 🌟 Projects Included

### 1. 🔍 Autocomplete Search Bar (Trie)
**Data Structure:** Trie (Prefix Tree)

Build a search box that suggests completions as you type, just like Google! Uses a Trie data structure to efficiently store and retrieve word suggestions.

**Features:**
- Real-time autocomplete suggestions
- Multiple dataset support (Products, Cities, Programming Terms)
- Visual Trie structure display
- Performance metrics (search time, suggestions found)
- Custom word dictionary

**Time Complexity:**
- Insert: O(m) where m is word length
- Search: O(m) for prefix lookup
- Autocomplete: O(m + n) where n is number of suggestions

**Use Cases:** Product search, city names, programming terms, IDE autocomplete

---

### 2. 🗺️ Route Pathfinding (A* Algorithm)
**Algorithm:** A* Pathfinding

Visualize how GPS navigation and game NPCs find the shortest path! Watch the A* algorithm explore a grid and discover the optimal route.

**Features:**
- Interactive grid with start/end points
- Click and drag to draw obstacles
- Real-time pathfinding visualization
- Multiple maze presets (Random, Vertical, Horizontal, Spiral)
- Adjustable animation speed
- Step-by-step exploration tracking

**Time Complexity:** O(b^d) where b is branching factor, d is depth

**Use Cases:** GPS navigation, game AI, robot movement, delivery routing

---

### 3. ✅ Task Priority Manager (Min/Max Heap)
**Data Structure:** Binary Heap (Min/Max)

Manage tasks with priorities where the most important task always stays on top! Uses heap operations to efficiently maintain priority order.

**Features:**
- Add tasks with 5 priority levels (Critical to Very Low)
- Switch between Max Heap (highest first) and Min Heap (lowest first)
- Visual heap tree structure
- Automatic priority sorting
- Completed tasks history
- Sample tasks included

**Time Complexity:**
- Insert: O(log n)
- Extract Max/Min: O(log n)
- Peek: O(1)

**Use Cases:** OS task scheduling, emergency room triage, job queues, event processing

---

### 4. 👥 Friend Recommendations (Graph + BFS/DFS)
**Data Structure:** Graph with Breadth-First Search & Depth-First Search

Build a social network and discover "people you may know" through friend connections! Uses graph traversal to find mutual friends.

**Features:**
- Interactive social network builder
- Visual graph representation with connections
- BFS and DFS algorithm comparison
- Friend recommendations (friends of friends)
- Connection path finder
- Degree of separation calculator
- Sample network included

**Time Complexity:** O(V + E) where V is vertices, E is edges

**Use Cases:** LinkedIn/Facebook suggestions, social networks, connection discovery

---

### 5. 📦 Inventory Search (Binary Search)
**Algorithm:** Binary Search vs Linear Search

See the massive efficiency difference between binary and linear search! Perfect for understanding why sorted data matters.

**Features:**
- Side-by-side algorithm comparison
- Visual step-by-step execution
- Performance metrics (comparisons, time)
- Comparison chart showing efficiency gains
- Generate inventories (100, 1,000, 10,000 products)
- Real-time search visualization

**Time Complexity:**
- Binary Search: O(log n)
- Linear Search: O(n)

**Performance Example:**
- 10,000 items: Binary = 14 comparisons, Linear = 10,000 comparisons
- **714x faster!**

**Use Cases:** E-commerce product search, database queries, dictionary lookup

---

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation or build process required!

### Running the Project

1. **Clone or Download** this repository to your computer

2. **Open the project:**
   - Navigate to the project folder
   - Open `index.html` in your web browser
   - Or use a local server (recommended):
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Python 2
     python -m SimpleHTTPServer 8000
     
     # Node.js (if you have http-server installed)
     npx http-server
     ```

3. **Explore!** Click on any project card to start learning

---

## 📁 Project Structure

```
SearchBAr/
├── index.html                          # Main landing page
├── autocomplete.html                   # Trie autocomplete project
├── pathfinding.html                    # A* pathfinding project
├── task-manager.html                   # Heap task manager project
├── friend-recommendations.html         # Graph social network project
├── inventory-search.html               # Binary search project
├── styles/
│   ├── main.css                       # Shared global styles
│   ├── autocomplete.css               # Autocomplete-specific styles
│   ├── pathfinding.css                # Pathfinding-specific styles
│   ├── task-manager.css               # Task manager-specific styles
│   ├── friend-recommendations.css     # Social network-specific styles
│   └── inventory-search.css           # Inventory search-specific styles
└── scripts/
    ├── autocomplete.js                # Trie implementation
    ├── pathfinding.js                 # A* algorithm implementation
    ├── task-manager.js                # Heap implementation
    ├── friend-recommendations.js      # Graph + BFS/DFS implementation
    └── inventory-search.js            # Binary/Linear search implementation
```

---

## 🎯 Learning Objectives

Each project teaches:
- **Algorithm/Data Structure Theory:** How it works conceptually
- **Implementation:** Clean, readable code you can study
- **Visualization:** See the algorithm in action
- **Complexity Analysis:** Understand Big O notation practically
- **Real-World Applications:** Where these concepts are actually used

---

## 🎨 Features

- **Fully Interactive:** Click, drag, type - all projects are hands-on
- **Visual Feedback:** Animations show exactly what the algorithm is doing
- **Performance Metrics:** See real-time statistics and comparisons
- **Educational:** Each project includes complexity analysis and use cases
- **Responsive Design:** Works on desktop, tablet, and mobile
- **No Dependencies:** Pure vanilla JavaScript, HTML, and CSS
- **Sample Data:** All projects include example datasets to get started

---

## 💡 Usage Tips

### Autocomplete Search Bar
1. Load a sample dataset or add your own words
2. Start typing in the search box
3. Watch suggestions appear instantly
4. Use arrow keys to navigate suggestions

### Route Pathfinding
1. Click to place start point (green)
2. Click again to place end point (red)
3. Drag to draw walls
4. Click "Find Path" to watch A* work its magic
5. Try different maze patterns for variety

### Task Priority Manager
1. Add tasks with different priority levels
2. Watch them automatically sort
3. Switch between Max and Min heap
4. Complete tasks to see them move to history
5. Observe the heap structure visualization

### Friend Recommendations
1. Add people or load sample network
2. Click a person to select them
3. Click another to create a friendship
4. Select someone to see friend recommendations
5. Use path finder to see connection chains

### Inventory Search
1. Generate an inventory (try different sizes)
2. Enter a product ID
3. Click "Compare Both" to see the efficiency difference
4. Watch the step-by-step execution
5. Notice how binary search scales better with larger datasets

---

## 🧑‍🎓 Educational Context

These projects are perfect for:
- **Computer Science Students:** Visualize concepts you're learning in class
- **Self-Learners:** Interactive way to understand algorithms
- **Teachers/Professors:** Use as teaching aids or demos
- **Interview Prep:** Understand common coding interview topics
- **Portfolio Projects:** Showcase your understanding of CS fundamentals

---

## 🌐 Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

---

## 📚 Algorithms & Data Structures Covered

1. **Trie (Prefix Tree)** - Efficient string storage and prefix matching
2. **A* Pathfinding** - Heuristic-based shortest path algorithm
3. **Binary Heap** - Complete binary tree for priority queues
4. **Graph** - Nodes and edges representing relationships
5. **BFS (Breadth-First Search)** - Level-by-level graph traversal
6. **DFS (Depth-First Search)** - Depth-exploring graph traversal
7. **Binary Search** - Divide-and-conquer search algorithm
8. **Linear Search** - Sequential search for comparison

---

## 🤝 Contributing

Feel free to:
- Report bugs or issues
- Suggest new features or projects
- Improve documentation
- Add more sample datasets
- Enhance visualizations

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🎉 Acknowledgments

Built to demonstrate real-world applications of fundamental CS concepts in an engaging, visual way!

**Happy Learning! 🚀**

---

## 📧 Contact

For questions, suggestions, or feedback about these visualizations, feel free to reach out!

---

### Quick Start Commands

```bash
# Clone the repository
git clone <repository-url>

# Navigate to the directory
cd SearchBAr

# Open in browser (option 1 - direct)
open index.html

# Open with local server (option 2 - recommended)
python -m http.server 8000
# Then visit: http://localhost:8000
```

Enjoy exploring data structures and algorithms! 🎓✨
