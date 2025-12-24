// File: src/components/Header.jsx
import React, { useEffect, useState } from 'react';
import '../index.css';


export default function Header(){
const [scrolled, setScrolled] = useState(false);
useEffect(()=>{
function onScroll(){ setScrolled(window.scrollY > 60); }
window.addEventListener('scroll', onScroll);
return ()=> window.removeEventListener('scroll', onScroll);
},[]);


return (
<header className={`header ${scrolled ? 'scrolled' : ''}`}>
<div className="logo">NETFLIX</div>
<nav className="nav">
<a href="#">Home</a>
<a href="#">TV Shows</a>
<a href="#">Movies</a>
<a href="#">My List</a>
<button className="signin">Sign In</button>
</nav>
</header>
);
}