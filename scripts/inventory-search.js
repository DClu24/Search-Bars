// Product class
class Product {
    constructor(id, name, price, category) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.icon = this.getIcon(category);
    }

    getIcon(category) {
        const icons = {
            'Electronics': '💻',
            'Clothing': '👕',
            'Food': '🍕',
            'Books': '📚',
            'Sports': '⚽',
            'Home': '🏠',
            'Toys': '🎮',
            'Beauty': '💄'
        };
        return icons[category] || '📦';
    }
}

// Product database
let inventory = [];
let searchHistory = [];

// Product name templates
const productTemplates = {
    'Electronics': ['Laptop', 'Phone', 'Tablet', 'Monitor', 'Keyboard', 'Mouse', 'Headphones', 'Speaker', 'Camera', 'Printer'],
    'Clothing': ['T-Shirt', 'Jeans', 'Jacket', 'Sweater', 'Dress', 'Shoes', 'Hat', 'Socks', 'Scarf', 'Gloves'],
    'Food': ['Pizza', 'Burger', 'Pasta', 'Salad', 'Sandwich', 'Soup', 'Sushi', 'Tacos', 'Noodles', 'Rice'],
    'Books': ['Novel', 'Textbook', 'Magazine', 'Comic', 'Journal', 'Dictionary', 'Encyclopedia', 'Cookbook', 'Biography', 'Poetry'],
    'Sports': ['Ball', 'Racket', 'Bike', 'Weights', 'Mat', 'Rope', 'Gloves', 'Helmet', 'Jersey', 'Shoes'],
    'Home': ['Lamp', 'Chair', 'Table', 'Bed', 'Couch', 'Rug', 'Curtain', 'Mirror', 'Clock', 'Vase'],
    'Toys': ['Doll', 'Car', 'Puzzle', 'Board Game', 'Action Figure', 'Building Blocks', 'Stuffed Animal', 'Robot', 'Ball', 'Kite'],
    'Beauty': ['Lipstick', 'Mascara', 'Perfume', 'Lotion', 'Shampoo', 'Soap', 'Cream', 'Powder', 'Brush', 'Nail Polish']
};

// Generate inventory
function generateInventory(size) {
    inventory = [];
    const categories = Object.keys(productTemplates);

    for (let i = 0; i < size; i++) {
        const category = categories[i % categories.length];
        const templates = productTemplates[category];
        const template = templates[Math.floor(Math.random() * templates.length)];
        const brand = ['Premium', 'Deluxe', 'Standard', 'Basic', 'Pro', 'Ultra', 'Super', 'Mega'][Math.floor(Math.random() * 8)];
        
        const product = new Product(
            1000 + i,
            `${brand} ${template}`,
            (Math.random() * 500 + 10).toFixed(2),
            category
        );
        inventory.push(product);
    }

    // Sort by ID (required for binary search)
    inventory.sort((a, b) => a.id - b.id);

    updateInventoryDisplay();
}

// Binary Search
async function binarySearch(target, visualize = false) {
    const startTime = performance.now();
    let left = 0;
    let right = inventory.length - 1;
    let comparisons = 0;
    const steps = [];

    while (left <= right) {
        comparisons++;
        const mid = Math.floor((left + right) / 2);
        const midProduct = inventory[mid];

        steps.push({
            type: 'checking',
            index: mid,
            message: `Checking index ${mid}: ID ${midProduct.id}`,
            left: left,
            right: right
        });

        if (visualize) {
            await visualizeStep('binary', mid, left, right);
        }

        if (midProduct.id === target) {
            steps.push({
                type: 'found',
                index: mid,
                message: `Found! Product ID ${target} at index ${mid}`
            });
            const endTime = performance.now();
            return {
                found: true,
                product: midProduct,
                comparisons,
                time: (endTime - startTime).toFixed(3),
                steps
            };
        } else if (midProduct.id < target) {
            steps.push({
                type: 'eliminated',
                message: `${midProduct.id} < ${target}, eliminating left half (indices 0-${mid})`
            });
            left = mid + 1;
        } else {
            steps.push({
                type: 'eliminated',
                message: `${midProduct.id} > ${target}, eliminating right half (indices ${mid}-${right})`
            });
            right = mid - 1;
        }
    }

    const endTime = performance.now();
    return {
        found: false,
        comparisons,
        time: (endTime - startTime).toFixed(3),
        steps
    };
}

