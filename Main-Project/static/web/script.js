
/* ============ DATA ============ */
const categories = [
  {icon:'⚖',name:'Criminal Law',desc:'Bail, trials, defense',key:'criminal'},
  {icon:'👪',name:'Family Law',desc:'Divorce, custody, maintenance',key:'family'},
  {icon:'🏢',name:'Corporate Law',desc:'Contracts, compliance, M&A',key:'corporate'},
  {icon:'🏠',name:'Property Law',desc:'Disputes, titles, leases',key:'property'},
  {icon:'🛒',name:'Consumer Law',desc:'Refunds, deficiency claims',key:'consumer'},
  {icon:'💻',name:'Cyber Law',desc:'Fraud, data breach, IT Act',key:'cyber'},
  {icon:'💰',name:'Tax Law',desc:'GST, income tax, notices',key:'tax'},
  {icon:'🌍',name:'Immigration Law',desc:'Visas, PR, deportation',key:'immigration'},
];

const lawyers = [
  
  {init:'AD', name:'Adv. Arvind Deshmukh', spec:'Corporate Law', city:'Mumbai', exp:'14 yrs', rating:'4.9', fee:'2,500', tags:['Video','In-person'], verified:true},
  {init:'RK', name:'Radhika Kulkarni', spec:'Family Law', city:'Pune', exp:'9 yrs', rating:'4.8', fee:'1,200', tags:['Chat','Video'], verified:true},
  {init:'SP', name:'Sana Patel', spec:'Cyber Law', city:'Remote', exp:'6 yrs', rating:'4.9', fee:'1,800', tags:['Video','Audio'], verified:true},
  {init:'VJ', name:'Vikram Joshi', spec:'Criminal Law', city:'Delhi', exp:'21 yrs', rating:'4.7', fee:'3,000', tags:['In-person'], verified:true},
  {init:'MN', name:'Meenal Naik', spec:'Property Law', city:'Bengaluru', exp:'11 yrs', rating:'4.8', fee:'2,000', tags:['Video','Chat'], verified:true},
  {init:'RS', name:'Rahul Shetty', spec:'Tax Law', city:'Mumbai', exp:'8 yrs', rating:'4.6', fee:'1,600', tags:['Audio','Chat'], verified:true},
  {init:'PK', name:'Pooja Kapoor', spec:'Consumer Law', city:'Delhi', exp:'5 yrs', rating:'4.7', fee:'900', tags:['Chat'], verified:true},
  {init:'IH', name:'Imran Hussain', spec:'Immigration Law', city:'Remote', exp:'13 yrs', rating:'4.9', fee:'2,800', tags:['Video','In-person'], verified:true},
];


/* Justice quotes — original mission lines, rotated in spotlight + marquee */
const justiceQuotes = [
  {q:"A citizen who cannot afford a lawyer is still a citizen who deserves one.", a:"LegalConnect mission"},
  {q:"Verification is not a badge. It is a promise kept before the first consultation begins.", a:"LegalConnect mission"},
  {q:"Justice delayed by distance is justice denied by design — we close that distance.", a:"LegalConnect mission"},
  {q:"Every Bar Council number on this platform was checked so yours doesn't have to be.", a:"LegalConnect mission"},
  {q:"The law belongs to every citizen, not only to those who know how to find it.", a:"LegalConnect mission"},
  {q:"Access to counsel should not depend on your city, your income, or your network.", a:"LegalConnect mission"},
];

function lawyerCardHTML(l, verifiedBadge){
  return `<div class="lawyer-card glass" onclick="switchView('profile')">
    <div class="lc-top">
      <div class="lc-avatar">${l.init}</div>
      <div>
        <div class="lc-name">${l.name}</div>
        <div class="lc-spec">${l.spec} · ${l.city}</div>
        <div class="lc-rating">★ ${l.rating} <span style="color:var(--text-secondary); font-weight:400;">(${Math.floor(Math.random()*180)+40} reviews)</span></div>
      </div>
    </div>
    <div class="lc-body">
      ${verifiedBadge ? '<span class="badge-verified" style="margin-bottom:12px;"><span class="vi">✓</span> Bar verified</span>' : ''}
      <div class="lc-tags" style="margin-top:${verifiedBadge?'10px':'0'};">
        <span class="lc-tag">${l.exp} exp</span>
        ${l.tags.map(t=>`<span class="lc-tag">${t}</span>`).join('')}
      </div>
    </div>
    <div class="lc-foot">
      <div class="lc-fee">₹${l.fee}<span>per session</span></div>
      <button class="btn btn-ghost btn-sm" onclick="event.stopPropagation(); switchView('profile')">View profile</button>
    </div>
  </div>`;
}

