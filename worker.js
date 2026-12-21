const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Indra Global connects Indian handicrafts, rural artisans and traditional craftsmanship with the world.">
<meta name="theme-color" content="#183D2C">
<title>Indra Global | Empowering Artisans, Connecting the World</title>
<style>
:root {
--green:#183D2C;
--deep:#10291F;
--cream:#F3EBDD;
--paper:#FFFCF5;
--gold:#C6A15B;
--muted:#77796D;
--line:#E4DDCE;
--serif:Georgia,'Times New Roman',serif;
--sans:Arial,Helvetica,sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:var(--paper);color:var(--green);font-family:var(--sans);line-height:1.7}
a{color:inherit;text-decoration:none}
button,input,select,textarea{font:inherit}
.container{width:min(1160px,calc(100% - 44px));margin:auto}
h1,h2,h3{font-family:var(--serif);font-weight:400;line-height:1.12}
h1{font-size:clamp(48px,7vw,82px);margin:20px 0}
h2{font-size:clamp(35px,4.5vw,55px);margin:12px 0 20px}
h3{font-size:24px}
p{margin-top:0}
.eyebrow{font-size:10px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold);font-weight:bold}
.muted{color:var(--muted)}
.btn{display:inline-flex;align-items:center;justify-content:center;padding:14px 23px;background:var(--green);color:white;border:1px solid var(--green);font-size:10px;font-weight:bold;letter-spacing:.14em;text-transform:uppercase;transition:.25s}
.btn:hover{background:transparent;color:var(--green)}
.btn.gold{background:var(--gold);border-color:var(--gold);color:var(--deep)}
.btn.gold:hover{background:transparent;color:var(--gold)}
.btn.light{background:var(--cream);border-color:var(--cream);color:var(--green)}
.btn.light:hover{background:transparent;color:white}
.topbar{background:var(--deep);color:var(--cream);text-align:center;padding:8px;font-size:10px;letter-spacing:.16em;text-transform:uppercase}
.header{position:sticky;top:0;z-index:20;background:rgba(255,252,245,.97);border-bottom:1px solid var(--line);backdrop-filter:blur(10px)}
.nav{height:80px;display:flex;align-items:center;justify-content:space-between}
.brand{display:flex;align-items:center;gap:12px}
.brand-mark{width:42px;height:42px;border:1px solid var(--gold);display:grid;place-items:center;font-family:var(--serif);font-size:25px;color:var(--gold)}
.brand-name{font-family:var(--serif);font-size:21px;letter-spacing:.12em}
.brand-sub{display:block;font-size:8px;letter-spacing:.18em;color:var(--muted)}
.navlinks{display:flex;align-items:center;gap:27px;font-size:10px;letter-spacing:.1em;text-transform:uppercase}
.navlinks a:hover{color:var(--gold)}
.menu{display:none;background:none;border:0;font-size:26px;color:var(--green)}
.hero{background:var(--green);color:white;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1fr 1fr;align-items:center;min-height:650px;gap:45px}
.hero-copy{padding:75px 0}
.hero h1{color:white}
.hero h1 em{color:var(--gold);font-style:normal}
.hero .eyebrow{color:#D8B978}
.lead{font-family:var(--serif);font-size:21px;line-height:1.55;color:#E4E8DF;max-width:520px}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}
.hero-meta{display:flex;gap:23px;flex-wrap:wrap;margin-top:40px;font-size:9px;letter-spacing:.15em;text-transform:uppercase;color:#D6DED5}
.hero-meta span:before{content:"";display:inline-block;width:18px;height:1px;background:var(--gold);vertical-align:middle;margin-right:8px}
.hero-image{height:530px;position:relative;margin:45px 0;overflow:hidden;border:5px solid rgba(198,161,91,.35)}
.hero-image img{width:100%;height:100%;object-fit:cover}
.hero-caption{position:absolute;bottom:0;left:0;right:0;padding:30px 20px 20px;background:linear-gradient(transparent,rgba(0,0,0,.75));color:white;font-family:var(--serif);font-size:23px}
.section{padding:100px 0}
.intro{display:grid;grid-template-columns:.8fr 1.2fr;gap:85px;align-items:start}
.intro-copy{font-family:var(--serif);font-size:27px;line-height:1.45}
.intro-copy em{color:#A47C42}
.intro-small{max-width:390px;color:var(--muted);font-size:14px}
.mission{background:var(--cream)}
.mission-grid{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}
.mission-image{height:480px;overflow:hidden}
.mission-image img{width:100%;height:100%;object-fit:cover}
.mission-copy p{font-size:14px;color:#696D61}
.mission-statement{font-family:var(--serif);font-size:25px;line-height:1.5;color:var(--green);border-left:2px solid var(--gold);padding-left:20px;margin:25px 0}
.categories{background:var(--paper)}
.section-head{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:40px}
.section-head p{max-width:390px;color:var(--muted);font-size:14px}
.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:17px}
.product-card{background:var(--cream)}
.product-photo{height:290px;overflow:hidden}
.product-photo img{width:100%;height:100%;object-fit:cover;transition:.5s}
.product-card:hover img{transform:scale(1.05)}
.product-info{padding:20px}
.product-info h3{margin:0 0 8px;font-size:22px}
.product-info p{font-size:12px;color:var(--muted);min-height:55px}
.text-link{font-size:10px;letter-spacing:.12em;text-transform:uppercase;border-bottom:1px solid var(--gold);padding-bottom:4px;font-weight:bold}
.community{background:var(--green);color:white}
.community-grid{display:grid;grid-template-columns:1fr 1fr;gap:75px;align-items:center}
.community-image{height:510px;overflow:hidden}
.community-image img{width:100%;height:100%;object-fit:cover}
.community p{color:#D7DFD5;font-size:14px}
.community h2{color:white}
.community .eyebrow{color:var(--gold)}
.community-list{list-style:none;padding:0;margin:25px 0}
.community-list li{padding:12px 0;border-bottom:1px solid #506457;font-size:13px}
.community-list li:before{content:"✦";color:var(--gold);margin-right:12px}
.process{background:var(--cream)}
.process-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:25px;margin-top:45px}
.step{border-top:1px solid var(--gold);padding-top:18px}
.step-number{font-family:var(--serif);font-size:32px;color:var(--gold)}
.step h3{font-size:22px;margin:12px 0}
.step p{font-size:12px;color:var(--muted)}
.quote{text-align:center;max-width:850px;margin:auto;font-family:var(--serif);font-size:clamp(27px,4vw,42px);line-height:1.35}
.quote small{display:block;font:10px var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--gold);margin-top:25px}
.contact{background:var(--cream)}
.contact-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:70px}
.contact-copy p{font-size:14px;color:var(--muted)}
.contact-detail{border-top:1px solid var(--line);padding-top:20px;margin-top:30px;font-size:13px}
.form{background:var(--paper);padding:35px}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.field{margin-bottom:17px}
.field label{display:block;font-size:10px;letter-spacing:.12em;text-transform:uppercase;font-weight:bold;margin-bottom:7px}
.field input,.field select,.field textarea{width:100%;padding:13px;border:1px solid var(--line);background:white;color:var(--green);outline:none}
.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--gold)}
.field textarea{min-height:120px;resize:vertical}
.form-note{font-size:10px;color:var(--muted);margin-top:13px}
.footer{background:var(--deep);color:var(--cream);padding:60px 0 22px}
.footer-grid{display:grid;grid-template-columns:1.3fr .7fr .7fr;gap:50px;padding-bottom:40px}
.footer p{font-size:12px;color:#C2CBBF;max-width:320px}
.footer h4{font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:var(--gold)}
.footer-links{display:grid;gap:10px;font-size:12px;color:#D4DCD1}
.footer-links a:hover{color:var(--gold)}
.copyright{border-top:1px solid #45594A;padding-top:18px;display:flex;justify-content:space-between;font-size:10px;color:#B5C0B5}
.whatsapp-float{position:fixed;right:18px;bottom:22px;z-index:30;width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#25D366;color:white;box-shadow:0 4px 14px #0003}
.whatsapp-float svg{width:31px;height:31px;fill:currentColor}
.mobile-cta{display:none}
@media(max-width:900px){
.navlinks{gap:14px}.product-grid{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:700px){
.container{width:calc(100% - 34px)}
.nav{height:68px}.menu{display:block}
.navlinks{display:none;position:absolute;top:68px;left:0;right:0;background:var(--paper);padding:22px;flex-direction:column;align-items:flex-start;border-bottom:1px solid var(--line)}
.navlinks.open{display:flex}.navlinks .btn{width:100%}
.hero-grid{grid-template-columns:1fr;gap:0}
.hero-copy{padding:65px 0 30px}.hero-image{height:360px;margin:0 0 25px}
.section{padding:70px 0}
.intro,.mission-grid,.community-grid,.contact-grid{grid-template-columns:1fr;gap:30px}
.intro-copy{font-size:23px}
.section-head{display:block}.section-head p{margin-top:15px}
.product-grid{gap:12px}.product-photo{height:210px}
.product-info{padding:14px}.product-info h3{font-size:19px}
.product-info p{min-height:75px}
.mission-image,.community-image{height:330px}
.process-grid{grid-template-columns:1fr 1fr;gap:25px}
.form{padding:22px}.form-row{grid-template-columns:1fr;gap:0}
.footer-grid{grid-template-columns:1fr 1fr;gap:25px}
.footer-grid>div:first-child{grid-column:1/-1}
.copyright{flex-direction:column;gap:8px}
.mobile-cta{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:19;background:var(--paper);padding:9px 14px calc(9px + env(safe-area-inset-bottom));border-top:1px solid var(--line);gap:9px}
.mobile-cta .btn{flex:1;padding:13px 8px}
.footer{padding-bottom:90px}
}
@media(max-width:390px){h1{font-size:45px}.product-photo{height:175px}.process-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="topbar">Rooted in India · Inspired by craftsmanship · Connected to the world</div>
<header class="header">
<div class="container nav">
<a class="brand" href="#home">
<span class="brand-mark">I</span>
<span><span class="brand-name">INDRA GLOBAL</span><span class="brand-sub">INDIAN CRAFTSMANSHIP · GLOBAL CONNECTIONS</span></span>
</a>
<button class="menu" id="menuBtn" aria-label="Open navigation">☰</button>
<nav class="navlinks" id="navLinks">
<a href="#about">Our story</a>
<a href="#collections">Collections</a>
<a href="#community">Our mission</a>
<a href="#process">Our approach</a>
<a href="#contact" class="btn">Contact us</a>
</nav>
</div>
</header>
<main>
<section class="hero" id="home">
<div class="container hero-grid">
<div class="hero-copy">
<div class="eyebrow">The spirit of Indian craftsmanship</div>
<h1>From Indian hands.<br><em>To the world.</em></h1>
<p class="lead">Bringing the beauty of Indian handicrafts and traditional artistry to homes and spaces around the world.</p>
<div class="hero-actions">
<a class="btn gold" href="#collections">Explore our collections ↗</a>
<a class="btn light" href="#about">Discover our story</a>
</div>
<div class="hero-meta"><span>Indian heritage</span><span>Artisan communities</span><span>Global reach</span></div>
</div>
<div class="hero-image">
<img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1200&q=85" alt="Creative hands working on an artistic craft">
<div class="hero-caption">Every craft carries a story.</div>
</div>
</div>
</section>

<section class="section" id="about">
<div class="container intro">
<div>
<div class="eyebrow">Who we are</div>
<h2>Rooted in craft.<br>Connected to the world.</h2>
<p class="intro-small">Indra Global is an India-based handicrafts and artisanal goods sourcing company with a vision to bring India's rich craft heritage to the global marketplace.</p>
</div>
<div class="intro-copy">We believe that behind every handmade creation is a story, a skill and a tradition worth celebrating. Our purpose is to build meaningful connections between <em>Indian makers</em> and the world.</div>
</div>
</section>

<section class="section mission">
<div class="container mission-grid">
<div class="mission-image">
<img src="https://images.unsplash.com/photo-1590736969955-71cc94901144?auto=format&fit=crop&w=1100&q=85" alt="Traditional handmade craft and artisan work">
</div>
<div class="mission-copy">
<div class="eyebrow">Our vision & mission</div>
<h2>Keeping traditions alive. Creating opportunities for tomorrow.</h2>
<p>India's villages are home to generations of skilled makers whose knowledge and creativity are part of our cultural heritage.</p>
<p>At Indra Global, we aim to support local artisans and rural communities by connecting their craftsmanship with wider markets across the world.</p>
<div class="mission-statement">"Our mission is to celebrate Indian craft, strengthen artisan communities and share the beauty of handmade traditions with the world."</div>
</div>
</div>
</section>

<section class="section categories" id="collections">
<div class="container">
<div class="section-head">
<div><div class="eyebrow">Our collections</div><h2>A heritage shaped by hand.</h2></div>
<p>Discover our areas of focus, from natural materials to traditional and contemporary handcrafted creations.</p>
</div>
<div class="product-grid">
<article class="product-card">
<div class="product-photo"><img src="https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=900&q=85" alt="Wooden furniture"></div>
<div class="product-info"><h3>Wooden Furniture</h3><p>Furniture inspired by natural materials, thoughtful design and skilled workmanship.</p><a class="text-link" href="#contact" data-category="Wooden furniture">Enquire ↗</a></div>
</article>
<article class="product-card">
<div class="product-photo"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85" alt="Wooden handicrafts"></div>
<div class="product-info"><h3>Wooden Handicrafts</h3><p>Handcrafted decorative objects that bring warmth, character and tradition.</p><a class="text-link" href="#contact" data-category="Wooden handicrafts">Enquire ↗</a></div>
</article>
<article class="product-card">
<div class="product-photo"><img src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=900&q=85" alt="Handmade metal and artisan objects"></div>
<div class="product-info"><h3>Metal Handicrafts</h3><p>Decorative pieces celebrating the character of crafted metal and traditional artistry.</p><a class="text-link" href="#contact" data-category="Metal handicrafts">Enquire ↗</a></div>
</article>
<article class="product-card">
<div class="product-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="Marble and stone decor"></div>
<div class="product-info"><h3>Marble & Stone Decor</h3><p>Natural stone creations and timeless accents for thoughtful spaces.</p><a class="text-link" href="#contact" data-category="Marble and stone decor">Enquire ↗</a></div>
</article>
</div>
</div>
</section>

<section class="section community" id="community">
<div class="container community-grid">
<div class="community-image">
<img src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85" alt="Rural Indian landscape and village life">
</div>
<div>
<div class="eyebrow">People · Heritage · Community</div>
<h2>Behind every craft, there are people.</h2>
<p>Traditional craftsmanship is more than a product. It is knowledge passed between generations, creativity shaped by local culture and the hard work of people in communities across India.</p>
<p>We want to help these stories travel further by creating connections between rural makers, responsible sourcing and international buyers.</p>
<ul class="community-list">
<li>Supporting local artisans and rural communities</li>
<li>Celebrating India's traditional skills and handmade crafts</li>
<li>Creating wider market opportunities for Indian makers</li>
<li>Sharing authentic Indian craftsmanship with the world</li>
</ul>
<a class="btn gold" href="#contact">Connect with Indra Global ↗</a>
</div>
</div>
</section>

<section class="section process" id="process">
<div class="container">
<div class="eyebrow">Our approach</div>
<h2>Local craftsmanship.<br>Global possibilities.</h2>
<p class="muted" style="max-width:550px;font-size:14px">We bring together product understanding, sourcing relationships and export coordination to help international buyers discover Indian craftsmanship.</p>
<div class="process-grid">
<div class="step"><div class="step-number">01</div><h3>Understand</h3><p>We learn about your product requirements, design, materials and destination market.</p></div>
<div class="step"><div class="step-number">02</div><h3>Connect</h3><p>We explore suitable makers and sourcing opportunities for your requirements.</p></div>
<div class="step"><div class="step-number">03</div><h3>Coordinate</h3><p>We discuss specifications, samples, quality expectations and commercial details.</p></div>
<div class="step"><div class="step-number">04</div><h3>Reach the world</h3><p>We coordinate next steps towards packaging, dispatch and international delivery.</p></div>
</div>
</div>
</section>

<section class="section">
<div class="container">
<p class="quote">"When we celebrate handmade craft, we celebrate the people, culture and traditions behind it."<small>INDRA GLOBAL · OUR BELIEF</small></p>
</div>
</section>

<section class="section contact" id="contact">
<div class="container contact-grid">
<div class="contact-copy">
<div class="eyebrow">Let's connect</div>
<h2>Let's bring Indian craftsmanship to the world.</h2>
<p>Are you an international buyer, a business looking for Indian handicrafts, or a maker interested in connecting with us? We would love to hear from you.</p>
<div class="contact-detail">
<strong>INDRA GLOBAL</strong><br>
India · International sourcing & export enquiries<br><br>
<a href="mailto:salvimannu959@gmail.com">salvimannu959@gmail.com</a><br>
<a href="https://wa.me/919929973658" target="_blank" rel="noopener">WhatsApp: +91 99299 73658</a>
</div>
</div>

<form class="form" id="enquiryForm" action="https://formsubmit.co/salvimannu959@gmail.com" method="POST">
<input type="hidden" name="_subject" value="New enquiry — Indra Global">
<input type="hidden" name="_template" value="table">
<input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
<div class="form-row">
<div class="field"><label for="name">Your name *</label><input id="name" name="name" required placeholder="Full name"></div>
<div class="field"><label for="company">Company</label><input id="company" name="company" placeholder="Company name"></div>
</div>
<div class="form-row">
<div class="field"><label for="email">Email address *</label><input id="email" name="_replyto" type="email" required placeholder="you@company.com"></div>
<div class="field"><label for="country">Country *</label><input id="country" name="country" required placeholder="Your country"></div>
</div>
<div class="form-row">
<div class="field"><label for="category">Product category</label>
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
<div class="field"><label for="quantity">Estimated quantity</label><input id="quantity" name="quantity" placeholder="e.g. 50 pieces"></div>
</div>
<div class="field"><label for="message">Your message *</label><textarea id="message" name="message" required placeholder="Tell us about your product or sourcing requirement..."></textarea></div>
<button class="btn" type="submit">Send enquiry ↗</button>
<p class="form-note">Your enquiry will be sent to the Indra Global email address. Please retain the existing FormSubmit activation for this form.</p>
</form>
</div>
</section>
</main>

<footer class="footer">
<div class="container">
<div class="footer-grid">
<div>
<a class="brand" href="#home"><span class="brand-mark">I</span><span><span class="brand-name" style="color:white">INDRA GLOBAL</span><span class="brand-sub" style="color:#C2CBBF">INDIAN CRAFTSMANSHIP · GLOBAL CONNECTIONS</span></span></a>
<p style="margin-top:20px">Celebrating Indian craftsmanship, supporting artisan communities and connecting handmade traditions with the world.</p>
</div>
<div><h4>Explore</h4><div class="footer-links"><a href="#about">Our story</a><a href="#collections">Collections</a><a href="#community">Our mission</a><a href="#process">Our approach</a></div></div>
<div><h4>Connect</h4><div class="footer-links"><a href="#contact">Buyer enquiries</a><a href="#contact">Artisan enquiries</a><a href="mailto:salvimannu959@gmail.com">Email us</a><a href="https://wa.me/919929973658">WhatsApp</a></div></div>
</div>
<div class="copyright"><span>© <span id="year"></span> Indra Global. All rights reserved.</span><span>India · Connecting craftsmanship with the world</span></div>
</div>
</footer>

<div class="mobile-cta"><a class="btn" href="#collections">Collections</a><a class="btn gold" href="#contact">Enquire</a></div>
<a class="whatsapp-float" href="https://wa.me/919929973658?text=Hello%20Indra%20Global%2C%20I%20am%20interested%20in%20your%20products." target="_blank" rel="noopener" aria-label="Chat with Indra Global on WhatsApp">
<svg viewBox="0 0 32 32"><path d="M16 3.2A12.5 12.5 0 0 0 5.25 22.1L3.6 28.2l6.25-1.6A12.5 12.5 0 1 0 16 3.2Zm0 22.7a10.1 10.1 0 0 1-5.15-1.42l-.37-.22-3.72.96.99-3.62-.24-.38A10.15 10.15 0 1 1 16 25.9Zm5.57-7.6c-.3-.15-1.77-.87-2.05-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.49-.9-.8-1.5-1.78-1.68-2.08-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.13-.28-.2-.58-.35Z"/></svg>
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
</html>`;

export default {
  async fetch(request) {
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