// Linear Search
async function linearSearch(target, visualize = false) {
    const startTime = performance.now();
    let comparisons = 0;
    const steps = [];

    for (let i = 0; i < inventory.length; i++) {
        comparisons++;
        const product = inventory[i];

        steps.push({
            type: 'checking',
            index: i,
            message: `Checking index ${i}: ID ${product.id}`
        });

        if (visualize) {
            await visualizeStep('linear', i);
        }

        if (product.id === target) {
            steps.push({
                type: 'found',
                index: i,
                message: `Found! Product ID ${target} at index ${i}`
            });
            const endTime = performance.now();
            return {
                found: true,
                product,
                comparisons,
                time: (endTime - startTime).toFixed(3),
                steps
            };
        }
    }

    const endTime = performance.now();
    return {
        found: false,
        comparisons,
        time: (endTime - startTime).toFixed(3),
        steps
    };
}

// Visualize step
function visualizeStep(type, index, left = null, right = null) {
    return new Promise(resolve => {
        setTimeout(resolve, 100);
    });
}

// Search by name
function searchByName(query) {
    const results = inventory.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase())
    );
    return results;
}

// Execute binary search
async function searchBinary() {
    const query = document.getElementById('searchQuery').value.trim();
    if (!query) {
        alert('Please enter a product ID or name!');
        return;
    }

    if (inventory.length === 0) {
        alert('Please generate inventory first!');
        return;
    }

    const target = parseInt(query);
    if (isNaN(target)) {
        alert('Binary search requires a numeric product ID!');
        return;
    }

    const result = await binarySearch(target, true);
    displayResult('binary', result);
}

// Execute linear search
async function searchLinear() {
    const query = document.getElementById('searchQuery').value.trim();
    if (!query) {
        alert('Please enter a product ID or name!');
        return;
    }

    if (inventory.length === 0) {
        alert('Please generate inventory first!');
        return;
    }

    const target = parseInt(query);
    if (isNaN(target)) {
        alert('Linear search requires a numeric product ID for this demo!');
        return;
    }

    const result = await linearSearch(target, true);
    displayResult('linear', result);
}

// Execute both searches
async function searchBoth() {
    const query = document.getElementById('searchQuery').value.trim();
    if (!query) {
        alert('Please enter a product ID!');
        return;
    }

    if (inventory.length === 0) {
        alert('Please generate inventory first!');
        return;
    }

    const target = parseInt(query);
    if (isNaN(target)) {
        alert('Please enter a numeric product ID!');
        return;
    }

    // Run both searches
    const binaryResult = await binarySearch(target, false);
    const linearResult = await linearSearch(target, false);

    displayResult('binary', binaryResult);
    displayResult('linear', linearResult);
    displayComparison(binaryResult, linearResult);

    // Save to history
    searchHistory.push({
        query: target,
        binary: binaryResult,
        linear: linearResult
    });
}

