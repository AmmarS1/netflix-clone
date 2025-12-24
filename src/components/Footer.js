// File: src/components/Footer.jsx
import React from 'react';
import '../index.css';


export default function Footer(){
return (
<footer className="footer">
<div style={{maxWidth:900,margin:'0 auto'}}>
<p style={{fontWeight:700}}>Questions? Call 1-800-000-0000</p>
<div className="links">
<a href="https://help.netflix.com/en/node/412">FAQ</a>
<a href="https://help.netflix.com/en">Help Centre</a>
<a href="https://help.netflix.com/legal/termsofuse">Terms of Use</a>
<a href="https://help.netflix.com/legal/privacy">Privacy</a>
<a href="https://ir.netflix.net/ir-overview/profile/default.aspx">Investor Relations</a>
<a href="https://help.netflix.com/en/node/134094">Corporate Information</a>
<a href="https://help.netflix.com/en/contactus">Contact Us</a>
<a href="https://fast.com/">Speed Test</a>
</div>
<div style={{marginTop:20}}>
<label style={{display:'block',marginBottom:8,color:'var(--muted)'}}>Select Language</label>
<select aria-label="Language selector">
<option>English</option>
<option>Español</option>
<option>اردو</option>
</select>
</div>
</div>
</footer>
);
}