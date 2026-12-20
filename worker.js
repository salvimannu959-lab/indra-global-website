
const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Indra Global - Indian furniture, handicrafts and decor sourcing for international buyers.">
<meta name="theme-color" content="#17231e">
<title>Indra Global | Indian Craftsmanship, Global Connections</title>
<style>
:root{--ink:#17231e;--muted:#68736b;--cream:#f5f2eb;--paper:#fffefa;--gold:#b78b55;--line:#e5e1d8;--serif:Georgia,serif;--sans:Arial,sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);line-height:1.6}
a{color:inherit;text-decoration:none}
.container{width:min(1160px,calc(100% - 44px));margin:auto}
.eyebrow{text-transform:uppercase;letter-spacing:.19em;font-size:11px;font-weight:bold;color:var(--gold)}
h1,h2,h3,p{margin-top:0}
h1,h2{font-family:var(--serif);font-weight:400;letter-spacing:-.035em}
h1{font-size:clamp(48px,7vw,88px);line-height:.99;margin:20px 0 24px}
h2{font-size:clamp(36px,4.5vw,56px);line-height:1.08;margin:12px 0 18px}
h3{font-size:20px}
.lead{font-size:18px;color:#d9ded7;max-width:550px}
.muted{color:var(--muted)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 21px;border:1px solid var(--ink);background:var(--ink);color:white;text-transform:uppercase;letter-spacing:.12em;font-size:10px;font-weight:bold;cursor:pointer}
.btn.light{background:var(--cream);border-color:var(--cream);color:var(--ink)}
.btn.outline{background:transparent;color:var(--ink)}
.topbar{background:var(--ink);color:#e8e8df;text-align:center;padding:8px 12px;font-size:10px;letter-spacing:.15em;text-transform:uppercase}
.header{position:sticky;top:0;z-index:20;background:rgba(255,254,250,.96);border-bottom:1px solid var(--line)}
.nav{height:78px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:12px}
.brand-mark{width:37px;height:37px;border:1px solid var(--gold);display:grid;place-items:center;font-family:var(--serif);font-size:22px;color:var(--gold)}
.brand-name{font-family:var(--serif);font-size:21px;letter-spacing:.12em}
.brand-sub{display:block;font-size:8px;letter-spacing:.2em;color:var(--muted)}
.navlinks{display:flex;align-items:center;gap:27px;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.menu{display:none;border:0;background:none;font-size:25px}
.hero{background:var(--ink);color:white}
.hero-grid{display:grid;grid-template-columns:1.03fr .97fr;min-height:650px;align-items:center}
.hero-copy{padding:90px 0}
.hero-copy .eyebrow{color:#d2ad7d}
.hero-image{height:560px;margin:44px 0 44px 35px;overflow:hidden}
.hero-image img{width:100%;height:100%;object-fit:cover}
.hero-note{font-family:var(--serif);font-size:23px;margin-top:-65px;position:relative;padding:20px;color:white}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}
.hero-meta{display:flex;gap:28px;margin-top:48px;color:#c1c9c0;font-size:10px;letter-spacing:.12em;text-transform:uppercase}
.section{padding:105px 0}
.intro{display:grid;grid-template-columns:.8fr 1.2fr;gap:90px}
.intro-copy{font-family:var(--serif);font-size:26px;line-height:1.35}
.intro-copy em{color:#9a7951}
.intro-small{max-width:380px;color:var(--muted);font-size:14px}
.categories,.custom,.contact{background:var(--cream)}
.section-head{display:flex;justify-content:space-between;gap:30px;align-items:end;margin-bottom:42px}
.section-head p{max-width:390px;color:var(--muted);font-size:14px}
.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:17px}
.product-card{background:var(--paper)}
.product-photo{height:300px;overflow:hidden;background:#ddd}
.product-photo img{width:100%;height:100%;object-fit:cover}
.product-info{padding:19px 18px 22px}
.product-info h3{font-family:var(--serif);font-size:23px;font-weight:400;margin-bottom:7px}
.product-info p{font-size:12px;color:var(--muted)}
.text-link{font-size:10px;text-transform:uppercase;letter-spacing:.14em;font-weight:bold;border-bottom:1px solid var(--gold);padding-bottom:4px}
.split,.custom-grid{display:grid;grid-template-columns:1fr 1fr;gap:65px;align-items:center}
.split-photo,.custom-image{height:430px;overflow:hidden;background:#ddd}
.split-photo img,.custom-image img{width:100%;height:100%;object-fit:cover}
.split-content p,.custom-copy p{color:var(--muted);font-size:14px}
.checklist{list-style:none;padding:0;margin:26px 0}
.checklist li{padding:12px 0;border-bottom:1px solid var(--line);font-size:13px}
.checklist li:before{content:"✳";color:var(--gold);margin-right:12px}
.dark-band{background:#202e27;color:white;padding:82px 0}
.band-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:60px;align-items:center}
.dark-band p{color:#c5cec5;max-width:520px;font-size:14px}
.stats{display:grid;grid-template-columns:repeat(2,1fr);gap:25px}
.stat{border-top:1px solid #68756b;padding-top:14px}
.stat strong{display:block;font-family:var(--serif);font-size:31px;color:#d5b58a}
.stat span{font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#c5cec5}
.process{display:grid;grid-template-columns:repeat(4,1fr);gap:20px;margin-top:45px}
.step{border-top:1px solid var(--gold);padding-top:18px}
.step-num{font-family:var(--serif);font-size:30px;color:var(--gold)}
.step h3{font-family:var(--serif);font-size:22px;font-weight:400;margin:12px 0 8px}
.step p{font-size:12px;color:var(--muted)}
.quote{font-family:var(--serif);font-size:clamp(28px,4vw,43px);line-height:1.22;text-align:center;max-width:850px;margin:auto}
.quote small{display:block;font:10px var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-top:25px}
.contact-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:75px}
.contact-copy p{color:var(--muted);font-size:14px}
.contact-detail{margin-top:35px;padding-top:18px;border-top:1px solid var(--line);font-size:12px;color:var(--muted)}
.form{background:var(--paper);padding:35px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.field{margin-bottom:17px}
.field label{display:block;font-size:10px;text-transform:uppercase;letter-spacing:.12em;font-weight:bold;margin-bottom:8px}
.field input,.field select,.field textarea{width:100%;border:1px solid var(--line);background:white;padding:13px;color:var(--ink)}
.field textarea{min-height:120px}
.form-note{font-size:11px;color:var(--muted)}
.footer{background:var(--ink);color:#e8e8df;padding:58px 0 22px}
.footer-grid{display:grid;grid-template-columns:1.3fr .7fr .7fr;gap:60px;padding-bottom:45px}
.footer p{font-size:12px;color:#b9c2b9}
.footer h4{font-size:10px;text-transform:uppercase;letter-spacing:.15em;color:#d5b58a}
.footer-links{display:grid;gap:10px;font-size:12px;color:#c5cec5}
.copyright{border-top:1px solid #435047;padding-top:18px;display:flex;justify-content:space-between;color:#aab4aa;font-size:10px}
.whatsapp-float{position:fixed;right:22px;bottom:24px;z-index:30;display:flex;align-items:center;justify-content:center;gap:11px;padding:15px 23px;border-radius:50px;background:#25D366;color:white;box-shadow:0 5px 20px rgba(0,0,0,.25);font-size:14px;font-weight:bold;transition:.2s}
.whatsapp-float:hover{background:#1da851;transform:translateY(-3px)}
.whatsapp-float svg{width:25px;height:25px;fill:currentColor;flex-shrink:0}
.mobile-cta{display:none}
</style>
</head>
<body>
<div class="topbar">India-based sourcing & export trading · Worldwide enquiries welcome</div>
<header class="header">
<div class="container nav">
<a class="brand" href="#home"><span class="brand-mark">I</span><span><span class="brand-name">INDRA GLOBAL</span><span class="brand-sub">CRAFTED IN INDIA · CONNECTED GLOBALLY</span></span></a>
<button class="menu" id="menuBtn">☰</button>
<nav class="navlinks" id="navLinks">
<a href="#about">About</a><a href="#collections">Collections</a><a href="#sourcing">Sourcing</a><a href="#custom">Customisation</a><a href="#contact" class="btn">Enquire now</a>
</nav>
</div>
</header>
<main>
<section class="hero" id="home">
<div class="container hero-grid">
<div class="hero-copy">
<div class="eyebrow">Indian craftsmanship · Global opportunity</div>
<h1>Made in India.<br><em style="color:#d5b58a">Chosen</em> for the world.</h1>
<p class="lead">Thoughtfully sourced furniture and handcrafted decor, connecting international buyers with India's makers.</p>
<div class="hero-actions"><a class="btn light" href="#collections">Explore collections ↗</a><a class="btn outline" style="border-color:#aab4aa;color:white" href="#contact">Discuss your requirement</a></div>
<div class="hero-meta"><span>Furniture</span><span>Handicrafts</span><span>Custom sourcing</span></div>
</div>
<div class="hero-image"><img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85" alt="Contemporary interior"><div class="hero-note">A considered approach to Indian design.</div></div>
</div>
</section>
<section class="section" id="about">
<div class="container intro">
<div><div class="eyebrow">Who we are</div><h2>Rooted in craft.<br>Built for connection.</h2><p class="intro-small">Indra Global is an India-based export trading and product sourcing company focused on bringing distinctive Indian furniture and decor to buyers around the world.</p></div>
<div class="intro-copy">We bring buyers closer to the people and processes behind the product — from <em>wooden furniture</em> and artisanal objects to metalwork and natural stone decor.</div>
</div>
</section>
<section class="section categories" id="collections">
<div class="container">
<div class="section-head"><div><div class="eyebrow">Our collections</div><h2>Made to make a space.</h2></div><p>Explore our core product categories. Share your design, dimensions or reference images to discuss a sourcing requirement.</p></div>
<div class="product-grid">
<article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=900&q=80" alt="Wooden furniture"></div><div class="product-info"><h3>Wooden Furniture</h3><p>Tables, seating, cabinets, beds and selected furniture pieces.</p><a class="text-link" href="#contact" data-category="Wooden furniture">Enquire about this range ↗</a></div></article>
<article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80" alt="Wooden handicrafts"></div><div class="product-info"><h3>Wooden Handicrafts</h3><p>Decorative objects and handcrafted accents with natural character.</p><a class="text-link" href="#contact" data-category="Wooden handicrafts">Enquire about this range ↗</a></div></article>
<article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80" alt="Metal handicrafts"></div><div class="product-info"><h3>Metal Handicrafts</h3><p>Decorative accents and crafted metal pieces for interiors.</p><a class="text-link" href="#contact" data-category="Metal handicrafts">Enquire about this range ↗</a></div></article>
<article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80" alt="Stone decor"></div><div class="product-info"><h3>Marble & Stone Decor</h3><p>Natural stone accents and decor with timeless material appeal.</p><a class="text-link" href="#contact" data-category="Marble and stone decor">Enquire about this range ↗</a></div></article>
</div>
</div>
</section>
</main>
`;

<section class="section" id="sourcing">
<div class="container split">
<div class="split-photo"><img src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1100&q=85" alt="Craft workspace"></div>
<div class="split-content">
<div class="eyebrow">Sourcing with intent</div>
<h2>From the right maker to the right buyer.</h2>
<p>We aim to make cross-border sourcing straightforward by understanding your brief, identifying suitable manufacturing partners and coordinating the details needed to move your enquiry forward.</p>
<ul class="checklist">
<li>Requirement-led product and supplier sourcing</li>
<li>Specifications, materials and finishes</li>
<li>Sample and production coordination</li>
<li>Quality-check planning</li>
<li>Packaging and logistics coordination</li>
</ul>
<a class="btn" href="#contact">Share your sourcing brief ↗</a>
</div>
</div>
</section>

<section class="dark-band">
<div class="container band-grid">
<div>
<div class="eyebrow">Our approach</div>
<h2>Good sourcing begins with the details.</h2>
<p>Every project starts with understanding the buyer's needs: product purpose, target market, design direction, specifications, quantity and delivery expectations.</p>
<a href="#contact" class="btn light">Start a conversation ↗</a>
</div>
<div class="stats">
<div class="stat"><strong>01</strong><span>Understand the brief</span></div>
<div class="stat"><strong>02</strong><span>Identify suitable makers</span></div>
<div class="stat"><strong>03</strong><span>Align product details</span></div>
<div class="stat"><strong>04</strong><span>Coordinate next steps</span></div>
</div>
</div>
</section>

<section class="section">
<div class="container">
<div class="eyebrow">How we work</div>
<h2>A clear path from enquiry to execution.</h2>
<p class="muted">A practical process designed around your product, quantity, specifications and timeline.</p>
<div class="process">
<div class="step"><div class="step-num">01</div><h3>Tell us what you need</h3><p>Send product references, dimensions, materials and destination market.</p></div>
<div class="step"><div class="step-num">02</div><h3>Source & assess</h3><p>We explore suitable sourcing options and clarify feasibility and pricing.</p></div>
<div class="step"><div class="step-num">03</div><h3>Confirm the details</h3><p>Discuss samples, finish, quality expectations and commercial terms.</p></div>
<div class="step"><div class="step-num">04</div><h3>Coordinate delivery</h3><p>Align production and dispatch planning with suppliers and logistics partners.</p></div>
</div>
</div>
</section>

<section class="section custom" id="custom">
<div class="container custom-grid">
<div class="custom-copy">
<div class="eyebrow">Made around your brief</div>
<h2>Custom manufacturing & private label.</h2>
<p>Looking for a particular size, material, finish or design direction? Tell us what you have in mind. We can discuss custom product development and private-label possibilities with suitable manufacturing partners.</p>
<ul class="checklist">
<li>Custom dimensions and design references</li>
<li>Material, colour and finish discussions</li>
<li>Private-label and branding enquiries</li>
<li>Hospitality sourcing enquiries</li>
</ul>
<a class="btn" href="#contact">Discuss a custom project ↗</a>
</div>
<div class="custom-image"><img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1100&q=85" alt="Furniture and decor"></div>
</div>
</section>

<section class="section">
<div class="container">
<p class="quote">“The best spaces tell a story through the materials, details and makers behind every piece.”<small>Indra Global · Our point of view</small></p>
</div>
</section>

<section class="section contact" id="contact">
<div class="container contact-grid">
<div class="contact-copy">
<div class="eyebrow">Let's work together</div>
<h2>Have a product in mind?</h2>
<p>Tell us about your sourcing or export requirement. Share the product category, quantity, specifications and destination country.</p>
<div class="contact-detail">
<strong>INDRA GLOBAL</strong><br>
India · Serving international buyer enquiries<br><br>
<span class="muted">
<a href="mailto:salvimannu959@gmail.com">salvimannu959@gmail.com</a><br>
<a href="https://wa.me/919929973658" target="_blank" rel="noopener">WhatsApp: +91 99299 73658</a>
</span>
</div>
</div>

<form class="form" action="https://formsubmit.co/salvimannu959@gmail.com" method="POST">
<input type="hidden" name="_subject" value="New buyer enquiry — Indra Global">
<input type="hidden" name="_template" value="table">
<div class="form-row">
<div class="field"><label>Your name *</label><input name="name" required placeholder="Full name"></div>
<div class="field"><label>Company</label><input name="company" placeholder="Company name"></div>
</div>
<div class="form-row">
<div class="field"><label>Email address *</label><input name="email" type="email" required placeholder="you@company.com"></div>
<div class="field"><label>Country *</label><input name="country" required placeholder="Your country"></div>
</div>
<div class="form-row">
<div class="field">
<label>Product category</label>
<select id="category" name="category">
<option value="">Select a category</option>
<option>Wooden furniture</option>
<option>Wooden handicrafts</option>
<option>Metal handicrafts</option>
<option>Marble and stone decor</option>
<option>Multiple categories</option>
<option>Other / custom project</option>
</select>
</div>
<div class="field"><label>Estimated quantity</label><input name="quantity" placeholder="e.g. 50 pieces"></div>
</div>
<div class="field"><label>Tell us about your requirement *</label><textarea name="message" required placeholder="Product details, specifications, quantity and destination country..."></textarea></div>
<button class="btn" type="submit">Send enquiry ↗</button>
<p class="form-note">Your enquiry will be sent to the Indra Global inbox through our form provider.</p>
</form>
</div>
</section>
</main>

<footer class="footer">
<div class="container">
<div class="footer-grid">
<div>
<a class="brand" href="#home">
<span class="brand-mark">I</span>
<span><span class="brand-name" style="color:white">INDRA GLOBAL</span><span class="brand-sub" style="color:#b9c2b9">CRAFTED IN INDIA · CONNECTED GLOBALLY</span></span>
</a>
<p style="margin-top:20px">Furniture and handicrafts sourcing from India for buyers around the world.</p>
</div>
<div><h4>Explore</h4><div class="footer-links"><a href="#about">About us</a><a href="#collections">Collections</a><a href="#sourcing">Our process</a><a href="#custom">Custom manufacturing</a></div></div>
<div><h4>Get in touch</h4><div class="footer-links"><a href="#contact">Buyer enquiries</a><a href="#contact">Supplier enquiries</a><a href="#contact">Custom projects</a></div></div>
</div>
<div class="copyright">
<span>© <span id="year"></span> Indra Global. All rights reserved.</span>
<span>India · Global sourcing & export enquiries</span>
</div>
</div>
</footer>

<div class="mobile-cta">
<a class="btn" href="#collections">View products</a>
<a class="btn outline" href="#contact">Enquire</a>
</div>

<a class="whatsapp-float"
href="https://wa.me/919929973658?text=Hello%20Indra%20Global%2C%20I%20am%20interested%20in%20your%20products."
target="_blank" rel="noopener"
aria-label="Chat with Indra Global on WhatsApp">
<svg viewBox="0 0 24 24" aria-hidden="true">
<path d="M20.52 3.48A11.8 11.8 0 0 0 12.1 0C5.55 0 .22 5.33.22 11.9c0 2.1.55 4.16 1.6 5.97L.12 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.56 0 11.9-5.34 11.9-11.9a11.8 11.8 0 0 0-3.49-8.42ZM12.1 21.8a9.9 9.9 0 0 1-5.05-1.39l-.36-.21-3.74.98 1-3.65-.23-.37a9.88 9.88 0 1 1 8.38 4.64Zm5.42-7.4c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.18.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.77-1.64-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.68-1.63-.93-2.23-.25-.59-.5-.51-.68-.52h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.02-1.05 2.48 0 1.46 1.08 2.87 1.23 3.07.15.2 2.13 3.25 5.15 4.56.72.31 1.28.5 1.72.64.72.23 1.37.2 1.88.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/>
</svg>
<span>Chat with us on WhatsApp</span>
</a>

<script>
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{
const open=navLinks.classList.toggle('open');
menuBtn.setAttribute('aria-expanded',String(open));
menuBtn.textContent=open?'×':'☰';
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
navLinks.classList.remove('open');
menuBtn.setAttribute('aria-expanded','false');
menuBtn.textContent='☰';
}));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-category]').forEach(link=>{
link.addEventListener('click',()=>{
document.getElementById('category').value=link.dataset.category;
});
});
</script>
</body>
</html>
`;

export default {
async fetch(request) {
const url = new URL(request.url);
if (request.method === "GET" || request.method === "HEAD") {
return new Response(request.method === "HEAD" ? null : HTML, {
headers: {
"content-type": "text/html; charset=utf-8",
"cache-control": "no-cache"
}
});
}
return new Response("Method not allowed", { status: 405 });
}
};
