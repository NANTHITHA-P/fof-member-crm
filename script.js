const STORAGE_KEY="fof_crm_members_v1";
const OWNERS=["Asha Menon","Rahul Sharma","Kavya Iyer","Arjun Nair"];

const demoMembers=[
{id:1,name:"Ananya Rao",role:"Finance Manager",company:"Aster Labs",email:"ananya.rao@example.com",location:"Bengaluru",owner:"Asha Menon",joined:"2026-08-12",lastActivity:"2026-08-17",status:"Highly Active",nextAction:"Invite to FP&A workflow discussion",activities:[["Comment","Shared an FP&A forecasting workflow","2026-08-17"],["Post","Asked about rolling forecasts","2026-08-16"],["Like","Engaged with finance automation post","2026-08-15"]]},
{id:2,name:"Rohan Mehta",role:"Treasury Manager",company:"Northstar Foods",email:"rohan.mehta@example.com",location:"Mumbai",owner:"Rahul Sharma",joined:"2026-08-10",lastActivity:"2026-08-16",status:"Highly Active",nextAction:"Invite to Treasury peer discussion",activities:[["Post","Discussed FX risk controls","2026-08-16"],["Comment","Replied to cash forecasting thread","2026-08-15"],["Like","Liked treasury workflow post","2026-08-14"]]},
{id:3,name:"Priya Nair",role:"FP&A Analyst",company:"Orbit Mobility",email:"priya.nair@example.com",location:"Chennai",owner:"Kavya Iyer",joined:"2026-08-14",lastActivity:"2026-08-17",status:"Active",nextAction:"Ask for feedback on onboarding",activities:[["Comment","Commented on budgeting discussion","2026-08-17"],["Login","Viewed resource library","2026-08-15"]]},
{id:4,name:"Karthik Iyer",role:"Controller",company:"BluePeak Systems",email:"karthik.iyer@example.com",location:"Pune",owner:"Arjun Nair",joined:"2026-08-08",lastActivity:"2026-08-15",status:"Active",nextAction:"Share controls checklist",activities:[["Post","Shared month-end close checklist","2026-08-15"],["Comment","Answered AP controls question","2026-08-13"]]},
{id:5,name:"Meera Shah",role:"Finance Transformation Lead",company:"Crescent Retail",email:"meera.shah@example.com",location:"Ahmedabad",owner:"Asha Menon",joined:"2026-08-05",lastActivity:"2026-08-17",status:"Highly Active",nextAction:"Invite to Tools & Systems discussion",activities:[["Post","Discussed ERP implementation lessons","2026-08-17"],["Comment","Shared dashboard automation tip","2026-08-16"],["Comment","Answered AI controls question","2026-08-15"]]},
{id:6,name:"Arvind Krishnan",role:"Accounts Receivable Lead",company:"GreenGrid Energy",email:"arvind.k@example.com",location:"Hyderabad",owner:"Rahul Sharma",joined:"2026-08-11",lastActivity:"2026-08-13",status:"Active",nextAction:"Invite to collections workflow thread",activities:[["Like","Engaged with collections post","2026-08-13"],["Comment","Shared DSO improvement idea","2026-08-12"]]},
{id:7,name:"Neha Kapoor",role:"Finance Business Partner",company:"Vertex Health",email:"neha.k@example.com",location:"Delhi",owner:"Kavya Iyer",joined:"2026-08-02",lastActivity:"2026-08-07",status:"At Risk",nextAction:"Send re-engagement note",activities:[["Login","Viewed community","2026-08-07"],["Like","Liked career discussion","2026-08-04"]]},
{id:8,name:"Vivek Menon",role:"Senior Accountant",company:"HarborWorks",email:"vivek.m@example.com",location:"Kochi",owner:"Arjun Nair",joined:"2026-07-20",lastActivity:"2026-07-29",status:"Dormant",nextAction:"Re-engagement check-in",activities:[["Login","Last visited community","2026-07-29"]]},
{id:9,name:"Divya Srinivasan",role:"Tax Manager",company:"Summit Services",email:"divya.s@example.com",location:"Chennai",owner:"Asha Menon",joined:"2026-08-15",lastActivity:"2026-08-15",status:"Newly Joined",nextAction:"Complete welcome onboarding",activities:[["Join","Joined the community","2026-08-15"]]},
{id:10,name:"Aditya Verma",role:"Finance Operations Lead",company:"CloudNest",email:"aditya.v@example.com",location:"Gurugram",owner:"Rahul Sharma",joined:"2026-08-01",lastActivity:"2026-08-14",status:"Active",nextAction:"Invite to Finance Workflows",activities:[["Comment","Discussed AP approval flow","2026-08-14"],["Login","Visited workflow library","2026-08-12"]]},
{id:11,name:"Shreya Bose",role:"Commercial Finance Manager",company:"Nova Consumer",email:"shreya.b@example.com",location:"Kolkata",owner:"Kavya Iyer",joined:"2026-07-28",lastActivity:"2026-08-12",status:"Active",nextAction:"Ask for a community post",activities:[["Post","Shared pricing analysis framework","2026-08-12"],["Comment","Answered margin question","2026-08-10"]]},
{id:12,name:"Nitin Joshi",role:"CFO",company:"AxisForge",email:"nitin.j@example.com",location:"Mumbai",owner:"Arjun Nair",joined:"2026-07-18",lastActivity:"2026-08-03",status:"At Risk",nextAction:"Offer a relevant CFO peer discussion",activities:[["Comment","Joined CFO leadership discussion","2026-08-03"],["Login","Visited community","2026-08-01"]]},
{id:13,name:"Lakshmi Prasad",role:"FP&A Manager",company:"Brightline Media",email:"lakshmi.p@example.com",location:"Bengaluru",owner:"Asha Menon",joined:"2026-08-09",lastActivity:"2026-08-16",status:"Highly Active",nextAction:"Invite to FP&A benchmark discussion",activities:[["Post","Shared scenario planning approach","2026-08-16"],["Comment","Discussed forecast accuracy","2026-08-15"],["Like","Engaged with benchmarking post","2026-08-14"]]},
{id:14,name:"Sameer Khan",role:"Procure-to-Pay Lead",company:"TerraBuild",email:"sameer.k@example.com",location:"Pune",owner:"Rahul Sharma",joined:"2026-08-06",lastActivity:"2026-08-10",status:"Active",nextAction:"Share AP workflow resource",activities:[["Comment","Answered invoice matching question","2026-08-10"],["Login","Viewed AP resources","2026-08-09"]]},
{id:15,name:"Harini Kumar",role:"Finance Analyst",company:"PixelWave",email:"harini.k@example.com",location:"Coimbatore",owner:"Kavya Iyer",joined:"2026-08-16",lastActivity:"2026-08-16",status:"Newly Joined",nextAction:"Send welcome checklist",activities:[["Join","Joined the community","2026-08-16"]]}
];

