import { useEffect, useRef, useState } from 'react';
import qrImg from '../assets/TSlogo-orange.png';
import '../styles/floating-nav.css';

export default function FloatingNav(){
  // The three quick-nav buttons were removed per request; only the contact group remains.

   const [contactOpen, setContactOpen] = useState(false);
   const popRef = useRef(null);

   useEffect(()=>{
     function onDoc(e){
       if (!contactOpen) return;
       if (popRef.current && !popRef.current.contains(e.target)) setContactOpen(false);
     }
     document.addEventListener('mousedown', onDoc);
     return ()=> document.removeEventListener('mousedown', onDoc);
   }, [contactOpen]);

   return (
     <div className="floating-nav">
       <div className="contact-group" ref={popRef}>
         <button className="floating-btn contact-toggle" onClick={()=>setContactOpen(o=>!o)}>聯絡</button>
         {contactOpen && (
           <div className="contact-popover" role="dialog" aria-label="聯絡方式">
             <a className="contact-item" href="tel:+85212345678">📞 +852 1234 5678</a>
             <div className="contact-item qr">
               <img src={qrImg} alt="WeChat QR" />
               <div className="qr-label">掃碼加微信</div>
             </div>
           </div>
         )}
       </div>
     </div>
   );
 }
