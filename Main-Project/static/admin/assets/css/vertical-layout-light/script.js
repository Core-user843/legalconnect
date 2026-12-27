/* ============================================================
   LegalConnect — Super Admin Console (fully self-contained)
   All state lives in memory for this session and drives the UI.
   ============================================================ */
let state = {
  admin:{name:'Admin Console'},
  nextCatId:9, nextCouponId:4, nextBlogId:5,

  lawyers:[
    {id:1, name:'Meera Vora', spec:'Immigration Law', bar:'MAH/2291/2019', submitted:'2 days ago', status:'Pending'},
    {id:2, name:'Jayesh Thakkar', spec:'Tax Law', bar:'DEL/0812/2015', submitted:'3 days ago', status:'Pending'},
    {id:3, name:'Farah Sheikh', spec:'Labour Law', bar:'KAR/4471/2021', submitted:'5 days ago', status:'Pending'},
    {id:4, name:'Devika Kamath', spec:'Criminal Law', bar:'MAH/1187/2012', submitted:'1 week ago', status:'Rejected'},
    {id:5, name:'Arvind Deshmukh', spec:'Corporate Law', bar:'MAH/0456/2010', submitted:'1 year ago', status:'Approved'},
    {id:6, name:'Radhika Kulkarni', spec:'Family Law', bar:'MAH/2210/2016', submitted:'8 months ago', status:'Approved'},
    {id:7, name:'Sana Patel', spec:'Cyber Law', bar:'GUJ/3391/2019', submitted:'6 months ago', status:'Approved'},
  ],

  clients:[
    {id:1, name:'Neha Mhatre', email:'neha.mhatre@email.com', city:'Pune', joined:'Mar 2026', bookings:9, status:'Active'},
    {id:2, name:'Rohit Sawant', email:'rohit.sawant@email.com', city:'Mumbai', joined:'Jan 2026', bookings:4, status:'Active'},
    {id:3, name:'Priya Nair', email:'priya.nair@email.com', city:'Bengaluru', joined:'Apr 2026', bookings:2, status:'Active'},
    {id:4, name:'Kunal Bhatt', email:'kunal.bhatt@email.com', city:'Delhi', joined:'Feb 2026', bookings:6, status:'Suspended'},
    {id:5, name:'Simran Kaur', email:'simran.kaur@email.com', city:'Chandigarh', joined:'May 2026', bookings:1, status:'Active'},
  ],

  categories:[
    {id:1, icon:'⚖', name:'Criminal Law', desc:'Bail, trials, defense'},
    {id:2, icon:'👪', name:'Family Law', desc:'Divorce, custody, maintenance'},
    {id:3, icon:'🏢', name:'Corporate Law', desc:'Contracts, compliance, M&A'},
    {id:4, icon:'🏠', name:'Property Law', desc:'Disputes, titles, leases'},
    {id:5, icon:'🛒', name:'Consumer Law', desc:'Refunds, deficiency claims'},
    {id:6, icon:'💻', name:'Cyber Law', desc:'Fraud, data breach, IT Act'},
    {id:7, icon:'💰', name:'Tax Law', desc:'GST, income tax, notices'},
    {id:8, icon:'🌍', name:'Immigration Law', desc:'Visas, PR, deportation'},
  ],

  appointments:[
    {id:101, client:'Neha Mhatre', lawyer:'Arvind Deshmukh', service:'Contract drafting', date:'2026-08-10', fee:3500, status:'Confirmed'},
    {id:102, client:'Rohit Sawant', lawyer:'Radhika Kulkarni', service:'Custody consultation', date:'2026-08-13', fee:1200, status:'Pending'},
    {id:103, client:'Priya Nair', lawyer:'Sana Patel', service:'Data breach advisory', date:'2026-07-10', fee:1800, status:'Completed'},
    {id:104, client:'Kunal Bhatt', lawyer:'Arvind Deshmukh', service:'Dispute strategy session', date:'2026-07-22', fee:4000, status:'Completed'},
    {id:105, client:'Simran Kaur', lawyer:'Arvind Deshmukh', service:'Compliance consultation', date:'2026-08-05', fee:2000, status:'Cancelled'},
  ],

  payments:[
    {id:'TXN9001', client:'Neha Mhatre', lawyer:'Arvind Deshmukh', amount:3500, date:'10 Aug 2026', status:'Completed'},
    {id:'TXN9002', client:'Priya Nair', lawyer:'Sana Patel', amount:1800, date:'10 Jul 2026', status:'Completed'},
    {id:'TXN9003', client:'Kunal Bhatt', lawyer:'Arvind Deshmukh', amount:4000, date:'22 Jul 2026', status:'Refund requested'},
    {id:'TXN9004', client:'Simran Kaur', lawyer:'Arvind Deshmukh', amount:2000, date:'05 Aug 2026', status:'Refunded'},
  ],

  coupons:[
    {id:1, code:'FIRST200', discount:20, uses:500, used:214, status:'Active'},
    {id:2, code:'MONSOON10', discount:10, uses:1000, used:812, status:'Active'},
    {id:3, code:'WELCOME50', discount:50, uses:100, used:100, status:'Inactive'},
  ],

  reviews:[
    {id:1, client:'Priya Nair', lawyer:'Arvind Deshmukh', rating:5, text:'Clear, direct advice on our incorporation paperwork.', status:'Published'},
    {id:2, client:'Kunal Bhatt', lawyer:'Arvind Deshmukh', rating:5, text:'Helped us restructure a vendor contract quickly.', status:'Published'},
    {id:3, client:'Anonymous', lawyer:'Radhika Kulkarni', rating:1, text:'Contains a flagged complaint pending review.', status:'Flagged'},
  ],

  blog:[
    {id:1, title:'What the new Labour Codes mean for you', category:'Labour Law', date:'2 weeks ago', status:'Published'},
    {id:2, title:'RERA complaints: a step-by-step guide', category:'Property Law', date:'1 month ago', status:'Published'},
    {id:3, title:'Understanding the DPDP Act, 2023', category:'Cyber Law', date:'Draft', status:'Draft'},
  ],

  complaints:[
    {id:4021, title:'Refund not processed', from:'Kunal Bhatt', status:'Open'},
    {id:4018, title:'Lawyer no-show', from:'Simran Kaur', status:'In review'},
    {id:4009, title:'Duplicate charge', from:'Neha Mhatre', status:'Resolved'},
  ],
};

