class SortVisualizer {
    constructor() {
        this.array = [];
        this.isSorting = false;
        this.isSorted = false;
        this.comparisons = 0;
        this.swaps = 0;
        this.speed = 50;
        this.arraySize = 30;
        this.animationDelay = 0;
        
        this.initializeElements();
        this.attachEventListeners();
        this.generateArray();
    }

    initializeElements() {
        this.arrayContainer = document.getElementById('arrayContainer');
        this.generateBtn = document.getElementById('generateBtn');
        this.sortBtn = document.getElementById('sortBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.speedSlider = document.getElementById('speedSlider');
        this.sizeSlider = document.getElementById('sizeSlider');
        this.speedValue = document.getElementById('speedValue');
        this.sizeValue = document.getElementById('sizeValue');
        this.statusText = document.getElementById('statusText');
        this.comparisonCount = document.getElementById('comparisonCount');
        this.swapCount = document.getElementById('swapCount');
    }

    attachEventListeners() {
        this.generateBtn.addEventListener('click', () => this.generateArray());
        this.sortBtn.addEventListener('click', () => this.startSorting());
        this.resetBtn.addEventListener('click', () => this.reset());
        
        this.speedSlider.addEventListener('input', (e) => {
            this.speed = parseInt(e.target.value);
            this.speedValue.textContent = this.speed;
            this.animationDelay = (101 - this.speed) * 10; // Invert: higher speed = lower delay
        });
        
        this.sizeSlider.addEventListener('input', (e) => {
            if (!this.isSorting) {
                this.arraySize = parseInt(e.target.value);
                this.sizeValue.textContent = this.arraySize;
                this.generateArray();
            }
        });
    }

    generateArray() {
        if (this.isSorting) return;
        
        this.array = [];
        this.comparisons = 0;
        this.swaps = 0;
        this.isSorted = false;
        
        // Generate random array with values between 10 and 500
        for (let i = 0; i < this.arraySize; i++) {
            this.array.push(Math.floor(Math.random() * 490) + 10);
        }
        
        this.renderArray();
        this.updateStatus('Array generated - Ready to sort');
        this.updateCounts();
    }

    renderArray() {
        this.arrayContainer.innerHTML = '';
        const maxValue = Math.max(...this.array);
        
        this.array.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'bar unsorted';
            bar.style.height = `${(value / maxValue) * 100}%`;
            bar.style.minHeight = '20px';
            
            const valueLabel = document.createElement('div');
            valueLabel.className = 'bar-value';
            valueLabel.textContent = value;
            bar.appendChild(valueLabel);
            
            this.arrayContainer.appendChild(bar);
        });
    }

    async startSorting() {
        if (this.isSorting || this.isSorted) return;
        
        this.isSorting = true;
        this.sortBtn.disabled = true;
        this.generateBtn.disabled = true;
        this.sizeSlider.disabled = true;
        
        await this.bubbleSort();
        
        this.isSorting = false;
        this.isSorted = true;
        this.sortBtn.disabled = false;
        this.generateBtn.disabled = false;
        this.sizeSlider.disabled = false;
        
        this.markAllAsSorted();
        this.updateStatus('Sorting complete!');
    }

    async bubbleSort() {
        const n = this.array.length;
        const bars = this.arrayContainer.children;
        
        for (let i = 0; i < n - 1; i++) {
            let swapped = false;
            
            for (let j = 0; j < n - i - 1; j++) {
                // Highlight bars being compared
                bars[j].classList.remove('unsorted', 'swapping');
                bars[j].classList.add('comparing');
                bars[j + 1].classList.remove('unsorted', 'swapping');
                bars[j + 1].classList.add('comparing');
                
                this.comparisons++;
                this.updateCounts();
                this.updateStatus(`Comparing elements at positions ${j} and ${j + 1}`);
                
                await this.sleep(this.animationDelay);
                
                if (this.array[j] > this.array[j + 1]) {
                    // Mark as swapping
                    bars[j].classList.remove('comparing');
                    bars[j].classList.add('swapping');
                    bars[j + 1].classList.remove('comparing');
                    bars[j + 1].classList.add('swapping');
                    
                    await this.sleep(this.animationDelay);
                    
                    // Swap values
                    [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
                    this.swaps++;
                    this.updateCounts();
                    this.updateStatus(`Swapping elements at positions ${j} and ${j + 1}`);
                    
                    // Update bar heights
                    const maxValue = Math.max(...this.array);
                    bars[j].style.height = `${(this.array[j] / maxValue) * 100}%`;
                    bars[j + 1].style.height = `${(this.array[j + 1] / maxValue) * 100}%`;
                    
                    // Update value labels
                    bars[j].querySelector('.bar-value').textContent = this.array[j];
                    bars[j + 1].querySelector('.bar-value').textContent = this.array[j + 1];
                    
                    await this.sleep(this.animationDelay);
                    
                    swapped = true;
                }
                
                // Reset colors (except for sorted portion)
                if (j < n - i - 2) {
                    bars[j].classList.remove('comparing', 'swapping');
                    bars[j].classList.add('unsorted');
                }
            }
            
            // Mark the last element as sorted
            bars[n - i - 1].classList.remove('comparing', 'swapping', 'unsorted');
            bars[n - i - 1].classList.add('sorted');
            
            if (!swapped) {
                // If no swaps occurred, mark all remaining as sorted
                for (let k = 0; k < n - i - 1; k++) {
                    bars[k].classList.remove('comparing', 'swapping', 'unsorted');
                    bars[k].classList.add('sorted');
                }
                break;
            }
        }
        
        // Ensure first element is marked as sorted
        if (bars[0] && !bars[0].classList.contains('sorted')) {
            bars[0].classList.remove('comparing', 'swapping', 'unsorted');
            bars[0].classList.add('sorted');
        }
    }

    markAllAsSorted() {
        const bars = this.arrayContainer.children;
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.remove('comparing', 'swapping', 'unsorted');
            bars[i].classList.add('sorted');
        }
        this.arrayContainer.classList.add('sorted-all');
    }

    reset() {
        if (this.isSorting) return;
        
        this.isSorted = false;
        this.comparisons = 0;
        this.swaps = 0;
        this.arrayContainer.classList.remove('sorted-all');
        
        // Reset all bars to unsorted state
        const bars = this.arrayContainer.children;
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.remove('comparing', 'swapping', 'sorted');
            bars[i].classList.add('unsorted');
        }
        
        this.updateStatus('Reset - Ready to sort');
        this.updateCounts();
    }

    updateStatus(message) {
        this.statusText.textContent = message;
    }

    updateCounts() {
        this.comparisonCount.textContent = `Comparisons: ${this.comparisons}`;
        this.swapCount.textContent = `Swaps: ${this.swaps}`;
    }

    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize the visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    const visualizer = new SortVisualizer();
});

