// File: src/data/rows.js
// Small module that exports sample row data (array-driven). You can replace titles with real poster URLs later.
export const ROWS = [
{ id: 'r1', title: 'Popular on Netflix', items: new Array(10).fill(0).map((_,i)=>({id:`p${i}`,title:`Popular ${i+1}`})) },
{ id: 'r2', title: 'Trending Now', items: new Array(10).fill(0).map((_,i)=>({id:`t${i}`,title:`Trending ${i+1}`})) },
{ id: 'r3', title: 'Top 10 in your country', items: new Array(10).fill(0).map((_,i)=>({id:`t10${i}`,title:`Top ${i+1}`})) },
];