const catGrid = document.getElementById("cat-grid");

if (catGrid) {
    catGrid.innerHTML = categories.map(c => `
        <div class="cat-card reveal glass" onclick="openDoc('${c.key}')">
            <div class="cat-icon">${c.icon}</div>
            <h4>${c.name}</h4>
            <p>${c.desc}</p>
            <span class="cat-link">Read the guide →</span>
        </div>
    `).join('');
}


const marqueeTrack = document.getElementById("marquee-track");

if (marqueeTrack) {
    const marqueeHTML = justiceQuotes.map(q => `
        <span class="marquee-item">
            <span class="qm">"</span>${q.q}
        </span>
    `).join("");

    marqueeTrack.innerHTML = marqueeHTML + marqueeHTML;
}

/* ============ VIEW SWITCHING ============ */
// function switchView(name){
//   document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
//   document.getElementById('view-'+name).classList.add('active');
//   document.querySelectorAll('.tab-btn').forEach(b=>b.classList.toggle('active', b.dataset.view===name));
//   window.scrollTo({top:0, behavior:'auto'});
//   if(name==='home') initReveal();
//   if(name==='lawyer-dash') animateBars('earnings-chart',[40,65,50,80,60,95]);
//   if(name==='admin-dash') animateBars('admin-chart',[70,45,85,55,90]);
//   if(name==='docs' && !docsInitialized) initDocs();
// }

document.querySelectorAll('.tab-btn[data-view]').forEach(b=>b.addEventListener('click', ()=>switchView(b.dataset.view)));
function switchView(name){
  const view = document.getElementById('view-' + name);
  if (view) {
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    view.classList.add('active');
    window.scrollTo({top:0, behavior:'auto'});
  } else if (name === 'profile') {
    window.location.href = '/profile/';
  } else if (name === 'browse') {
    window.location.href = '/browse/';
  } else if (name === 'docs') {
    window.location.href = '/docs/';
  } else if (name === 'home') {
    window.location.href = '/';
  }
}
function openDoc(key){ switchView('docs'); if(!docsInitialized) initDocs(); selectDoc(key); }


/* ============ SCROLL REVEAL ============ */
function initReveal(){
  const els = document.querySelectorAll('.reveal:not(.in)');
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.15});
  els.forEach(el=>io.observe(el));
}
initReveal();

/* ============ HERO CURSOR GLOW + PARALLAX TILT ============ */
const heroSection = document.getElementById('hero-section');
const heroGlow = document.getElementById('hero-glow');
const dossierStack = document.getElementById('dossier-stack');
if(heroSection){
  heroSection.addEventListener('mousemove', (e)=>{
    const r = heroSection.getBoundingClientRect();
    const px = ((e.clientX - r.left)/r.width)*100;
    const py = ((e.clientY - r.top)/r.height)*100;
    heroGlow.style.setProperty('--mx', px+'%');
    heroGlow.style.setProperty('--my', py+'%');
    if(dossierStack){
      const tx = (px-50)/50, ty=(py-50)/50;
      dossierStack.style.transform = `rotateY(${tx*4}deg) rotateX(${-ty*4}deg)`;
    }
  });
}

/* ============ ANIMATED STAT COUNTERS ============ */
function animateCounters(){
  document.querySelectorAll('.stat-num').forEach(el=>{
    const target = parseInt(el.dataset.count,10);
    let cur = 0;
    const step = Math.max(1, Math.round(target/60));
    const t = setInterval(()=>{
      cur += step;
      if(cur>=target){cur=target; clearInterval(t);}
      el.textContent = cur.toLocaleString('en-IN');
    },20);
  });
}
const statsIO = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ animateCounters(); statsIO.disconnect(); } });
},{threshold:0.4});
const statsBand = document.querySelector('.stats-band');
if(statsBand) statsIO.observe(statsBand);

