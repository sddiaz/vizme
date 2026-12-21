# Vizme

An interactive field guide to algorithms and data structures.

**Live:** [viz-me.netlify.app](https://viz-me.netlify.app/)

Each lesson starts with a real problem and lets you solve it hands-on: open face-down cards to binary search, plan courses with a topological sort, or drive your own traveling salesperson route. It then explains why the method works, what it costs, and when to use it, with interview code in Python, C++, and TypeScript, plus LeetCode practice.

20 lessons cover sorting, searching, graphs, stacks, tries, hash tables, heaps, shortest paths, union-find, dynamic programming, backtracking, greedy, intervals, bit manipulation, and more.

## Run locally

Requires Node.js 22+.

```bash
cd vizme
npm install
npm start        # http://localhost:3000
```

```bash
npm test         # unit and route tests
npm run build    # production build in dist/
```

Built with React and Vite. Deployed on Netlify (see `netlify.toml`).
