// File: src/components/Hero.jsx
import React, { useState } from 'react';
import '../index.css';


export default function Hero({ onGetStarted }){
const [email, setEmail] = useState('');
function handleClick(){
if(onGetStarted) return onGetStarted(email);
if(!email.trim()) return alert('Enter an email');
alert(`Thanks! We'll send details to ${email}`);
}
return (
<section className="hero" aria-label="Main promotional area">
<div className="hero-inner">
<h1>Unlimited movies, TV shows, and more.</h1>
<p>Watch anywhere. Cancel anytime.</p>
<div className="email-row">
<input className="email" placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)} />
<button className="cta" onClick={handleClick}>Get Started</button>
</div>
</div>
</section>
);
}