/* ============ SPOTLIGHT QUOTE ROTATOR ============ */
const spotWrap = document.getElementById('quote-spotlight');

if (spotWrap) {

    spotWrap.innerHTML =
        justiceQuotes.map((q, i) => `
            <div class="spot-quote${i === 0 ? ' active' : ''}" data-i="${i}">
                <p>"${q.q}"</p>
                <span>${q.a}</span>
            </div>
        `).join('') +

        `<div class="spot-dots">
            ${justiceQuotes.map((q, i) => `
                <span class="spot-dot ${i===0?'active':''}"
                      data-dot="${i}"></span>
            `).join('')}
        </div>`;

    let spotIndex = 0;

    function showSpot(i) {

        document.querySelectorAll('.spot-quote').forEach(el=>{
            el.classList.toggle('active', +el.dataset.i === i);
        });

        document.querySelectorAll('.spot-dot').forEach(el=>{
            el.classList.toggle('active', +el.dataset.dot === i);
        });

        spotIndex = i;
    }

    document.querySelectorAll('.spot-dot').forEach(d=>{
        d.addEventListener('click', ()=>{
            showSpot(+d.dataset.dot);
        });
    });

    setInterval(()=>{
        showSpot((spotIndex+1)%justiceQuotes.length);
    },4200);

}







/* ============ MINI BAR CHARTS ============ */
function animateBars(containerId, values){
  const wrap = document.getElementById(containerId);
  wrap.innerHTML = values.map((v,i)=>`<div style="flex:1; display:flex; flex-direction:column; align-items:center;">
      <div class="mini-bar" style="height:100%;"><div class="fill" data-h="${v}"></div></div>
      <div class="mini-bar-label">W${i+1}</div>
    </div>`).join('');
  setTimeout(()=>{
    wrap.querySelectorAll('.fill').forEach(f=>{ f.style.height = f.dataset.h + '%'; });
  },80);
}


/* ============ PROFILE TABS ============ */
document.querySelectorAll('.ptab').forEach(t=>{
  t.addEventListener('click', ()=>{
    document.querySelectorAll('.ptab').forEach(x=>x.classList.remove('active'));
    document.querySelectorAll('.pcontent').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
    document.getElementById('pc-'+t.dataset.ptab).classList.add('active');
  });
});



