const HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Indra Global connects international buyers with Indian furniture, handicrafts and artisanal products through thoughtful sourcing and export coordination.">
<meta name="theme-color" content="#18352c">
<title>Indra Global | Indian Craftsmanship, Connected Globally</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600&display=swap" rel="stylesheet">
<style>
:root{--green:#18352c;--green2:#29483b;--cream:#f6f3eb;--paper:#fffefa;--gold:#bd9562;--ink:#202b25;--muted:#68736b;--line:#e7e2d8;--serif:'Playfair Display',Georgia,serif;--sans:'DM Sans',Arial,sans-serif}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--paper);color:var(--ink);font-family:var(--sans);line-height:1.65}a{color:inherit;text-decoration:none}img{display:block;width:100%;height:100%;object-fit:cover}button,input,select,textarea{font:inherit}.container{width:min(1180px,calc(100% - 48px));margin:auto}.eyebrow{font-size:10px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;color:var(--gold)}h1,h2,h3,p{margin-top:0}h1,h2,h3,.serif{font-family:var(--serif);font-weight:400}h1{font-size:clamp(48px,6.5vw,82px);line-height:1.04;letter-spacing:-.035em;margin:18px 0 22px}h2{font-size:clamp(36px,4.3vw,57px);line-height:1.12;letter-spacing:-.025em;margin:12px 0 20px}h3{font-size:23px;line-height:1.25}.muted{color:var(--muted)}.btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;padding:15px 22px;background:var(--green);border:1px solid var(--green);color:white;font-size:10px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;transition:.25s}.btn:hover{background:transparent;color:var(--green)}.btn.gold{background:var(--gold);border-color:var(--gold);color:#18271f}.btn.gold:hover{background:transparent;color:white;border-color:#e4d4bd}.btn.outline-light{background:transparent;border-color:rgba(255,255,255,.65);color:white}.btn.outline-light:hover{background:white;color:var(--green)}.topbar{background:var(--green);color:#e7e9df;padding:8px 15px;text-align:center;font-size:9px;letter-spacing:.16em;text-transform:uppercase}.header{position:sticky;top:0;z-index:30;background:rgba(255,254,250,.97);backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}.nav{height:82px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;align-items:center;gap:12px}.brand-mark{width:39px;height:39px;border:1px solid var(--gold);color:var(--gold);display:grid;place-items:center;font-family:var(--serif);font-size:24px}.brand-name{display:block;font-family:var(--serif);font-size:21px;letter-spacing:.13em;line-height:1.2}.brand-sub{display:block;color:var(--muted);font-size:8px;letter-spacing:.19em;margin-top:4px}.navlinks{display:flex;align-items:center;gap:27px;font-size:10px;text-transform:uppercase;letter-spacing:.12em}.navlinks>a:not(.btn):hover{color:var(--gold)}.menu{display:none;background:none;border:0;font-size:26px;color:var(--green)}.hero{background:var(--green);color:white;overflow:hidden}.hero-grid{display:grid;grid-template-columns:.94fr 1.06fr;min-height:650px;align-items:center}.hero-copy{padding:85px 0}.hero-copy .eyebrow{color:#d7b78e}.hero-copy h1 em{font-style:normal;color:#d9b88d}.hero-lead{font-size:16px;line-height:1.8;color:#d8dfd7;max-width:490px}.hero-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}.hero-meta{display:flex;gap:25px;flex-wrap:wrap;margin-top:46px;color:#c8d0c8;font-size:9px;letter-spacing:.15em;text-transform:uppercase}.hero-meta span:before{content:"";display:inline-block;width:19px;height:1px;background:var(--gold);vertical-align:middle;margin-right:9px}.hero-visual{height:540px;margin:50px 0 50px 35px;position:relative;overflow:hidden;background:#526457}.hero-visual:after{content:"";position:absolute;inset:0;background:linear-gradient(0deg,rgba(14,29,22,.48),transparent 55%),linear-gradient(90deg,rgba(24,53,44,.18),transparent)}.hero-visual img{opacity:.92}.hero-caption{position:absolute;z-index:1;bottom:25px;left:27px;font-family:var(--serif);font-size:22px;color:white}.intro{padding:100px 0}.intro-grid{display:grid;grid-template-columns:.85fr 1.15fr;gap:90px;align-items:center}.intro-side p{max-width:390px;color:var(--muted);font-size:14px}.intro-statement{font-family:var(--serif);font-size:clamp(25px,3vw,36px);line-height:1.45;color:#34453a}.intro-statement em{color:#a77e4d}.intro-note{font-size:12px;color:var(--muted);max-width:560px;margin-top:20px}.community{background:var(--cream);padding:95px 0}.community-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:75px;align-items:center}.community-photo{height:520px;position:relative}.community-photo:before{content:"";position:absolute;left:-14px;bottom:-14px;width:42%;height:42%;border-left:1px solid var(--gold);border-bottom:1px solid var(--gold);z-index:0}.community-photo img{position:relative;z-index:1}.community-copy p{font-size:14px;color:var(--muted);max-width:490px}.community-copy .small-note{font-family:var(--serif);font-size:21px;color:var(--green);line-height:1.5;margin:25px 0}.categories{padding:100px 0}.section-head{display:flex;justify-content:space-between;gap:35px;align-items:end;margin-bottom:42px}.section-head p{max-width:390px;color:var(--muted);font-size:13px;margin-bottom:5px}.product-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:17px}.product-card{background:var(--cream);min-width:0}.product-photo{height:285px;overflow:hidden;background:#ddd}.product-photo img{transition:transform .5s}.product-card:hover img{transform:scale(1.05)}.product-info{padding:19px 18px 22px}.product-info h3{margin:0 0 8px;font-size:21px}.product-info p{font-size:11px;line-height:1.65;color:var(--muted);min-height:38px}.text-link{display:inline-block;font-size:9px;text-transform:uppercase;letter-spacing:.13em;font-weight:700;border-bottom:1px solid var(--gold);padding-bottom:4px}.approach{background:var(--green);color:white;padding:85px 0}.approach-grid{display:grid;grid-template-columns:1fr 1fr;gap:75px;align-items:center}.approach p{color:#cbd4cb;font-size:14px;max-width:500px}.approach .eyebrow{color:#d7b78e}.approach-steps{display:grid;grid-template-columns:1fr 1fr;gap:25px}.approach-step{border-top:1px solid #65776b;padding-top:15px}.approach-step strong{display:block;font-family:var(--serif);font-size:31px;color:#d7b78e;font-weight:400}.approach-step span{font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:#d2d9d1}.process{padding:95px 0}.process-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:22px;margin-top:42px}.step{border-top:1px solid var(--gold);padding-top:17px}.step-num{font-family:var(--serif);font-size:29px;color:var(--gold)}.step h3{font-size:21px;margin:10px 0}.step p{font-size:12px;color:var(--muted)}.custom{background:var(--cream);padding:90px 0}.custom-grid{display:grid;grid-template-columns:1fr 1fr;gap:70px;align-items:center}.custom-photo{height:430px}.custom-copy p{font-size:14px;color:var(--muted)}.custom-list{padding:0;list-style:none;margin:22px 0}.custom-list li{padding:10px 0;border-bottom:1px solid var(--line);font-size:12px}.custom-list li:before{content:"—";color:var(--gold);margin-right:12px}.quote-section{padding:85px 0;text-align:center}.quote{font-family:var(--serif);font-size:clamp(27px,4vw,43px);line-height:1.3;max-width:850px;margin:0 auto;color:var(--green)}.quote small{display:block;margin-top:22px;font:10px var(--sans);letter-spacing:.18em;text-transform:uppercase;color:var(--gold)}.contact{background:#f1eee6;padding:95px 0}.contact-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:75px}.contact-copy p{font-size:14px;color:var(--muted);max-width:390px}.contact-details{margin-top:30px;padding-top:20px;border-top:1px solid #ded8cb;font-size:12px;color:var(--muted);line-height:2}.contact-details a:hover{color:var(--gold)}.form{background:var(--paper);padding:34px}.form-row{display:grid;grid-template-columns:1fr 1fr;gap:15px}.field{margin-bottom:16px}.field label{display:block;font-size:9px;text-transform:uppercase;letter-spacing:.13em;font-weight:700;margin-bottom:7px}.field input,.field select,.field textarea{width:100%;border:1px solid var(--line);background:white;padding:13px;color:var(--ink);outline:none;font-size:12px}.field input:focus,.field select:focus,.field textarea:focus{border-color:var(--gold)}.field textarea{min-height:115px;resize:vertical}.form-note{font-size:10px;color:var(--muted);margin:12px 0 0}.footer{background:#142b23;color:#e8ece5;padding:55px 0 22px}.footer-grid{display:grid;grid-template-columns:1.3fr .7fr .7fr;gap:55px;padding-bottom:40px}.footer p{font-size:12px;color:#b9c5ba;max-width:320px;margin-top:18px}.footer h4{font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:#d7b78e;margin:0 0 16px}.footer-links{display:grid;gap:10px;font-size:11px;color:#c6d0c6}.footer-links a:hover{color:white}.copyright{border-top:1px solid #405448;padding-top:17px;display:flex;justify-content:space-between;gap:15px;font-size:9px;color:#aebbb0}.mobile-cta{display:none}.whatsapp-float{position:fixed;right:22px;bottom:22px;z-index:40;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#20c96a;color:white;box-shadow:0 5px 18px #0003;font-size:27px;transition:.2s}.whatsapp-float:hover{transform:translateY(-3px)}.whatsapp-float span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}
@media(max-width:900px){.navlinks{gap:15px}.hero-grid{min-height:570px}.hero-visual{height:460px}.product-grid{grid-template-columns:repeat(2,1fr)}.product-photo{height:300px}.intro-grid,.community-grid,.approach-grid,.custom-grid,.contact-grid{gap:40px}}
@media(max-width:700px){.container{width:calc(100% - 36px)}.topbar{font-size:8px}.nav{height:70px}.brand-name{font-size:19px}.menu{display:block}.navlinks{display:none;position:absolute;top:70px;left:0;right:0;background:var(--paper);padding:22px 25px 25px;border-bottom:1px solid var(--line);flex-direction:column;align-items:stretch;gap:18px}.navlinks.open{display:flex}.navlinks .btn{text-align:center}.hero-grid{display:flex;flex-direction:column;align-items:stretch}.hero-copy{padding:65px 0 32px}.hero-visual{height:360px;margin:0 0 25px}.hero-meta{gap:13px;margin-top:32px}.intro,.community,.categories,.process,.contact{padding:70px 0}.intro-grid,.community-grid,.approach-grid,.custom-grid,.contact-grid{grid-template-columns:1fr;gap:28px}.intro-statement{font-size:26px}.community-photo{height:350px;margin:0 0 8px 10px}.section-head{display:block}.section-head p{margin-top:12px}.product-grid{gap:12px}.product-photo{height:215px}.product-info{padding:14px 12px 17px}.product-info h3{font-size:19px}.product-info p{min-height:55px}.approach{padding:70px 0}.approach-steps{gap:18px}.process-grid{grid-template-columns:1fr 1fr;gap:24px 17px}.custom{padding:70px 0}.custom-photo{height:300px;order:-1}.quote-section{padding:70px 0}.form{padding:22px}.form-row{grid-template-columns:1fr;gap:0}.footer-grid{grid-template-columns:1fr 1fr;gap:28px}.footer-grid>div:first-child{grid-column:1/-1}.copyright{flex-direction:column}.mobile-cta{display:flex;position:fixed;bottom:0;left:0;right:0;z-index:35;background:var(--paper);padding:9px 13px calc(9px + env(safe-area-inset-bottom));border-top:1px solid var(--line);gap:9px}.mobile-cta .btn{flex:1;padding:12px 8px;font-size:9px}.footer{padding-bottom:90px}.whatsapp-float{right:16px;bottom:78px;width:52px;height:52px}}
@media(max-width:390px){h1{font-size:44px}.product-photo{height:185px}.hero-visual{height:310px}.process-grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<div class="topbar">India-based sourcing & export trading · Connecting Indian craft with the world</div>
<header class="header">
 <div class="container nav">
  <a class="brand" href="#home" aria-label="Indra Global home"><span class="brand-mark">I</span><span><span class="brand-name">INDRA GLOBAL</span><span class="brand-sub">CRAFTED IN INDIA · CONNECTED GLOBALLY</span></span></a>
  <button class="menu" id="menuBtn" aria-label="Open navigation" aria-expanded="false">☰</button>
  <nav class="navlinks" id="navLinks">
   <a href="#about">Our story</a><a href="#collections">Collections</a><a href="#approach">Our approach</a><a href="#custom">Custom projects</a><a class="btn" href="#contact">Enquire now</a>
  </nav>
 </div>
</header>
<main>
<section class="hero" id="home">
 <div class="container hero-grid">
  <div class="hero-copy">
   <div class="eyebrow">A connection to India's craft traditions</div>
   <h1>Rooted in India.<br><em>Made to travel</em><br>the world.</h1>
   <p class="hero-lead">Discover thoughtfully sourced furniture and artisanal creations shaped by the skills, stories and traditions of Indian makers.</p>
   <div class="hero-actions"><a class="btn gold" href="#collections">Explore collections <span>↗</span></a><a class="btn outline-light" href="#contact">Work with us</a></div>
   <div class="hero-meta"><span>Furniture</span><span>Handcrafted decor</span><span>Global sourcing</span></div>
  </div>
  <div class="hero-visual">
   <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=88" alt="Warm Indian-inspired interior with natural materials and handcrafted decor">
   <div class="hero-caption">Craft, culture and thoughtful design.</div>
  </div>
 </div>
</section>
<section class="intro" id="about">
 <div class="container intro-grid">
  <div class="intro-side"><div class="eyebrow">About Indra Global</div><h2>More than products.<br>A story of people.</h2><p>Indra Global is an India-based handicraft and artisanal goods sourcing company, working across wooden, metal, stone and marble creations.</p></div>
  <div><div class="intro-statement">We believe every handcrafted object carries a piece of its place — its <em>people, skills and traditions.</em></div><p class="intro-note">Our purpose is to build meaningful connections between the makers and craft traditions of India and buyers around the world, while making the sourcing journey clear, thoughtful and dependable.</p></div>
 </div>
</section>
<section class="community">
 <div class="container community-grid">
  <div class="community-photo"><img src="https://images.unsplash.com/photo-1452860606245-08befc0ff44b?auto=format&fit=crop&w=1100&q=85" alt="People working together in a creative workshop"></div>
  <div class="community-copy"><div class="eyebrow">People · Places · Craft</div><h2>Keeping traditional skills connected to new possibilities.</h2><p>Across India's towns and villages, generations of makers continue to shape wood, metal and natural stone into objects with character. Their knowledge and creativity are an important part of India's cultural landscape.</p><p>At Indra Global, we seek to bring these craft stories into a wider conversation — connecting suitable makers and products with international homes, businesses and design projects.</p><div class="small-note">“Every piece has a place of origin. Every craft has a human story.”</div><a class="text-link" href="#contact">Connect with Indra Global ↗</a></div>
 </div>
</section>
<section class="categories" id="collections">
 <div class="container">
  <div class="section-head"><div><div class="eyebrow">Explore our collections</div><h2>Made with character.<br>Chosen with care.</h2></div><p>Explore our key sourcing categories. We welcome enquiries from importers, retailers, interior professionals, hospitality projects and businesses.</p></div>
  <div class="product-grid">
   <article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1538688423619-a81d3f23454b?auto=format&fit=crop&w=900&q=85" alt="Wooden furniture in a thoughtfully designed interior"></div><div class="product-info"><h3>Wooden Furniture</h3><p>Furniture pieces for homes, hospitality spaces and design projects.</p><a class="text-link" href="#contact" data-category="Wooden furniture">Enquire about this range ↗</a></div></article>
   <article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=85" alt="Handcrafted decorative objects"></div><div class="product-info"><h3>Wooden Handicrafts</h3><p>Decorative objects and handcrafted accents with individual character.</p><a class="text-link" href="#contact" data-category="Wooden handicrafts">Enquire about this range ↗</a></div></article>
   <article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=85" alt="Decorative metal objects and warm interior details"></div><div class="product-info"><h3>Metal Handicrafts</h3><p>Decorative metal pieces and accents for distinctive spaces.</p><a class="text-link" href="#contact" data-category="Metal handicrafts">Enquire about this range ↗</a></div></article>
   <article class="product-card"><div class="product-photo"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" alt="Natural stone and marble inspired interior decor"></div><div class="product-info"><h3>Marble & Stone Decor</h3><p>Natural material accents and decor with timeless appeal.</p><a class="text-link" href="#contact" data-category="Marble and stone decor">Enquire about this range ↗</a></div></article>
  </div>
 </div>
</section>
<section class="approach" id="approach">
 <div class="container approach-grid">
  <div><div class="eyebrow">Our approach</div><h2>Local knowledge.<br>Global connections.</h2><p>We work to understand each buyer's requirement and explore suitable sourcing possibilities in India. From product references and specifications to supplier coordination and export planning, every enquiry begins with a conversation.</p><a class="btn gold" href="#contact">Discuss your requirement ↗</a></div>
  <div class="approach-steps">
   <div class="approach-step"><strong>01</strong><span>Understand your needs</span></div>
   <div class="approach-step"><strong>02</strong><span>Explore suitable makers</span></div>
   <div class="approach-step"><strong>03</strong><span>Align product details</span></div>
   <div class="approach-step"><strong>04</strong><span>Coordinate next steps</span></div>
  </div>
 </div>
</section>
<section class="process">
 <div class="container"><div class="eyebrow">A clear process</div><h2>From first conversation<br>to the next step.</h2><div class="process-grid">
  <div class="step"><div class="step-num">01</div><h3>Share your brief</h3><p>Tell us about the product, materials, dimensions, quantity and destination market.</p></div>
  <div class="step"><div class="step-num">02</div><h3>Explore sourcing</h3><p>We review the requirement and explore suitable product and sourcing possibilities.</p></div>
  <div class="step"><div class="step-num">03</div><h3>Confirm details</h3><p>Discuss samples, finish, quality expectations, packaging and commercial terms.</p></div>
  <div class="step"><div class="step-num">04</div><h3>Plan execution</h3><p>Coordinate agreed production, dispatch and logistics next steps with relevant partners.</p></div>
 </div></div>
</section>
<section class="custom" id="custom">
 <div class="container custom-grid">
  <div class="custom-copy"><div class="eyebrow">For individual requirements</div><h2>A product in mind?<br>Let's explore it.</h2><p>Whether you are sourcing for a retail collection, an interior project or a hospitality space, share your ideas with us. We can discuss suitable products and custom possibilities with relevant manufacturing partners, subject to feasibility and order requirements.</p><ul class="custom-list"><li>Custom dimensions and design references</li><li>Material, colour and finish discussions</li><li>Private-label enquiries</li><li>Furniture and hospitality projects</li></ul><a class="btn" href="#contact">Start a conversation ↗</a></div>
  <div class="custom-photo"><img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1100&q=85" alt="Carefully styled furniture and decor in a warm interior"></div>
 </div>
</section>
<section class="quote-section"><div class="container"><p class="quote">“The beauty of a handcrafted piece lies not only in what it is, but in the hands, heritage and imagination behind it.”<small>Indra Global · Our point of view</small></p></div></section>
<section class="contact" id="contact">
 <div class="container contact-grid">
  <div class="contact-copy"><div class="eyebrow">Let's begin a conversation</div><h2>Tell us what you are looking for.</h2><p>Share your sourcing or export requirement. Include the product category, quantity, specifications and destination country so we can understand your enquiry.</p><div class="contact-details"><strong>INDRA GLOBAL</strong><br>India · International sourcing & export enquiries<br><br><a href="mailto:salvimannu959@gmail.com">salvimannu959@gmail.com</a><br><a href="https://wa.me/919929973658" target="_blank" rel="noopener">WhatsApp: +91 99299 73658</a></div></div>
  <form class="form" id="enquiryForm" action="https://formsubmit.co/salvimannu959@gmail.com" method="POST">
   <input type="hidden" name="_subject" value="New buyer enquiry — Indra Global"><input type="hidden" name="_template" value="table"><input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px;opacity:0">
   <div class="form-row"><div class="field"><label for="name">Your name *</label><input id="name" name="name" required placeholder="Full name"></div><div class="field"><label for="company">Company</label><input id="company" name="company" placeholder="Company name"></div></div>
   <div class="form-row"><div class="field"><label for="email">Email address *</label><input id="email" name="email" type="email" required placeholder="you@company.com"></div><div class="field"><label for="country">Country *</label><input id="country" name="country" required placeholder="Your country"></div></div>
   <div class="form-row"><div class="field"><label for="category">Product category</label><select id="category" name="category"><option value="">Select a category</option><option>Wooden furniture</option><option>Wooden handicrafts</option><option>Metal handicrafts</option><option>Marble and stone decor</option><option>Multiple categories</option><option>Other / custom project</option></select></div><div class="field"><label for="quantity">Estimated quantity</label><input id="quantity" name="quantity" placeholder="e.g. 50 pieces / 1 container"></div></div>
   <div class="field"><label for="message">Your requirement *</label><textarea id="message" name="message" required placeholder="Product details, specifications, quantity, destination country or reference links..."></textarea></div>
   <button class="btn" type="submit">Send enquiry ↗</button><p class="form-note">Your enquiry will be sent to the Indra Global email inbox through our form provider.</p>
  </form>
 </div>
</section>
</main>
<footer class="footer"><div class="container">
 <div class="footer-grid">
  <div><a class="brand" href="#home"><span class="brand-mark">I</span><span><span class="brand-name" style="color:white">INDRA GLOBAL</span><span class="brand-sub" style="color:#b9c5ba">CRAFTED IN INDIA · CONNECTED GLOBALLY</span></span></a><p>Connecting international buyers with Indian furniture, handicrafts and artisanal creations.</p></div>
  <div><h4>Explore</h4><div class="footer-links"><a href="#about">Our story</a><a href="#collections">Collections</a><a href="#approach">Our approach</a><a href="#custom">Custom projects</a></div></div>
  <div><h4>Get in touch</h4><div class="footer-links"><a href="#contact">Buyer enquiries</a><a href="#contact">Supplier enquiries</a><a href="mailto:salvimannu959@gmail.com">Email us</a><a href="https://wa.me/919929973658" target="_blank" rel="noopener">WhatsApp</a></div></div>
 </div>
 <div class="copyright"><span>© <span id="year"></span> Indra Global. All rights reserved.</span><span>India · Global sourcing & export enquiries</span></div>
</div></footer>
<div class="mobile-cta"><a class="btn" href="#collections">View collections</a><a class="btn gold" href="#contact">Enquire</a></div>
<a class="whatsapp-float" href="https://wa.me/919929973658?text=Hello%20Indra%20Global%2C%20I%20am%20interested%20in%20your%20products." target="_blank" rel="noopener" aria-label="Chat with Indra Global on WhatsApp"><span aria-hidden="true">◔</span><span>Chat with Indra Global on WhatsApp</span></a>
<script>
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');
menuBtn.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.textContent=open?'×':'☰';});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');menuBtn.textContent='☰';}));
document.getElementById('year').textContent=new Date().getFullYear();
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>{document.getElementById('category').value=link.dataset.category;}));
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