const $ = (id)=>document.getElementById(id);
let toastTimer, editingCatId=null, editingCouponId=null, editingBlogId=null;

const app = {

  init(){
    $('topbar-name').textContent = state.admin.name;
    document.querySelectorAll('.dnav-item').forEach(b=>b.addEventListener('click', ()=>app.goto(b.dataset.section)));
    this.renderAll();
  },
goto(section){
  // Highlight the selected sidebar button
  document.querySelectorAll('.dash-side .dnav-item').forEach(b => {
    b.classList.toggle('active', b.dataset.section === section);
  });

  // All dashboard sections
  [
    'overview',
    'approvals',
    'clients',
    'categories',
    'appointments',
    'payments',
    'coupons',
    'reviews',
    'blog',
    'complaints',
    'manage-web',
    'manage-client',
    'manage-lawyer'
  ].forEach(s => {
    const sectionElement = $('sec-' + s);

    if(sectionElement){
      sectionElement.style.display = (s === section) ? 'block' : 'none';
    }
  });

  // Scroll to top when changing page
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
},

  renderAll(){
    this.renderOverview();
    this.renderApprovals();
    this.renderClients();
    this.renderCategories();
    this.renderAdminAppointments();
    this.renderPayments();
    this.renderCoupons();
    this.renderReviews();
    this.renderBlog();
    this.renderComplaints();
    this.updateBadges();
  },

  updateBadges(){
    const pending = state.lawyers.filter(l=>l.status==='Pending').length;
    const openComplaints = state.complaints.filter(c=>c.status!=='Resolved').length;
    app.setBadge('approvals', pending);
    app.setBadge('complaints', openComplaints, true);
  },
  setBadge(section, count, red){
    const btn = document.querySelector(`.dnav-item[data-section="${section}"]`);
    let badge = btn.querySelector('.dnav-badge');
    if(count){
      if(!badge){ badge = document.createElement('span'); badge.className='dnav-badge'+(red?' red':''); btn.appendChild(badge); }
      badge.className = 'dnav-badge'+(red?' red':'');
      badge.textContent = count;
    } else if(badge){ badge.remove(); }
  },

  // ---------- Overview ----------
  renderOverview(){
    const pending = state.lawyers.filter(l=>l.status==='Pending').length;
    const totalLawyers = state.lawyers.filter(l=>l.status==='Approved').length + 2431;
    const totalClients = state.clients.length + 18199;
    const gross = state.payments.filter(p=>p.status==='Completed').reduce((s,p)=>s+p.amount,0);
    $('overview-sub').textContent = pending ? `${pending} lawyer${pending!==1?'s':''} waiting for verification review.` : 'All lawyer verifications are up to date.';
    $('metric-grid').innerHTML = `
      <div class="metric-card glass"><div class="metric-label">Total lawyers</div><div class="metric-value">${totalLawyers.toLocaleString('en-IN')}</div><div class="metric-delta">+34 this week</div></div>
      <div class="metric-card glass"><div class="metric-label">Total clients</div><div class="metric-value">${totalClients.toLocaleString('en-IN')}</div><div class="metric-delta">+512 this week</div></div>
      <div class="metric-card glass"><div class="metric-label">Gross bookings</div><div class="metric-value mono" style="font-size:22px;">₹${(gross/100000).toFixed(1)}L</div><div class="metric-delta muted">This month</div></div>
      <div class="metric-card glass"><div class="metric-label">Pending approvals</div><div class="metric-value">${pending}</div><div class="metric-delta ${pending?'down':''}">${pending?'Needs review':'All clear'}</div></div>
    `;
    const queue = state.lawyers.filter(l=>l.status==='Pending');
    $('overview-queue').innerHTML = queue.length ? `
      <table class="dtable"><thead><tr><th>Lawyer</th><th>Specialization</th><th>Bar reg. no.</th><th>Submitted</th><th>Status</th><th></th></tr></thead>
      <tbody>${queue.map(l=>app.lawyerRow(l)).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">⚖</div>No lawyers waiting for review.</div>`;

    const catCounts = state.categories.slice(0,5).map(c=>({name:c.name, count: state.appointments.filter(a=>a.service && a.service.toLowerCase().includes('') ).length}));
    const catValues = state.categories.slice(0,5).map(()=>Math.floor(Math.random()*40)+40);
    const maxc = Math.max(...catValues);
    $('admin-chart').innerHTML = state.categories.slice(0,5).map((c,i)=>`<div style="flex:1; display:flex; flex-direction:column; align-items:center;">
      <div class="mini-bar"><div class="fill" data-h="${Math.round((catValues[i]/maxc)*100)}"></div></div>
      <div class="mini-bar-label">${c.name.split(' ')[0]}</div></div>`).join('');
    setTimeout(()=>{ $('admin-chart').querySelectorAll('.fill').forEach(f=>{ f.style.height = f.dataset.h + '%'; }); }, 80);

    $('overview-complaints').innerHTML = state.complaints.slice(0,3).map(c=>{
      const pc = {Open:'pill-red','In review':'pill-amber',Resolved:'pill-green'}[c.status];
      return `<div class="fav-row"><div class="tavatar">⚑</div><div style="flex:1;"><div class="fname">${c.title}</div><div class="fspec">Ticket #${c.id} · ${c.status}</div></div><span class="pill ${pc}">${c.status}</span></div>`;
    }).join('');
  },

  // ---------- Lawyer approvals ----------
  lawyerRow(l){
    const pc = {Pending:'pill-amber', Approved:'pill-green', Rejected:'pill-red'}[l.status];
    let actions = '';
    if(l.status==='Pending'){
      actions = `<button class="icon-btn" title="Approve" onclick="app.setLawyerStatus(${l.id},'Approved')">✓</button><button class="icon-btn" title="Reject" onclick="app.setLawyerStatus(${l.id},'Rejected')">✕</button>`;
    } else if(l.status==='Rejected'){
      actions = `<button class="icon-btn" title="Re-review" onclick="app.setLawyerStatus(${l.id},'Pending')">↻</button>`;
    } else {
      actions = `<button class="icon-btn" title="Suspend" onclick="app.setLawyerStatus(${l.id},'Rejected')">⊘</button>`;
    }
    return `<tr><td><div class="tname"><div class="tavatar">${l.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>${l.name}</div></td><td>${l.spec}</td><td class="mono">${l.bar}</td><td>${l.submitted}</td><td><span class="pill ${pc}">${l.status}</span></td><td class="row-actions">${actions}</td></tr>`;
  },

  renderApprovals(){
    const q = ($('approvals-search') && $('approvals-search').value || '').toLowerCase();
    const rows = state.lawyers.filter(l=>l.name.toLowerCase().includes(q) || l.bar.toLowerCase().includes(q));
    $('approvals-table').innerHTML = rows.length ? `
      <table class="dtable"><thead><tr><th>Lawyer</th><th>Specialization</th><th>Bar reg. no.</th><th>Submitted</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows.map(l=>app.lawyerRow(l)).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">⚖</div>No lawyers match your search.</div>`;
  },

  setLawyerStatus(id, status){
    const l = state.lawyers.find(x=>x.id===id); if(!l) return;
    l.status = status;
    app.renderAll();
    app.toast(`${l.name} marked ${status.toLowerCase()}`);
  },

  // ---------- Clients ----------
  renderClients(){
    const q = ($('clients-search') && $('clients-search').value || '').toLowerCase();
    const rows = state.clients.filter(c=>c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    $('clients-table').innerHTML = rows.length ? `
      <table class="dtable"><thead><tr><th>Client</th><th>Email</th><th>City</th><th>Joined</th><th>Bookings</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows.map(c=>`
        <tr><td><div class="tname"><div class="tavatar">${c.name.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>${c.name}</div></td><td>${c.email}</td><td>${c.city}</td><td>${c.joined}</td><td>${c.bookings}</td><td><span class="pill ${c.status==='Active'?'pill-green':'pill-red'}">${c.status}</span></td>
        <td class="row-actions"><button class="icon-btn" title="${c.status==='Active'?'Suspend':'Reactivate'}" onclick="app.toggleClientStatus(${c.id})">${c.status==='Active'?'⊘':'↻'}</button><button class="icon-btn" title="Delete" onclick="app.deleteClient(${c.id})">✕</button></td></tr>
      `).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">☺</div>No clients match your search.</div>`;
  },

  toggleClientStatus(id){
    const c = state.clients.find(x=>x.id===id); if(!c) return;
    c.status = c.status==='Active' ? 'Suspended' : 'Active';
    app.renderClients();
    app.toast(`${c.name} ${c.status==='Active'?'reactivated':'suspended'}`);
  },

  deleteClient(id){
    const c = state.clients.find(x=>x.id===id); if(!c) return;
    if(!confirm(`Delete ${c.name}'s account? This cannot be undone.`)) return;
    state.clients = state.clients.filter(x=>x.id!==id);
    app.renderClients();
    app.toast('Client account deleted');
  },

  // ---------- Categories ----------
  renderCategories(){
    $('categories-table').innerHTML = state.categories.length ? `
      <table class="dtable"><thead><tr><th>Icon</th><th>Category</th><th>Description</th><th></th></tr></thead>
      <tbody>${state.categories.map(c=>`
        <tr><td style="font-size:18px;">${c.icon}</td><td>${c.name}</td><td style="color:var(--text-secondary);">${c.desc}</td>
        <td class="row-actions"><button class="icon-btn" title="Edit" onclick="app.openCategoryModal(${c.id})">✎</button><button class="icon-btn" title="Delete" onclick="app.deleteCategory(${c.id})">✕</button></td></tr>
      `).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">§</div>No categories yet.</div>`;
  },

  openCategoryModal(id){
    editingCatId = id || null;
    if(id){
      const c = state.categories.find(x=>x.id===id);
      $('category-modal-title').textContent = 'Edit category';
      $('cat-icon').value = c.icon; $('cat-name').value = c.name; $('cat-desc').value = c.desc;
    } else {
      $('category-modal-title').textContent = 'Add category';
      $('cat-icon').value=''; $('cat-name').value=''; $('cat-desc').value='';
    }
    $('category-modal').classList.add('active');
  },

  saveCategory(){
    const icon = $('cat-icon').value.trim() || '§';
    const name = $('cat-name').value.trim();
    const desc = $('cat-desc').value.trim();
    if(!name){ app.toast('Please enter a category name'); return; }
    if(editingCatId){
      Object.assign(state.categories.find(x=>x.id===editingCatId), {icon, name, desc});
      app.toast('Category updated');
    } else {
      state.categories.push({id: state.nextCatId++, icon, name, desc});
      app.toast('Category added');
    }
    app.closeModal('category-modal');
    app.renderCategories();
  },

  deleteCategory(id){
    if(!confirm('Delete this category?')) return;
    state.categories = state.categories.filter(x=>x.id!==id);
    app.renderCategories();
    app.toast('Category deleted');
  },

  // ---------- Appointments ----------
  renderAdminAppointments(){
    const q = ($('appts-search') && $('appts-search').value || '').toLowerCase();
    const rows = state.appointments.filter(a=>a.client.toLowerCase().includes(q) || a.lawyer.toLowerCase().includes(q)).slice().sort((a,b)=>b.date.localeCompare(a.date));
    $('admin-appts-table').innerHTML = rows.length ? `
      <table class="dtable"><thead><tr><th>Client</th><th>Lawyer</th><th>Service</th><th>Date</th><th>Fee</th><th>Status</th><th></th></tr></thead>
      <tbody>${rows.map(a=>{
        const pc = {Confirmed:'pill-green', Pending:'pill-amber', Completed:'pill-gray', Cancelled:'pill-red'}[a.status];
        return `<tr><td>${a.client}</td><td>${a.lawyer}</td><td>${a.service}</td><td>${a.date}</td><td class="mono">₹${a.fee.toLocaleString('en-IN')}</td><td><span class="pill ${pc}">${a.status}</span></td>
        <td class="row-actions">${a.status!=='Cancelled' && a.status!=='Completed' ? `<button class="icon-btn" title="Cancel booking" onclick="app.cancelAdminAppt(${a.id})">✕</button>` : ''}</td></tr>`;
      }).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">☰</div>No appointments match your search.</div>`;
  },

  cancelAdminAppt(id){
    const a = state.appointments.find(x=>x.id===id); if(!a) return;
    if(!confirm(`Cancel this booking between ${a.client} and ${a.lawyer}?`)) return;
    a.status = 'Cancelled';
    app.renderAdminAppointments();
    app.toast('Booking cancelled');
  },

  // ---------- Payments ----------
  renderPayments(){
    const gross = state.payments.filter(p=>p.status==='Completed').reduce((s,p)=>s+p.amount,0);
    const refunded = state.payments.filter(p=>p.status==='Refunded').reduce((s,p)=>s+p.amount,0);
    const pendingRefunds = state.payments.filter(p=>p.status==='Refund requested').length;
    $('pay-metrics').innerHTML = `
      <div class="metric-card glass"><div class="metric-label">Gross revenue</div><div class="metric-value mono" style="font-size:22px;">₹${gross.toLocaleString('en-IN')}</div><div class="metric-delta muted">Completed transactions</div></div>
      <div class="metric-card glass"><div class="metric-label">Refunded</div><div class="metric-value mono" style="font-size:22px;">₹${refunded.toLocaleString('en-IN')}</div><div class="metric-delta muted">Total issued</div></div>
      <div class="metric-card glass"><div class="metric-label">Pending refund requests</div><div class="metric-value">${pendingRefunds}</div><div class="metric-delta ${pendingRefunds?'down':''}">${pendingRefunds?'Needs action':'All clear'}</div></div>
    `;
    $('payments-table').innerHTML = `
      <table class="dtable"><thead><tr><th>Txn ID</th><th>Client</th><th>Lawyer</th><th>Amount</th><th>Date</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.payments.map(p=>{
        const pc = {Completed:'pill-green','Refund requested':'pill-amber',Refunded:'pill-gray'}[p.status];
        return `<tr><td class="mono">${p.id}</td><td>${p.client}</td><td>${p.lawyer}</td><td class="mono">₹${p.amount.toLocaleString('en-IN')}</td><td>${p.date}</td><td><span class="pill ${pc}">${p.status}</span></td>
        <td class="row-actions">${p.status==='Refund requested' ? `<button class="icon-btn" title="Approve refund" onclick="app.processRefund('${p.id}')">✓</button>` : ''}</td></tr>`;
      }).join('')}</tbody></table>
    `;
  },

  processRefund(id){
    const p = state.payments.find(x=>x.id===id); if(!p) return;
    if(!confirm(`Refund ₹${p.amount.toLocaleString('en-IN')} to ${p.client}?`)) return;
    p.status = 'Refunded';
    app.renderPayments();
    app.toast('Refund processed');
  },

  // ---------- Coupons ----------
  renderCoupons(){
    $('coupons-table').innerHTML = state.coupons.length ? `
      <table class="dtable"><thead><tr><th>Code</th><th>Discount</th><th>Usage</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.coupons.map(c=>`
        <tr><td class="mono">${c.code}</td><td>${c.discount}%</td><td>${c.used} / ${c.uses}</td><td><span class="pill ${c.status==='Active'?'pill-green':'pill-gray'}">${c.status}</span></td>
        <td class="row-actions"><button class="icon-btn" title="Edit" onclick="app.openCouponModal(${c.id})">✎</button><button class="icon-btn" title="${c.status==='Active'?'Deactivate':'Activate'}" onclick="app.toggleCoupon(${c.id})">${c.status==='Active'?'⊘':'⊙'}</button><button class="icon-btn" title="Delete" onclick="app.deleteCoupon(${c.id})">✕</button></td></tr>
      `).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">%</div>No coupons yet.</div>`;
  },

  openCouponModal(id){
    editingCouponId = id || null;
    if(id){
      const c = state.coupons.find(x=>x.id===id);
      $('coupon-modal-title').textContent = 'Edit coupon';
      $('cp-code').value = c.code; $('cp-discount').value = c.discount; $('cp-uses').value = c.uses; $('cp-status').value = c.status;
    } else {
      $('coupon-modal-title').textContent = 'Add coupon';
      $('cp-code').value=''; $('cp-discount').value=''; $('cp-uses').value=''; $('cp-status').value='Active';
    }
    $('coupon-modal').classList.add('active');
  },

  saveCoupon(){
    const code = $('cp-code').value.trim().toUpperCase();
    const discount = +$('cp-discount').value;
    const uses = +$('cp-uses').value;
    const status = $('cp-status').value;
    if(!code || !discount){ app.toast('Please enter a code and discount'); return; }
    if(editingCouponId){
      const c = state.coupons.find(x=>x.id===editingCouponId);
      Object.assign(c, {code, discount, uses, status});
      app.toast('Coupon updated');
    } else {
      state.coupons.unshift({id: state.nextCouponId++, code, discount, uses, used:0, status});
      app.toast('Coupon added');
    }
    app.closeModal('coupon-modal');
    app.renderCoupons();
  },

  toggleCoupon(id){
    const c = state.coupons.find(x=>x.id===id); if(!c) return;
    c.status = c.status==='Active' ? 'Inactive' : 'Active';
    app.renderCoupons();
    app.toast(`Coupon ${c.status.toLowerCase()}`);
  },

  deleteCoupon(id){
    if(!confirm('Delete this coupon?')) return;
    state.coupons = state.coupons.filter(x=>x.id!==id);
    app.renderCoupons();
    app.toast('Coupon deleted');
  },

  // ---------- Reviews ----------
  renderReviews(){
    $('admin-reviews-list').innerHTML = state.reviews.length ? state.reviews.map(r=>{
      const pc = {Published:'pill-green', Flagged:'pill-red', Hidden:'pill-gray'}[r.status];
      return `<div class="fav-row" style="align-items:flex-start;"><div class="tavatar">${r.client.split(' ').map(x=>x[0]).slice(0,2).join('')}</div>
        <div style="flex:1;"><div class="fname">${r.client} → ${r.lawyer} <span style="color:var(--gold-light); font-weight:600;">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div>
        <div class="fspec" style="margin-top:4px; color:var(--text-secondary);">${r.text}</div></div>
        <span class="pill ${pc}">${r.status}</span>
        <button class="icon-btn" title="${r.status==='Hidden'?'Unhide':'Hide'}" onclick="app.toggleReviewVisibility(${r.id})">${r.status==='Hidden'?'⊙':'⊘'}</button>
        <button class="icon-btn" title="Delete" onclick="app.deleteReview(${r.id})">✕</button></div>`;
    }).join('') : `<div class="empty-state"><div class="ei">★</div>No reviews to moderate.</div>`;
  },

  toggleReviewVisibility(id){
    const r = state.reviews.find(x=>x.id===id); if(!r) return;
    r.status = r.status==='Hidden' ? 'Published' : 'Hidden';
    app.renderReviews();
    app.toast(`Review ${r.status==='Hidden'?'hidden':'restored'}`);
  },

  deleteReview(id){
    if(!confirm('Delete this review permanently?')) return;
    state.reviews = state.reviews.filter(x=>x.id!==id);
    app.renderReviews();
    app.toast('Review deleted');
  },

  // ---------- Blog ----------
  renderBlog(){
    $('blog-table').innerHTML = state.blog.length ? `
      <table class="dtable"><thead><tr><th>Title</th><th>Category</th><th>Date</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.blog.map(b=>`
        <tr><td>${b.title}</td><td>${b.category}</td><td>${b.date}</td><td><span class="pill ${b.status==='Published'?'pill-green':'pill-amber'}">${b.status}</span></td>
        <td class="row-actions"><button class="icon-btn" title="Edit" onclick="app.openBlogModal(${b.id})">✎</button><button class="icon-btn" title="${b.status==='Published'?'Unpublish':'Publish'}" onclick="app.toggleBlogStatus(${b.id})">${b.status==='Published'?'⊘':'⊙'}</button><button class="icon-btn" title="Delete" onclick="app.deleteBlog(${b.id})">✕</button></td></tr>
      `).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">✎</div>No blog posts yet.</div>`;
  },

  openBlogModal(id){
    editingBlogId = id || null;
    if(id){
      const b = state.blog.find(x=>x.id===id);
      $('blog-modal-title').textContent = 'Edit post';
      $('bl-title').value = b.title; $('bl-category').value = b.category; $('bl-status').value = b.status;
    } else {
      $('blog-modal-title').textContent = 'New post';
      $('bl-title').value=''; $('bl-category').value=''; $('bl-status').value='Published';
    }
    $('blog-modal').classList.add('active');
  },

  saveBlog(){
    const title = $('bl-title').value.trim();
    const category = $('bl-category').value.trim();
    const status = $('bl-status').value;
    if(!title){ app.toast('Please enter a title'); return; }
    if(editingBlogId){
      const b = state.blog.find(x=>x.id===editingBlogId);
      Object.assign(b, {title, category, status});
      app.toast('Post updated');
    } else {
      state.blog.unshift({id: state.nextBlogId++, title, category, date:'Just now', status});
      app.toast('Post created');
    }
    app.closeModal('blog-modal');
    app.renderBlog();
  },

  toggleBlogStatus(id){
    const b = state.blog.find(x=>x.id===id); if(!b) return;
    b.status = b.status==='Published' ? 'Draft' : 'Published';
    app.renderBlog();
    app.toast(`Post ${b.status==='Published'?'published':'unpublished'}`);
  },

  deleteBlog(id){
    if(!confirm('Delete this post?')) return;
    state.blog = state.blog.filter(x=>x.id!==id);
    app.renderBlog();
    app.toast('Post deleted');
  },

  // ---------- Complaints ----------
  renderComplaints(){
    $('complaints-table').innerHTML = state.complaints.length ? `
      <table class="dtable"><thead><tr><th>Ticket</th><th>Issue</th><th>Raised by</th><th>Status</th><th></th></tr></thead>
      <tbody>${state.complaints.map(c=>{
        const pc = {Open:'pill-red','In review':'pill-amber',Resolved:'pill-green'}[c.status];
        return `<tr><td class="mono">#${c.id}</td><td>${c.title}</td><td>${c.from}</td><td><span class="pill ${pc}">${c.status}</span></td>
        <td class="row-actions">
          ${c.status!=='In review' ? `<button class="icon-btn" title="Mark in review" onclick="app.setComplaintStatus(${c.id},'In review')">◔</button>` : ''}
          ${c.status!=='Resolved' ? `<button class="icon-btn" title="Mark resolved" onclick="app.setComplaintStatus(${c.id},'Resolved')">✓</button>` : ''}
        </td></tr>`;
      }).join('')}</tbody></table>
    ` : `<div class="empty-state"><div class="ei">⚑</div>No open complaints.</div>`;
  },

  setComplaintStatus(id, status){
    const c = state.complaints.find(x=>x.id===id); if(!c) return;
    c.status = status;
    app.renderAll();
    app.toast(`Ticket #${c.id} marked ${status.toLowerCase()}`);
  },

  // ---------- Utils ----------
  closeModal(id){ $(id).classList.remove('active'); },
  toast(msg){ const t=$('toast'); t.textContent=msg; t.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>t.classList.remove('show'),2600); },
};

document.querySelectorAll('.modal-overlay').forEach(m=>m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('active'); }));

app.init();



