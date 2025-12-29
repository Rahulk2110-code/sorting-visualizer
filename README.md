# Sorting Algorithm Visualizer

A beautiful, interactive web-based visualization of the Bubble Sort algorithm with animated bar swaps.

## Features

✅ **Random Array Generation** - Generate arrays of customizable size with random values  
✅ **Swap Animations** - Smooth, color-coded animations showing comparisons and swaps  
✅ **Sorted State Indication** - Visual feedback when elements are sorted  
✅ **Speed Control** - Adjustable animation speed (1-100)  
✅ **Array Size Control** - Customize array size from 10 to 100 elements  
✅ **Statistics** - Real-time display of comparisons and swaps  

## How to Use

1. Open `index.html` in a web browser
2. Click **"Generate New Array"** to create a random array
3. Adjust the **Speed** slider to control animation speed
4. Adjust the **Array Size** slider to change the number of elements
5. Click **"Start Sorting"** to begin the bubble sort animation
6. Watch as bars are compared (yellow), swapped (red), and marked as sorted (green)
7. Use **"Reset"** to clear the sorted state without generating a new array

## Color Coding

- **Purple** - Unsorted elements
- **Yellow** - Elements being compared
- **Red** - Elements being swapped
- **Green** - Sorted elements

## Algorithm Details

This visualizer implements the **Bubble Sort** algorithm:
- Time Complexity: O(n²)
- Space Complexity: O(1)
- Stable: Yes

The algorithm repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order. The pass through the list is repeated until no swaps are needed.

## Files

- `index.html` - Main HTML structure
- `styles.css` - Styling and animations
- `sort-visualizer.js` - Sorting algorithm and visualization logic
- `README.md` - This file

## Browser Compatibility

Works best in modern browsers (Chrome, Firefox, Edge, Safari) that support:
- ES6+ JavaScript features
- CSS3 animations
- Flexbox layout

## Future Enhancements

Potential additions:
- Multiple sorting algorithms (Selection Sort, Insertion Sort, Quick Sort, etc.)
- Sound effects for swaps
- Step-by-step mode
- Algorithm comparison mode