/* ============ DOCUMENTATION / LEGAL LIBRARY ============ */
const docsData = {
  corporate:{
    icon:'🏢', title:'Corporate & business law',
    intro:"Corporate law governs how a business is formed, financed, governed, and wound up. In India, most of it flows from the Companies Act, 2013, alongside SEBI, FEMA, GST, and labour regulations that apply once a company starts operating. This is the deepest guide in the library because it's the area most founders and business owners touch first.",
    highlights:[
      "A private limited company needs at least 2 directors and 2 shareholders, and must file annual returns and financial statements with the Registrar of Companies (ROC) every year.",
      "Founders' agreements, shareholder agreements, and ESOP terms should be documented in writing before capital changes hands — verbal understandings rarely hold up in a dispute.",
      "The Companies Act, 2013 sets out director duties, related-party transaction rules, and penalties for non-compliance that apply even to small private companies.",
      "Foreign investment into an Indian company is generally routed through FEMA's automatic or approval route depending on the sector.",
      "Commercial disputes between companies are typically first pursued through arbitration if the contract includes an arbitration clause, before civil courts."
    ],
    acts:["Companies Act, 2013","SEBI Act, 1992","Competition Act, 2002","Foreign Exchange Management Act (FEMA), 1999","Insolvency and Bankruptcy Code, 2016"],
    process:[
      "Share your business structure and the specific matter — incorporation, a contract, a dispute, or compliance.",
      "The lawyer reviews existing documents (MoA/AoA, agreements, notices) before your first consultation.",
      "You get a written assessment of options, risk, and likely cost before any filing or negotiation begins.",
      "For ongoing matters, the lawyer files with the ROC, NCLT, or relevant authority and updates you at each stage."
    ],
    matters:["Incorporation","Contract drafting","Shareholder disputes","Compliance & ROC filings","Mergers & acquisitions","Startup ESOPs"]
  },
  family:{
    icon:'👪', title:'Family law',
    intro:"Family law covers marriage, divorce, child custody, maintenance, and inheritance. It's one of the most personal areas of law, and in India it's also shaped by which personal law applies to you — Hindu, Muslim, Christian, Parsi, or the Special Marriage Act for civil marriages.",
    highlights:[
      "Divorce grounds and process differ depending on whether the marriage falls under the Hindu Marriage Act, the Special Marriage Act, or a personal religious law.",
      "Mutual consent divorce under Section 13B of the Hindu Marriage Act typically requires a 6-month cooling-off period, though courts can waive it in some cases.",
      "Child custody decisions are made based on the child's welfare, not automatically in favour of either parent.",
      "Maintenance can be claimed by a spouse or children under both personal laws and Section 125 of the CrPC (now BNSS), regardless of religion.",
      "Domestic violence protections under the Protection of Women from Domestic Violence Act, 2005 cover both criminal complaints and civil relief like residence orders."
    ],
    acts:["Hindu Marriage Act, 1955","Special Marriage Act, 1954","Protection of Women from Domestic Violence Act, 2005","Guardians and Wards Act, 1890","Indian Succession Act, 1925"],
    process:[
      "Describe your situation and which personal law applies to your marriage.",
      "The lawyer explains realistic timelines — contested divorces often take longer than mutual consent cases.",
      "Documentation (marriage certificate, income proof, correspondence) is organized before filing.",
      "The lawyer represents you at mediation or family court hearings and keeps you updated after each date."
    ],
    matters:["Divorce","Child custody","Maintenance & alimony","Domestic violence protection","Adoption","Inheritance disputes"]
  },
  criminal:{
    icon:'⚖', title:'Criminal law',
    intro:"Criminal law deals with offences against the state or public order — from bail applications to full trials. India's criminal framework was recently re-codified: the Bharatiya Nyaya Sanhita replaced the IPC, and the Bharatiya Nagarik Suraksha Sanhita replaced the CrPC, from July 2024.",
    highlights:[
      "The Bharatiya Nyaya Sanhita, 2023 (BNS) is the current substantive criminal code, replacing the Indian Penal Code, 1860.",
      "The Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS) governs criminal procedure, replacing the CrPC, 1973.",
      "Anticipatory bail can be sought before arrest if a person has reasonable grounds to believe they may be arrested for a non-bailable offence.",
      "An FIR (First Information Report) is the starting point for most criminal investigations and can be filed at any police station regardless of where the offence occurred.",
      "Victims and accused both have a right to legal representation — free legal aid is available through the Legal Services Authorities Act, 1987 for those who cannot afford a lawyer."
    ],
    acts:["Bharatiya Nyaya Sanhita, 2023","Bharatiya Nagarik Suraksha Sanhita, 2023","Bharatiya Sakshya Adhiniyam, 2023","Legal Services Authorities Act, 1987"],
    process:[
      "Describe the situation — whether you need to file a complaint, respond to one, or seek bail.",
      "The lawyer reviews the FIR, charge sheet, or notice and explains the charges in plain language.",
      "For bail matters, the lawyer prepares and files the application, often on an urgent basis.",
      "For trials, the lawyer represents you through each hearing and keeps you informed of every development."
    ],
    matters:["Bail applications","FIR response","Criminal defense","Cheque bounce (Sec. 138)","Anticipatory bail","Victim representation"]
  },
  property:{
    icon:'🏠', title:'Property law',
    intro:"Property law governs ownership, transfer, and disputes over land and buildings. Most disputes in India trace back to unclear title, unregistered agreements, or family partition issues — which is why title verification before any transaction matters as much as the transaction itself.",
    highlights:[
      "The Transfer of Property Act, 1882 governs sale, mortgage, lease, and gift of immovable property.",
      "Registration of a sale deed under the Registration Act, 1908 is mandatory for property above a certain value — an unregistered sale agreement alone doesn't transfer ownership.",
      "RERA (Real Estate Regulation and Development Act, 2016) requires developers to register projects and gives buyers a forum to raise delays or defects.",
      "A property dispute over inheritance is generally resolved under the succession law applicable to the deceased's religion, alongside the Hindu Succession Act where relevant.",
      "Title verification — checking the chain of ownership, encumbrances, and pending litigation — is the single most effective way to avoid a property dispute later."
    ],
    acts:["Transfer of Property Act, 1882","Registration Act, 1908","Real Estate (Regulation and Development) Act, 2016","Hindu Succession Act, 1956"],
    process:[
      "Share the property documents you have — sale deed, khata, encumbrance certificate, or dispute notice.",
      "The lawyer runs a title check and flags any red flags before you proceed.",
      "For transactions, the lawyer drafts or reviews the sale agreement and manages registration.",
      "For disputes, the lawyer files or responds to the relevant civil suit or RERA complaint."
    ],
    matters:["Title verification","Sale deed drafting","Landlord-tenant disputes","RERA complaints","Partition suits","Encroachment"]
  },
  consumer:{
    icon:'🛒', title:'Consumer law',
    intro:"Consumer law protects buyers of goods and services from unfair trade practices, defective products, and deficient services. The Consumer Protection Act, 2019 significantly modernized this area, adding e-commerce rules and product liability.",
    highlights:[
      "The Consumer Protection Act, 2019 replaced the 1986 Act and added specific provisions for e-commerce transactions and product liability.",
      "Consumer disputes are heard by a three-tier system: District, State, and National Consumer Disputes Redressal Commissions, based on the claim value.",
      "Product liability now allows a consumer to claim compensation from a manufacturer, seller, or service provider for harm caused by a defective product.",
      "E-commerce platforms are required to disclose seller details, return policies, and country of origin under the Consumer Protection (E-Commerce) Rules, 2020.",
      "Complaints can generally be filed within two years of the cause of action, and many state commissions now accept e-filing."
    ],
    acts:["Consumer Protection Act, 2019","Consumer Protection (E-Commerce) Rules, 2020","Sale of Goods Act, 1930"],
    process:[
      "Share your purchase or service details, along with any invoices, warranty cards, or correspondence.",
      "The lawyer assesses whether this is a deficiency-of-service or defective-product claim and where to file.",
      "A formal complaint is drafted and filed with the appropriate consumer commission.",
      "The lawyer represents you at hearings, which are typically faster and less formal than civil court."
    ],
    matters:["Defective products","Deficient services","E-commerce disputes","Insurance claim denial","Real estate deficiency","Medical negligence"]
  },
  cyber:{
    icon:'💻', title:'Cyber law',
    intro:"Cyber law covers online fraud, data breaches, identity theft, and offences committed using computers or the internet. It sits at the intersection of the Information Technology Act and, where financial fraud is involved, the criminal code.",
    highlights:[
      "The Information Technology Act, 2000 (as amended) is the primary law governing electronic records, digital signatures, and cyber offences in India.",
      "Financial fraud, phishing, and identity theft can typically be reported at cybercrime.gov.in as well as your local police station's cyber cell.",
      "The Digital Personal Data Protection Act, 2023 sets out how organizations must collect, process, and secure personal data, with penalties for breaches.",
      "Section 66 and related provisions of the IT Act criminalize hacking, identity theft, and cheating by personation using a computer resource.",
      "Time matters in cyber fraud cases — banks can often reverse unauthorized transactions if reported within the RBI's prescribed window, typically within a few hours to days."
    ],
    acts:["Information Technology Act, 2000","Digital Personal Data Protection Act, 2023","Bharatiya Nyaya Sanhita, 2023 (for related fraud offences)"],
    process:[
      "Report the incident immediately — through your bank (for financial fraud) and the cybercrime portal.",
      "Share screenshots, transaction IDs, and communication records with your lawyer.",
      "The lawyer helps file a formal complaint and, where needed, pursues recovery or a criminal case.",
      "For data breach matters affecting a business, the lawyer advises on notification obligations under the DPDP Act."
    ],
    matters:["Online fraud","Data breach response","Identity theft","Cyberstalking & harassment","IT Act compliance","Defamation online"]
  },
  tax:{
    icon:'💰', title:'Tax law',
    intro:"Tax law covers income tax, GST, and other levies — along with the notices, assessments, and appeals that follow when there's a dispute with tax authorities. Most individuals and small businesses first encounter it through a scrutiny notice or GST mismatch.",
    highlights:[
      "The Income Tax Act, 1961 governs personal and corporate income tax, including assessments, penalties, and appeals.",
      "GST, introduced under the CGST Act, 2017, applies to most goods and services and requires registration once turnover crosses the prescribed threshold.",
      "A tax notice has a specific response deadline — missing it can lead to a best-judgment assessment against you, so early legal review matters.",
      "Appeals against an assessment order generally go first to the Commissioner (Appeals), then the Income Tax Appellate Tribunal, before higher courts.",
      "Voluntary disclosure and settlement schemes are periodically offered by the government and can reduce penalties if used correctly."
    ],
    acts:["Income Tax Act, 1961","Central Goods and Services Tax Act, 2017","Black Money (Undisclosed Foreign Income and Assets) Act, 2015"],
    process:[
      "Share the notice or assessment order you've received, along with your filed returns.",
      "The lawyer reviews the basis of the notice and identifies whether it's a clerical mismatch or a substantive dispute.",
      "A response or appeal is drafted within the statutory deadline.",
      "The lawyer represents you before the assessing officer, appellate authority, or tribunal as needed."
    ],
    matters:["Income tax notices","GST registration & disputes","Tax appeals","TDS mismatches","Assessment representation","Tax planning"]
  },
  immigration:{
    icon:'🌍', title:'Immigration law',
    intro:"Immigration law governs visas, residency, citizenship, and deportation matters — both for foreign nationals in India and Indian citizens dealing with overseas immigration processes.",
    highlights:[
      "Visa categories in India (business, employment, student, medical) each carry different eligibility and renewal rules under the Foreigners Act, 1946 and related orders.",
      "Overstaying a visa, even briefly, can trigger penalties and future entry restrictions — early legal advice on extensions matters.",
      "The Citizenship Act, 1955 governs how citizenship is acquired, renounced, or terminated, including by registration or naturalization.",
      "Employers sponsoring foreign workers must register with the Foreigners Regional Registration Office (FRRO) and comply with reporting obligations.",
      "For Indian citizens migrating abroad, immigration lawyers typically coordinate with counsel licensed in the destination country for visa filings."
    ],
    acts:["Foreigners Act, 1946","Citizenship Act, 1955","Passports Act, 1967","Registration of Foreigners Act, 1939"],
    process:[
      "Share your current visa or residency status and the outcome you're seeking.",
      "The lawyer identifies the correct visa category, extension route, or appeal process.",
      "Documentation is prepared and filed with FRRO or the relevant consulate.",
      "The lawyer tracks the application and advises on any additional compliance along the way."
    ],
    matters:["Visa applications","FRRO registration","Deportation defense","Citizenship matters","Overseas migration support","PR applications"]
  },
  banking:{
    icon:'🏦', title:'Banking & finance law',
    intro:"Banking law governs the relationship between banks, borrowers, and regulators — including loan recovery, cheque bounce, and RBI compliance.",
    highlights:[
      "Loan defaults above a certain threshold can be pursued by banks under the SARFAESI Act, 2002, which allows asset seizure without going to court first.",
      "A dishonoured cheque can lead to criminal liability under Section 138 of the Negotiable Instruments Act, 1881, in addition to civil recovery.",
      "The Insolvency and Bankruptcy Code, 2016 provides a time-bound process for resolving corporate and personal insolvency.",
      "RBI guidelines govern how banks can classify accounts as NPAs and the notice period required before recovery action."
    ],
    acts:["SARFAESI Act, 2002","Negotiable Instruments Act, 1881","Insolvency and Bankruptcy Code, 2016","Banking Regulation Act, 1949"],
    process:[
      "Share the loan agreement, notice, or cheque bounce complaint you've received.",
      "The lawyer reviews the bank's compliance with notice requirements before advising next steps.",
      "For recovery matters, the lawyer represents you before the Debt Recovery Tribunal or relevant forum.",
      "For cheque bounce cases, the lawyer manages both the criminal complaint and any settlement discussion."
    ],
    matters:["Loan recovery defense","Cheque bounce cases","SARFAESI notices","NPA classification disputes","Insolvency proceedings"]
  },
  ip:{
    icon:'💡', title:'Intellectual property law',
    intro:"IP law protects trademarks, patents, copyrights, and designs — the intangible assets that often carry the most value for a growing business.",
    highlights:[
      "Trademark registration under the Trade Marks Act, 1999 gives nationwide protection and is renewable indefinitely every 10 years.",
      "Copyright protection under the Copyright Act, 1957 is automatic upon creation, though registration strengthens enforcement.",
      "Patent applications under the Patents Act, 1970 require the invention to be novel, non-obvious, and industrially applicable — public disclosure before filing can void eligibility.",
      "Trademark infringement and passing-off actions can be filed even without registration if you can prove prior use and reputation."
    ],
    acts:["Trade Marks Act, 1999","Copyright Act, 1957","Patents Act, 1970","Designs Act, 2000"],
    process:[
      "Share what you're looking to protect — a brand name, invention, creative work, or design.",
      "The lawyer runs a clearance search to check for conflicting existing marks or patents.",
      "The application is drafted and filed with the relevant IP office.",
      "The lawyer tracks examination reports and responds to objections on your behalf."
    ],
    matters:["Trademark registration","Patent filing","Copyright protection","IP infringement","Licensing agreements"]
  },
  labour:{
    icon:'👷', title:'Labour & employment law',
    intro:"Labour law governs the relationship between employers and employees — wages, termination, workplace safety, and dispute resolution. India recently consolidated numerous older laws into four labour codes.",
    highlights:[
      "The four labour codes — Wages, Industrial Relations, Social Security, and Occupational Safety — are progressively replacing 29 older central labour laws.",
      "The Industrial Disputes Act, 1947 (until fully replaced) governs termination, layoffs, and dispute resolution for industrial workers.",
      "The Sexual Harassment of Women at Workplace (POSH) Act, 2013 requires every employer with 10+ employees to have an Internal Complaints Committee.",
      "Gratuity becomes payable after 5 years of continuous service under the Payment of Gratuity Act, 1972, with some exceptions."
    ],
    acts:["Industrial Disputes Act, 1947","Payment of Gratuity Act, 1972","POSH Act, 2013","Labour Codes, 2020 (phased implementation)"],
    process:[
      "Share your employment contract and the issue — termination, unpaid wages, or a workplace complaint.",
      "The lawyer assesses which law applies based on your role and the employer's sector.",
      "A demand notice or complaint is drafted and sent to the employer or relevant labour authority.",
      "The lawyer represents you at conciliation, the labour court, or the Industrial Tribunal if needed."
    ],
    matters:["Wrongful termination","Unpaid wages & gratuity","POSH complaints","Employment contracts","Workplace disputes"]
  },
  constitutional:{
    icon:'📜', title:'Constitutional law',
    intro:"Constitutional law concerns the fundamental rights guaranteed to every citizen and the remedies available when those rights are violated by the state.",
    highlights:[
      "Fundamental rights under Part III of the Constitution — including equality, freedom of speech, and life and liberty — can be enforced directly through the High Courts or Supreme Court.",
      "A writ petition under Article 226 (High Court) or Article 32 (Supreme Court) is the primary remedy for a fundamental rights violation by the state.",
      "Public Interest Litigation (PIL) allows any citizen to approach the court on behalf of a group whose rights are affected, even without direct personal injury.",
      "Constitutional remedies are generally available only against the state or its instrumentalities, not private individuals, except in specific circumstances."
    ],
    acts:["Constitution of India, 1950","Right to Information Act, 2005"],
    process:[
      "Share the government action or inaction you believe violates a fundamental right.",
      "The lawyer assesses whether a writ petition or another remedy is the right route.",
      "The petition is drafted and filed with the appropriate High Court or the Supreme Court.",
      "The lawyer represents you through hearings and keeps you updated on directions issued by the court."
    ],
    matters:["Writ petitions","Public interest litigation","RTI appeals","Fundamental rights violations"]
  }
};


