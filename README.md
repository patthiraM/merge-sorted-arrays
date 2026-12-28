# Merge Sorted Arrays (TypeScript)

A TypeScript implementation of `merge(collection_1, collection_2, collection_3)` that combines three sorted integer arrays into a single array sorted in ascending order **without using any built-in `sort()` function**.

## Problem Constraints
- `collection_1` and `collection_2` are already sorted from min (`0`) to max (ascending).
- `collection_3` is already sorted from max to min (`0`) (descending).
- No built-in sorting functions are allowed.

## Approach
The function uses a **three-pointer algorithm** in a single pass with **$O(n + m + k)$** time complexity:
- Pointer `i` traverses `collection_1` forward (`0 -> length - 1`).
- Pointer `j` traverses `collection_2` forward (`0 -> length - 1`).
- Pointer `k` traverses `collection_3` backward (`length - 1 -> 0`).

At each step, the smallest value among the three pointers is pushed into the result array.

## Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` (included with Node.js)

## Setup Dependencies
Clone the repository and install dependencies:

    git clone https://github.com/patthiraM/merge-sorted-arrays.git
    cd merge-sorted-arrays
    npm install

## How to Run the Code
Compile TypeScript and execute `src/index.ts`:

    npm start

## How to Run Unit Tests
Run the Jest test suite (`tests/merge.test.ts`):

    npm test

## Note
As a first-year student, this is my first time setting up a TypeScript project with Jest. Since I’m currently away from my laptop during the New Year holiday, I created this repository directly via GitHub on mobile without running the tests locally yet. I’m happy to verify, debug, or update anything if needed once I’m back at my computer.