// Display search result
function displayResult(type, result) {
    const resultContainer = document.getElementById(`${type}Result`);
    const comparisonsElement = document.getElementById(`${type}Comparisons`);
    const timeElement = document.getElementById(`${type}Time`);
    const stepsContainer = document.getElementById(`${type}Steps`);

    comparisonsElement.textContent = result.comparisons;
    timeElement.textContent = result.time + 'ms';

    if (result.found) {
        const product = result.product;
        resultContainer.innerHTML = `
            <div class="result-found">
                <div class="product-card">
                    <div class="product-icon">${product.icon}</div>
                    <div class="product-info">
                        <h4>${product.name}</h4>
                        <p>ID: ${product.id} | Category: ${product.category}</p>
                    </div>
                    <div class="product-price">$${product.price}</div>
                </div>
            </div>
        `;
    } else {
        resultContainer.innerHTML = `
            <div class="result-not-found">
                <p>Product not found in inventory</p>
            </div>
        `;
    }

    // Display steps
    if (result.steps && result.steps.length > 0) {
        stepsContainer.innerHTML = result.steps.map(step => `
            <div class="step-item ${step.type}">
                ${step.message}
            </div>
        `).join('');
    }
}

// Display comparison chart
function displayComparison(binaryResult, linearResult) {
    const container = document.getElementById('comparisonChart');
    
    const maxComparisons = Math.max(binaryResult.comparisons, linearResult.comparisons);
    const binaryHeight = (binaryResult.comparisons / maxComparisons) * 180;
    const linearHeight = (linearResult.comparisons / maxComparisons) * 180;

    container.innerHTML = `
        <h3 class="chart-title">Comparisons Comparison</h3>
        <div class="chart-bars">
            <div class="chart-bar">
                <div class="bar" style="height: ${binaryHeight}px;">
                    <span class="bar-value">${binaryResult.comparisons}</span>
                </div>
                <div class="bar-label">Binary Search<br>${binaryResult.time}ms</div>
            </div>
            <div class="chart-bar">
                <div class="bar linear" style="height: ${linearHeight}px;">
                    <span class="bar-value">${linearResult.comparisons}</span>
                </div>
                <div class="bar-label">Linear Search<br>${linearResult.time}ms</div>
            </div>
        </div>
        <p style="text-align: center; margin-top: 1rem; color: var(--text-secondary);">
            Binary search was <strong style="color: var(--primary-color);">${(linearResult.comparisons / binaryResult.comparisons).toFixed(1)}x</strong> more efficient!
        </p>
    `;
}

// Update inventory display
function updateInventoryDisplay() {
    document.getElementById('totalProducts').textContent = inventory.length;
    document.getElementById('sortedStatus').textContent = '✓ Yes';

    const container = document.getElementById('inventoryPreview');
    
    if (inventory.length === 0) {
        container.innerHTML = '<p class="placeholder-text">Generate inventory to see products</p>';
        return;
    }

    // Show first 20 products
    const preview = inventory.slice(0, 20);
    container.innerHTML = `
        <div class="inventory-grid">
            ${preview.map(product => `
                <div class="inventory-item" id="item-${product.id}">
                    <div class="item-id">${product.icon} ID: ${product.id}</div>
                    <div class="item-name">${product.name}</div>
                    <div class="item-price">$${product.price}</div>
                </div>
            `).join('')}
        </div>
        ${inventory.length > 20 ? `<p style="text-align: center; margin-top: 1rem; color: var(--text-secondary);">...and ${inventory.length - 20} more products</p>` : ''}
    `;
}

// Clear inventory
function clearInventory() {
    inventory = [];
    updateInventoryDisplay();
    document.getElementById('binaryResult').innerHTML = '<p class="placeholder-text">Run binary search to see results</p>';
    document.getElementById('linearResult').innerHTML = '<p class="placeholder-text">Run linear search to see results</p>';
    document.getElementById('binarySteps').innerHTML = '';
    document.getElementById('linearSteps').innerHTML = '';
    document.getElementById('comparisonChart').innerHTML = '';
    document.getElementById('binaryComparisons').textContent = '-';
    document.getElementById('binaryTime').textContent = '-';
    document.getElementById('linearComparisons').textContent = '-';
    document.getElementById('linearTime').textContent = '-';
}

// Allow search with Enter key
document.getElementById('searchQuery').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchBoth();
    }
});

// Initialize with sample data
generateInventory(100);