let docsInitialized = false, currentDoc = 'corporate';
function initDocs(){
  const list = document.getElementById('doc-list');
  list.innerHTML = Object.keys(docsData).map(key=>{
    const d = docsData[key];
    return `<div class="doc-item${key===currentDoc?' active':''}" data-key="${key}" onclick="selectDoc('${key}')">
      <span>${d.icon} ${d.title.split('&')[0].trim()}</span>
      <span class="dc-count">${d.highlights.length}</span>
    </div>`;
  }).join('');
  renderDoc(currentDoc);
  docsInitialized = true;
}

function selectDoc(key){
  currentDoc = key;
  document.querySelectorAll('.doc-item').forEach(el=>el.classList.toggle('active', el.dataset.key===key));
  renderDoc(key);
  document.getElementById('doc-panel').scrollIntoView({behavior:'smooth', block:'start'});
}
function renderDoc(key){
  const d = docsData[key];
  const panel = document.getElementById('doc-panel');
  panel.innerHTML = `
    <div class="doc-panel-head">
      <div class="doc-panel-icon">${d.icon}</div>
      <h2>${d.title}</h2>
    </div>
    <p class="intro">${d.intro}</p>
    <div class="doc-sub">Key legal highlights</div>
    <ul class="highlight-list">${d.highlights.map(h=>`<li>${h}</li>`).join('')}</ul>
    <div class="doc-sub">Common matters we see</div>
    <div class="chip-row">${d.matters.map(m=>`<span class="doc-chip">${m}</span>`).join('')}</div>
    <div class="doc-sub">What to expect — typical process</div>
    <ol class="process-list">${d.process.map(p=>`<li>${p}</li>`).join('')}</ol>
    <div class="acts-note"><b style="color:var(--text-secondary);">Governing statutes:</b> ${d.acts.join(' · ')}. This guide is for general awareness only and is not a substitute for advice from a verified lawyer on your specific matter.</div>
  `;
}

