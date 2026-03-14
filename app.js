let map = L.map('map').setView([18.5204,73.8567],11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
 attribution:'© OpenStreetMap'
}).addTo(map);

let schoolsData = [];
let markers=[];

fetch('schools.json')
.then(r=>r.json())
.then(data=>{
schoolsData=data;
renderSchools(data);
});

function renderSchools(data){

markers.forEach(m=>map.removeLayer(m));
markers=[];

data.forEach(school=>{

let marker = L.marker([school.lat,school.lng]).addTo(map);

marker.bindPopup(`
<b>${school.name}</b><br>
Board: ${school.board}<br>
Area: ${school.area}<br><br>

<a target="_blank"
href="https://wa.me/${school.whatsapp}">
WhatsApp</a><br><br>

<button onclick="openForm('${school.name}')">
Admission Enquiry
</button>
`);

markers.push(marker);

});

}

function applyFilters(){

let search=document.getElementById("search").value.toLowerCase();
let board=document.getElementById("boardFilter").value;
let area=document.getElementById("areaFilter").value.toLowerCase();

let filtered=schoolsData.filter(s=>{

return(
(!search || s.name.toLowerCase().includes(search)) &&
(!board || s.board===board) &&
(!area || s.area.toLowerCase().includes(area))
);

});

renderSchools(filtered);

}

function openForm(school){

document.getElementById("schoolName").value=school;
document.getElementById("enquiryModal").style.display="block";

}

function closeForm(){

document.getElementById("enquiryModal").style.display="none";

}

document.getElementById("enquiryForm")
.addEventListener("submit",function(e){

e.preventDefault();

let data={

parent_name:document.getElementById("parentName").value,
phone:document.getElementById("phone").value,
school:document.getElementById("schoolName").value,
message:document.getElementById("message").value

};

fetch(SUPABASE_URL,{
method:"POST",
headers:{
"apikey":SUPABASE_KEY,
"Authorization":"Bearer "+SUPABASE_KEY,
"Content-Type":"application/json"
},
body:JSON.stringify(data)
})
.then(()=>{

alert("Enquiry submitted");

closeForm();

});

});
if('serviceWorker' in navigator){

navigator.serviceWorker.register('sw.js');

}