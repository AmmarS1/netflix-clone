// File: src/components/FAQSection.jsx
import React, { useState } from 'react';
import '../index.css';


function FAQItem({ qna }){
const [open, setOpen] = useState(false);
return (
<div className="faq-item" onClick={()=>setOpen(s=>!s)} role="button" aria-expanded={open} tabIndex={0} onKeyDown={(e)=>{ if(e.key==='Enter' || e.key===' ') setOpen(s=>!s) }}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<div style={{fontWeight:700}}>{qna.q}</div>
<div>{open ? '−' : '+'}</div>
</div>
{open && <div className="faq-answer">{qna.a}</div>}
</div>
);
}


export default function FAQSection({ data=[] }){
return (
<section className="faq" aria-labelledby="faq-heading">
<h2 id="faq-heading">Frequently Asked Questions</h2>
<div className="faq-list">
{data.map(q => <FAQItem key={q.id} qna={q} />)}
</div>
</section>
);
}