/* ============ AUTH MODAL ============ */
function openAuth(mode){
  const modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.add('active');
    document.getElementById('auth-login-box').style.display = mode==='login' ? 'block':'none';
    document.getElementById('auth-register-box').style.display = mode==='register' ? 'block':'none';
  } else {
    window.location.href = mode === 'register' ? '/accounts/register/' : '/accounts/login/';
  }
}
function closeAuth(){ const modal=document.getElementById('auth-modal'); if(modal) modal.classList.remove('active'); }
const authModal = document.getElementById('auth-modal');
if (authModal) authModal.addEventListener('click', (e)=>{ if(e.target.id==='auth-modal') closeAuth(); });



function setRole(role) {document.getElementById('rt-client').classList.toggle('active',role === 'client');

    document.getElementById('rt-lawyer').classList.toggle('active',role === 'lawyer');
    document
    .getElementById('bar-field').style.display =role === 'lawyer'? 'block': 'none';

    document
        .getElementById('role-input')
        .value = role;
}



function doLogin(){ closeAuth(); toast('Logged in successfully'); }
function doRegister(){ closeAuth(); toast('Account created — welcome to LegalConnect'); }


/* ============ TOAST ============ */
let toastTimer;
function toast(msg){
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove('show'), 2600);
}
const featuredGrid = document.getElementById("featured-grid");

if (featuredGrid) {
    if (!featuredGrid.dataset.serverRendered) {
        featuredGrid.innerHTML =
            lawyers.slice(0,3)
            .map(l => lawyerCardHTML(l, true))
            .join("");
    }
}

const browseGrid = document.getElementById("browse-grid");

if (browseGrid) {
    if (!browseGrid.dataset.serverRendered) {
        browseGrid.innerHTML =
            lawyers
            .map(l => lawyerCardHTML(l, true))
            .join("");
    }
}


/* ============ BOOKING PANEL ============ */
const service = document.getElementById("bk-service");

if (service) {
    service.addEventListener("change", function () {
        const fee = this.selectedOptions[0].dataset.fee;

        const feeOut = document.getElementById("bk-fee-out");

        if (feeOut) {
            feeOut.textContent =
                "₹" + Number(fee).toLocaleString("en-IN");
        }
    });
}



