var buses = [
    { no: 20, route: "Sattur", searchWords: ["sattur"], driver: "Pandiyaraj", phone: "9500515347", mins: 55, stops: [
        { name: "Sattur Mudhva", time: "8:20 AM" },
        { name: "Sadayampatti", time: "8:30 AM" },
        { name: "Sattur Market", time: "8:40 AM" },
        { name: "Kovilpatti Railway", time: "8:55 AM" },
        { name: "Kovilpatti Bus Stop", time: "09:00 AM" },
        { name: "UIT Entrance", time: "09:05 AM" },
        { name: "UIT College", time: "09:15 AM" }
    ]},
    { no: 18, route: "Thoothukudi", searchWords: ["thoothukudi", "th"], driver: "Thangamuniyasamy", phone: "6383280048", mins: 90, stops: [
        {name:"Thoothukudi Stand", time:"7:45 AM"},
        {name:"Pudukottai", time:"8:15 AM"},
        {name:"Kovilpatti", time:"8:50 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 11, route: "Ettayapuram", searchWords: ["ettayapuram"], driver: "Rajendran", phone: "9047983804", mins: 45, stops: [
        {name:"Stand", time:"8:30 AM"},
        {name:"Old Bus Stand", time:"8:50 AM"},
        {name:"Kovilpatti", time:"9:05 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 12, route: "Kalugumalai", searchWords: ["kalugumalai"], driver: "Ramamoorthy", phone: "8148585358", mins: 50, stops: [
        {name:"Stand", time:"8:25 AM"},
        {name:"Thevarkulam", time:"8:40 AM"},
        {name:"Kovilpatti", time:"8:55 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 13, route: "Vembakottai", searchWords: ["vembakottai"], driver: "Devarajan", phone: "8110809047", mins: 65, stops: [
        {name:"Stand", time:"8:10 AM"},
        {name:"Elayirampannai", time:"8:30 AM"},
        {name:"Kovilpatti", time:"8:55 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 16, route: "RTO Office", searchWords: ["rto"], driver: "Selvaraj", phone: "9442866340", mins: 20, stops: [
        {name:"RTO Office", time:"8:55 AM"},
        {name:"Old Bus Stand", time:"9:05 AM"},
        {name:"Main Road", time:"9:10 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 19, route: "Pasuvanthanai", searchWords: ["pasuvanthanai"], driver: "Mariavincent", phone: "9865035155", mins: 35, stops: [
        {name:"Nadar HSS", time:"8:30 AM"},
        {name:"Pasuvanthanai Road", time:"8:40 AM"},
        {name:"Kovilpatti Junction", time:"8:55 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 21, route: "Sankarankovil", searchWords: ["sankarankovil"], driver: "Rajkumar", phone: "9344851710", mins: 60, stops: [
        {name:"Stand", time:"8:15 AM"},
        {name:"Thiruvengadam", time:"8:40 AM"},
        {name:"Kovilpatti", time:"8:55 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] },
    { no: 22, route: "Old Bus Stand", searchWords: ["old"], driver: "Vijayakumar", phone: "7395867178", mins: 15, stops: [
        {name:"Stand", time:"9:00 AM"},
        {name:"New Road", time:"9:05 AM"},
        {name:"Entrance", time:"9:10 AM"},
        {name:"UIT College", time:"9:15 AM"}
    ] }
];

var reports = [], recentArray = [];

function findBus() {
    var input = document.getElementById("searchInput").value.toLowerCase();
    var box = document.getElementById("resultBox");
    document.getElementById("clearInput").style.display = (input.length > 0) ? "block" : "none";
    box.innerHTML = "";
    if (input === "") { box.style.display = "none"; return; }
    buses.forEach(bus => {
        if (bus.searchWords.some(w => w.startsWith(input)) || bus.no.toString().includes(input) || bus.route.toLowerCase().includes(input)) {
            box.style.display = "block";
            var div = document.createElement("div");
            div.className = "result-item";
            div.innerText = bus.no + " - " + bus.route;
            div.onclick = function() { openBus(bus); box.style.display="none"; clearSearch(); };
            box.appendChild(div);
        }
    });
}

function clearSearch() { 
    document.getElementById("searchInput").value = ""; 
    document.getElementById("clearInput").style.display = "none"; 
    document.getElementById("resultBox").style.display = "none"; 
}

function openBus(bus) {
    document.getElementById("dNo").innerText = bus.no;
    document.getElementById("dRoute").innerText = bus.route;
    document.getElementById("dDriver").innerText = bus.driver;
    document.getElementById("dPhone").innerText = bus.phone;
    document.getElementById("dTotalTime").innerText = bus.mins;
    let html = "";
    bus.stops.forEach(s => { 
        html += `<div class="t-item"><div class="t-dot"></div><span class="t-name">${s.name}</span><span class="t-time">${s.time}</span></div>`; 
    });
    document.getElementById("timelineList").innerHTML = html;
    document.getElementById("busModal").style.display = "block";
    addToRecent(bus);
}

function closeBus() { document.getElementById("busModal").style.display = "none"; }

function sendReport() {
    let text = document.getElementById("reportText").value;
    if(text.trim() === "") { alert("Please type report!"); return; }
    reports.unshift({ bus: document.getElementById("dNo").innerText, msg: text, time: new Date().toLocaleTimeString() });
    document.getElementById("reportText").value = "";
    document.getElementById("notifDot").style.display = "block";
    alert("Report Sent!");
}

function openNotif() {
    document.getElementById("notifModal").style.display = "block";
    document.getElementById("notifDot").style.display = "none";
    document.getElementById("notifContainer").innerHTML = reports.map(r => `<div class="notif-card"><b>Bus ${r.bus}:</b><br>${r.msg}<br><small>${r.time}</small></div>`).join('') || '<p style="color:gray;">No reports yet.</p>';
}

function closeNotif() { document.getElementById("notifModal").style.display = "none"; }

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    document.getElementById('darkModeBtn').innerText = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
}

function addToRecent(bus) {
    recentArray = recentArray.filter(b => b.no !== bus.no);
    recentArray.unshift(bus);
    document.getElementById("recentList").innerHTML = recentArray.slice(0, 5).map(b => `
        <div class="bus-circle-item" onclick="openRecent(${b.no})">
            <div class="circle">${b.no}</div>
            <div>${b.route.split(' ')[0]}</div>
        </div>`).join('');
}

function openRecent(no) { let bus = buses.find(b => b.no === no); if(bus) openBus(bus); }
function clearRecent() { recentArray = []; document.getElementById("recentList").innerHTML = "<small>No recent search</small>"; }