let members=loadMembers();
let currentView="dashboard";
let selectedMemberId=null;

function loadMembers(){const raw=localStorage.getItem(STORAGE_KEY); return raw?JSON.parse(raw):structuredClone(demoMembers)}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(members))}
function esc(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function statusClass(s){return s==="Highly Active"?"high":s==="Active"?"active":s==="Newly Joined"?"new":s==="At Risk"?"risk":"dormant"}
function daysSince(date){return Math.max(0,Math.floor((new Date("2026-08-17")-new Date(date))/(1000*60*60*24)))}
function statusBadge(s){return `<span class="badge ${statusClass(s)}">${esc(s)}</span>`}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
function setTitle(title){document.getElementById("pageTitle").textContent=title}

function nav(){
 document.querySelectorAll(".nav-btn").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));
 const titles={dashboard:"Community Overview",members:"Member Directory",new:"New Members",active:"Highly Active Members",risk:"At Risk / Dormant",help:"Help & Rules"};
 setTitle(titles[currentView]);
 render();
}
document.querySelectorAll(".nav-btn").forEach(b=>b.onclick=()=>{currentView=b.dataset.view;nav()});

function stats(){
 const count=s=>members.filter(m=>m.status===s).length;
 return `<div class="stats">
 <div class="stat"><div class="label">Total members</div><div class="value">${members.length}</div><div class="sub">Fictional demo records</div></div>
 <div class="stat"><div class="label">New members</div><div class="value">${count("Newly Joined")}</div><div class="sub">Recently joined</div></div>
 <div class="stat"><div class="label">Active</div><div class="value">${count("Active")}</div><div class="sub">Healthy engagement</div></div>
 <div class="stat"><div class="label">Highly active</div><div class="value">${count("Highly Active")}</div><div class="sub">Strong contributors</div></div>
 <div class="stat"><div class="label">At risk / dormant</div><div class="value">${count("At Risk")+count("Dormant")}</div><div class="sub">Needs attention</div></div>
 </div>`
}

