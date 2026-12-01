const views = ["discover","matches","tonight","places","agents","safety","profile"];
const toast = document.getElementById("toast");
let toastTimer;
function notify(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>toast.classList.remove("show"),2600);
}
function showView(name){
  views.forEach(v=>{
    const section=document.getElementById(`view-${v}`);
    if(section) section.classList.toggle("active",v===name);
  });
  document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showView(b.dataset.go)));
document.getElementById("profileBtn").addEventListener("click",()=>showView("profile"));

document.querySelectorAll(".like-btn").forEach(b=>b.addEventListener("click",()=>{
  notify("Demo only: likes are not sent to real users.");
}));
document.getElementById("intentFilter").addEventListener("change",e=>{
  document.querySelectorAll(".profile-card").forEach(card=>{
    card.style.display=(e.target.value==="all" || card.dataset.intent===e.target.value)?"":"none";
  });
});
const modal=document.getElementById("modal");
function openModal(title,text){
  document.getElementById("modalTitle").textContent=title;
  document.getElementById("modalText").textContent=text;
  modal.showModal();
}
document.getElementById("agentBtn").addEventListener("click",()=>openModal("Female agent request","This demo shows the request flow only. A live service needs trained, vetted agents, appointment scheduling, staff safety procedures and secure identity-verification tools."));
document.getElementById("venueBtn").addEventListener("click",()=>openModal("Venue partnership","A live partnership application should collect venue details securely and require safety, privacy and staff-training checks before approval."));
document.getElementById("availabilityBtn").addEventListener("click",()=>openModal("Date Tonight availability","In the live app, users would choose an availability window and compatible dating intentions. No availability is published from this demo."));