function memberRows(list){
 if(!list.length)return `<div class="empty">No members match the current filters.</div>`;
 return `<div class="table-wrap"><table class="table"><thead><tr><th>Member</th><th>Company</th><th>Status</th><th>Last activity</th><th>Owner</th><th>Next action</th><th></th></tr></thead><tbody>
 ${list.map(m=>`<tr>
 <td><div class="member-name">${esc(m.name)}</div><div class="member-role">${esc(m.role)}</div></td>
 <td>${esc(m.company)}<div class="member-role">${esc(m.location)}</div></td>
 <td>${statusBadge(m.status)}</td><td>${esc(m.lastActivity)}</td><td>${esc(m.owner)}</td><td>${esc(m.nextAction||"—")}</td>
 <td><button class="btn small secondary" onclick="viewMember(${m.id})">View</button></td>
 </tr>`).join("")}</tbody></table></div>`
}

function dashboard(){
 const recent=[...members].sort((a,b)=>b.lastActivity.localeCompare(a.lastActivity)).slice(0,7);
 const high=members.filter(m=>m.status==="Highly Active");
 const risk=members.filter(m=>m.status==="At Risk"||m.status==="Dormant");
 return stats()+`<div class="grid2">
 <div class="card"><div class="card-head"><h2>Recent member activity</h2><button class="link-btn" onclick="currentView='members';nav()">View all members</button></div>${memberRows(recent)}</div>
 <div class="card"><div class="card-head"><h2>Engagement health</h2><span class="muted">Current snapshot</span></div>
 ${["Highly Active","Active","Newly Joined","At Risk","Dormant"].map(s=>{let n=members.filter(m=>m.status===s).length;let pct=Math.round(n/members.length*100);return `<div style="margin:13px 0"><div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:5px"><span>${s}</span><strong>${n}</strong></div><div class="progress"><span style="width:${pct}%"></span></div></div>`}).join("")}
 <div class="ai-box" style="margin-top:18px"><div class="ai-label">AI-assisted insight · simulated</div><h3>${risk.length} member(s) need attention</h3><p>Based on the demo engagement rules, prioritise members with long gaps since their last activity and recommend a human-reviewed re-engagement action.</p></div>
 </div></div>
 <div class="card" style="margin-top:18px"><div class="card-head"><h2>Highly active members</h2><span class="muted">${high.length} members</span></div>${memberRows(high)}</div>`
}

function directory(filter=null){
 let list=filter?members.filter(m=>filter.includes(m.status)):members;
 return stats()+`<div class="card"><div class="toolbar"><div class="toolbar-left"><input id="search" placeholder="Search name, role, company or email..." oninput="applySearch()"><select id="statusFilter" onchange="applySearch()"><option value="">All statuses</option><option>Newly Joined</option><option>Active</option><option>Highly Active</option><option>At Risk</option><option>Dormant</option></select><select id="ownerFilter" onchange="applySearch()"><option value="">All owners</option>${OWNERS.map(o=>`<option>${o}</option>`).join("")}</select></div><button class="btn primary" onclick="openAdd()">+ Add Member</button></div><div id="memberTable">${memberRows(list)}</div></div>`
}
function applySearch(){
 let q=(document.getElementById("search")?.value||"").toLowerCase(), st=document.getElementById("statusFilter")?.value||"", ow=document.getElementById("ownerFilter")?.value||"";
 let list=members.filter(m=>(!q||[m.name,m.role,m.company,m.email,m.location].join(" ").toLowerCase().includes(q))&&(!st||m.status===st)&&(!ow||m.owner===ow));
 document.getElementById("memberTable").innerHTML=memberRows(list);
}

function help(){
 return stats()+`<div class="help-grid">
 <div class="help-card"><h3>Status rules</h3><ul>
 <li><strong>Newly Joined:</strong> joined within the recent onboarding window and has limited activity.</li>
 <li><strong>Active:</strong> recent engagement with at least one meaningful activity.</li>
 <li><strong>Highly Active:</strong> frequent engagement such as posts/comments/likes across recent days.</li>
 <li><strong>At Risk:</strong> engagement is weakening or the member has a noticeable activity gap.</li>
 <li><strong>Dormant:</strong> long activity gap and no recent meaningful engagement.</li></ul></div>
 <div class="help-card"><h3>AI-assisted next action</h3><p>The CRM includes a lightweight <strong>simulated AI recommendation</strong>. It looks at status, recent activity and the member's role to suggest a next action such as a welcome message, peer discussion invitation, resource sharing or re-engagement.</p><p><strong>Human review:</strong> the recommendation is only a decision aid. An owner should review it and can edit the next action before any outreach.</p></div>
 <div class="help-card"><h3>Data & safeguards</h3><ul><li>All member records in this demo are fictional.</li><li>No real professional is contacted from this application.</li><li>Commercial intent is not inferred from community activity.</li><li>AI output is not treated as an automatic decision.</li><li>Data is stored in browser LocalStorage for this prototype.</li></ul></div>
 <div class="help-card"><h3>Testing checklist</h3><ul><li>Add and edit a member.</li><li>Search and filter the directory.</li><li>Open a member profile and add activity.</li><li>Generate an AI-assisted next action.</li><li>Check New, Highly Active and At Risk/Dormant views.</li><li>Reset Demo Data to restore the initial 15 records.</li></ul></div>
 </div>`
}

function render(){
 const app=document.getElementById("app");
 if(currentView==="dashboard")app.innerHTML=dashboard();
 else if(currentView==="members")app.innerHTML=directory();
 else if(currentView==="new")app.innerHTML=directory(["Newly Joined"]);
 else if(currentView==="active")app.innerHTML=directory(["Highly Active"]);
 else if(currentView==="risk")app.innerHTML=directory(["At Risk","Dormant"]);
 else app.innerHTML=help();
}

function openAdd(){
 document.getElementById("memberForm").reset();
 document.getElementById("memberId").value="";
 document.getElementById("memberModalTitle").textContent="Add Member";
 document.getElementById("owner").innerHTML=OWNERS.map(o=>`<option>${o}</option>`).join("");
 document.getElementById("joined").value="2026-08-17";
 document.getElementById("lastActivity").value="2026-08-17";
 document.getElementById("memberModal").classList.add("show");
}
function openEdit(id){
 const m=members.find(x=>x.id===id); if(!m)return;
 document.getElementById("memberModalTitle").textContent="Edit Member";
 document.getElementById("memberId").value=m.id;
 for(const k of ["name","role","company","email","location","joined","lastActivity","nextAction","status"])document.getElementById(k).value=m[k]||"";
 document.getElementById("owner").innerHTML=OWNERS.map(o=>`<option ${o===m.owner?"selected":""}>${o}</option>`).join("");
 document.getElementById("memberModal").classList.add("show");
}
document.getElementById("memberForm").onsubmit=e=>{
 e.preventDefault();
 const id=document.getElementById("memberId").value;
 const data={name:name.value.trim(),role:role.value.trim(),company:company.value.trim(),email:email.value.trim(),location:location.value.trim(),owner:owner.value,joined:joined.value,lastActivity:lastActivity.value,nextAction:nextAction.value.trim(),status:status.value};
 if(id){const m=members.find(x=>x.id==id);Object.assign(m,data);toast("Member updated");}
 else{const newId=Math.max(0,...members.map(m=>m.id))+1;members.push({id:newId,...data,activities:[["Join","Member added to CRM",new Date().toISOString().slice(0,10)]]});toast("Member added");}
 save();document.getElementById("memberModal").classList.remove("show");render();
};

function aiRecommendation(m){
 const gap=daysSince(m.lastActivity);
 if(m.status==="Newly Joined")return "Send a welcome/onboarding message and invite the member to introduce themselves.";
 if(m.status==="Highly Active")return `Invite ${m.name} to contribute a practical post or peer discussion in a relevant finance space.`;
 if(m.status==="At Risk")return `Send a light re-engagement note and offer one relevant finance discussion or resource.`;
 if(m.status==="Dormant")return "Review whether a new professional signal exists; if not, pause outreach rather than repeatedly following up.";
 if(m.role.toLowerCase().includes("treasury"))return "Invite the member to a Treasury or cash-management peer discussion.";
 if(m.role.toLowerCase().includes("fp&a"))return "Invite the member to an FP&A, forecasting or planning workflow discussion.";
 if(gap<=3)return "Thank the member for recent participation and suggest one relevant peer discussion.";
 return "Share one relevant community resource and ask an open-ended finance question.";
}
function viewMember(id){
 selectedMemberId=id;const m=members.find(x=>x.id===id);if(!m)return;
 document.getElementById("detailName").textContent=m.name;
 document.getElementById("detailSub").textContent=`${m.role} · ${m.company}`;
 document.getElementById("detailBody").innerHTML=`<div class="detail-grid">
 <div class="detail-box"><span>Status</span><strong>${statusBadge(m.status)}</strong></div>
 <div class="detail-box"><span>Owner</span><strong>${esc(m.owner)}</strong></div>
 <div class="detail-box"><span>Last activity</span><strong>${esc(m.lastActivity)}</strong></div>
 <div class="detail-box"><span>Email</span><strong>${esc(m.email)}</strong></div>
 <div class="detail-box"><span>Location</span><strong>${esc(m.location)}</strong></div>
 <div class="detail-box"><span>Next action</span><strong>${esc(m.nextAction||"—")}</strong></div></div>
 <div class="ai-box"><div class="ai-label">AI-assisted recommendation · simulated</div><h3>Suggested next action</h3><p>${esc(aiRecommendation(m))}</p><div style="margin-top:10px"><button class="btn small secondary" onclick="applyAI(${m.id})">Use as next action</button> <button class="btn small secondary" onclick="openEdit(${m.id})">Edit member</button></div></div>
 <div class="section-title">Activity history</div>
 <div class="activity-list">${(m.activities||[]).slice().reverse().map(a=>`<div class="activity-item"><strong>${esc(a[0])}</strong><p>${esc(a[1])}</p><div class="activity-meta">${esc(a[2])}</div></div>`).join("")||'<div class="empty">No activity recorded.</div>'}</div>
 <div class="section-title">Add activity</div>
 <div class="form-grid"><label>Activity type<select id="actType"><option>Comment</option><option>Post</option><option>Like</option><option>Login</option><option>Message</option><option>Meeting</option><option>Other</option></select></label><label>Date<input id="actDate" type="date" value="2026-08-17"></label><label style="grid-column:1/-1">Notes<input id="actNotes" placeholder="Describe the member activity"></label></div>
 <div class="form-actions"><button class="btn primary" onclick="addActivity()">Add Activity</button></div>`;
 document.getElementById("detailModal").classList.add("show");
}
function applyAI(id){
 const m=members.find(x=>x.id===id);m.nextAction=aiRecommendation(m);save();viewMember(id);toast("AI recommendation applied — human review required");
}
function addActivity(){
 const m=members.find(x=>x.id===selectedMemberId);if(!m)return;
 const type=document.getElementById("actType").value,date=document.getElementById("actDate").value,notes=document.getElementById("actNotes").value.trim();
 if(!notes){toast("Add activity notes first");return}
 m.activities=m.activities||[];m.activities.push([type,notes,date]);m.lastActivity=date;
 // Lightweight deterministic status update for demo
 const meaningful=m.activities.filter(a=>["Post","Comment","Message","Meeting"].includes(a[0])).length;
 if(meaningful>=3)m.status="Highly Active";else if(m.status==="Dormant"||m.status==="At Risk")m.status="Active";
 save();viewMember(m.id);toast("Activity added");
}

document.querySelectorAll("[data-close]").forEach(b=>b.onclick=()=>document.getElementById(b.dataset.close).classList.remove("show"));
document.getElementById("addMemberBtn").onclick=openAdd;
document.getElementById("resetBtn").onclick=()=>{if(confirm("Restore the original 15 fictional demo members?")){members=structuredClone(demoMembers);save();toast("Demo data restored");render()}};
window.addEventListener("click",e=>{if(e.target.classList.contains("modal-backdrop"))e.target.classList.remove("show")});
window.viewMember=viewMember;window.openEdit=openEdit;window.openAdd=openAdd;window.applyAI=applyAI;window.addActivity=addActivity;window.applySearch=applySearch;
render();
