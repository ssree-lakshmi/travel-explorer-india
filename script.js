const P={mountain:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=850&q=80",beach:"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=850&q=80",forest:"https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=850&q=80",city:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=850&q=80",heritage:"https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=850&q=80",desert:"https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=850&q=80",lake:"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=850&q=80"};
// Every Indian state and union territory, with a broad starter list of destinations.
const D=[
["Andhra Pradesh","South","Coast, temples and valleys","beach","Visakhapatnam|Araku Valley|Lepakshi|Tirupati|Gandikota|Amaravati|Srisailam|Papikondalu"],
["Arunachal Pradesh","North East","Himalayan monasteries and forests","mountain","Tawang|Ziro Valley|Bomdila|Mechuka|Dirang|Sela Pass|Namdapha|Pasighat"],
["Assam","North East","Tea gardens, river islands and wildlife","forest","Kaziranga|Majuli|Guwahati|Sivasagar|Manas National Park|Haflong|Jorhat|Tezpur"],
["Bihar","East","Ancient learning and Buddhist heritage","heritage","Bodh Gaya|Nalanda|Rajgir|Patna|Vaishali|Vikramshila|Madhubani|Valmiki Tiger Reserve"],
["Chhattisgarh","Central","Waterfalls, caves and forests","forest","Chitrakote Falls|Tirathgarh Falls|Bastar|Kanger Valley|Mainpat|Barnawapara|Sirpur|Dongargarh"],
["Goa","West","Beaches, heritage and coastal villages","beach","Palolem|Agonda|Fontainhas|Dudhsagar Falls|Divar Island|Chapora Fort|Colva|Chorao Island"],
["Gujarat","West","White desert, heritage and wildlife","desert","Rann of Kutch|Statue of Unity|Gir National Park|Dwarka|Somnath|Champaner|Ahmedabad Old City|Saputara"],
["Haryana","North","Historic towns, wetlands and countryside","lake","Kurukshetra|Sultanpur National Park|Morni Hills|Pinjore Gardens|Sohna|Panipat|Damdama Lake|Surajkund"],
["Himachal Pradesh","North","Snow peaks and mountain villages","mountain","Shimla|Manali|Spiti Valley|Dharamshala|Bir Billing|Kasol|Chitkul|Dalhousie|Tirthan Valley"],
["Jharkhand","East","Waterfalls and forest escapes","forest","Netarhat|Hundru Falls|Betla National Park|Deoghar|Dassam Falls|Patratu Valley|Parasnath|Jonha Falls"],
["Karnataka","South","Palaces, coffee country and ancient ruins","heritage","Hampi|Mysuru|Coorg|Gokarna|Chikmagalur|Badami|Udupi|Jog Falls|Kabini|Dandeli"],
["Kerala","South","Backwaters, beaches and tea hills","lake","Munnar|Alappuzha|Wayanad|Varkala|Kumarakom|Thekkady|Kochi|Marari Beach|Athirappilly|Bekal"],
["Madhya Pradesh","Central","Tiger reserves and remarkable heritage","heritage","Khajuraho|Pachmarhi|Kanha|Bandhavgarh|Orchha|Mandu|Sanchi|Ujjain|Bhedaghat"],
["Maharashtra","West","Forts, cities, beaches and hill stations","mountain","Mumbai|Pune|Mahabaleshwar|Lonavala|Ajanta Caves|Ellora Caves|Alibaug|Tadoba|Nashik|Matheran"],
["Manipur","North East","Floating islands and green hills","lake","Loktak Lake|Keibul Lamjao|Imphal|Ukhrul|Dzukou Valley|Andro|Moirang|Moreh"],
["Meghalaya","North East","Root bridges, waterfalls and misty hills","forest","Shillong|Cherrapunji|Mawlynnong|Dawki|Nongriat|Mawphlang|Laitlum Canyon|Jowai"],
["Mizoram","North East","Mountain towns and green valleys","mountain","Aizawl|Reiek|Hmuifang|Vantawng Falls|Phawngpui|Tam Dil|Thenzawl|Lunglei"],
["Nagaland","North East","Mountain villages and forest trails","mountain","Kohima|Dzukou Valley|Khonoma|Mokokchung|Mon|Longwa|Tuophema|Japfu Peak"],
["Odisha","East","Temple architecture, lakes and coastline","heritage","Puri|Konark|Chilika Lake|Bhubaneswar|Gopalpur|Similipal|Daringbadi|Raghurajpur|Satkosia"],
["Punjab","North","Golden Temple and heritage towns","heritage","Amritsar|Anandpur Sahib|Patiala|Kapurthala|Wagah Border|Ropar Wetland|Bathinda Fort|Ludhiana"],
["Rajasthan","North","Desert forts and royal cities","desert","Jaipur|Udaipur|Jaisalmer|Jodhpur|Pushkar|Bundi|Mount Abu|Ranthambore|Bikaner|Chittorgarh"],
["Sikkim","North East","Himalayan lakes and monasteries","mountain","Gangtok|Pelling|Lachung|Yumthang Valley|Gurudongmar Lake|Ravangla|Zuluk|Namchi"],
["Tamil Nadu","South","Temple towns, hills and coastline","heritage","Ooty|Kodaikanal|Rameswaram|Madurai|Kanyakumari|Mahabalipuram|Thanjavur|Yercaud|Valparai|Chettinad"],
["Telangana","South","Historic forts and city experiences","city","Hyderabad|Warangal|Ramappa Temple|Nagarjuna Sagar|Bhongir Fort|Laknavaram Lake|Ananthagiri Hills|Medak"],
["Tripura","North East","Palaces, lakes and green landscapes","lake","Agartala|Neermahal|Unakoti|Jampui Hills|Sepahijala|Dumboor Lake|Udaipur|Chabimura"],
["Uttar Pradesh","North","Sacred rivers and Mughal architecture","heritage","Agra|Varanasi|Lucknow|Prayagraj|Mathura|Vrindavan|Ayodhya|Sarnath|Jhansi|Dudhwa"],
["Uttarakhand","North","Alpine meadows and Himalayan towns","mountain","Rishikesh|Mussoorie|Nainital|Auli|Valley of Flowers|Chopta|Lansdowne|Munsiyari|Jim Corbett|Kedarnath"],
["West Bengal","East","Himalayan railways, forests and culture","mountain","Darjeeling|Kolkata|Sundarbans|Kalimpong|Dooars|Shantiniketan|Digha|Mirik|Bishnupur"],
["Andaman and Nicobar Islands","Union Territory","Coral reefs and tropical islands","beach","Swaraj Dweep|Shaheed Dweep|Port Blair|Baratang|Ross Island|North Bay|Long Island|Little Andaman"],
["Chandigarh","Union Territory","Gardens, architecture and lakes","city","Rock Garden|Sukhna Lake|Rose Garden|Capitol Complex|Japanese Garden|Terraced Garden"],
["Dadra and Nagar Haveli and Daman and Diu","Union Territory","Coastal forts, beaches and nature","beach","Diu Fort|Nagoa Beach|Devka Beach|Jampore Beach|Mirasol Lake Garden|Vanganga Garden|Silvassa|Dudhni Lake"],
["Delhi","Union Territory","Monuments, markets and food trails","city","Humayun's Tomb|Qutub Minar|Red Fort|India Gate|Lodhi Garden|Akshardham|Chandni Chowk|Mehrauli Archaeological Park"],
["Jammu and Kashmir","Union Territory","Lakes, gardens and Himalayan scenery","lake","Srinagar|Gulmarg|Pahalgam|Sonamarg|Doodhpathri|Yusmarg|Gurez Valley|Jammu|Patnitop"],
["Ladakh","Union Territory","High-altitude desert and monasteries","mountain","Leh|Nubra Valley|Pangong Tso|Tso Moriri|Lamayuru|Khardung La|Alchi|Zanskar Valley"],
["Lakshadweep","Union Territory","Coral islands and turquoise lagoons","beach","Agatti|Bangaram|Kavaratti|Kadmat|Minicoy|Kalpeni|Thinnakara"],
["Puducherry","Union Territory","French-colonial streets and beaches","beach","White Town|Promenade Beach|Auroville|Paradise Beach|Serenity Beach|Chunnambar|Arikamedu"]
];
const $=id=>document.getElementById(id), img=k=>P[k]||P.mountain;
function init(){
 D.forEach(s=>{const o=new Option(s[0],s[0]);$("tripState").add(o)});
 render();
}
function render(){
 const q=$("search").value.toLowerCase(),r=$("region").value;
 const list=D.filter(s=>(r==="all"||s[1]===r)&&(!q||s.join(" ").toLowerCase().includes(q)));
 $("stateGrid").innerHTML=list.map(s=>`<article class="statecard" data-name="${s[0]}"><img loading="lazy" src="${img(s[3])}" alt="${s[0]}"><div><small>${s[1]}</small><h3>${s[0]}</h3><p>${s[2]}</p><span>${s[4].split("|").length} places to explore · View guide ↗</span></div></article>`).join("")||"<p>No matching destinations. Try another search.</p>";
 document.querySelectorAll(".statecard").forEach(c=>c.onclick=()=>show(c.dataset.name));
}
let selected=null;
function show(name){
 selected=D.find(s=>s[0]===name);$("stateTitle").textContent=name;$("stateDesc").textContent=selected[2]+" — explore the suggested places below. Check local access, opening information and seasonal conditions before travelling.";
 $("placeSearch").value="";places();$("details").hidden=false;$("details").scrollIntoView({behavior:"smooth"});
}
function places(){
 const q=$("placeSearch").value.toLowerCase(),list=selected[4].split("|").filter(p=>p.toLowerCase().includes(q));
 $("places").innerHTML=list.map(p=>`<article class="placecard"><img loading="lazy" src="${img(selected[3])}" alt="${p}"><div><small>${selected[0]}</small><h3>${p}</h3><p>Add ${p} to your travel shortlist. Explore nearby viewpoints, local food and experiences.</p></div></article>`).join("")||"<p>No matching places.</p>";
}
function rupee(n){return "₹"+Math.round(n).toLocaleString("en-IN")}
$("tripForm").addEventListener("submit",e=>{
 e.preventDefault();const s=D.find(x=>x[0]===$("tripState").value),days=+$("days").value,nights=+$("nights").value,budget=+$("budget").value,people=+$("people").value,style=$("style").value;
 if(!s||days<1||nights<0||nights>days||budget<1000||people<1){alert("Please check the trip details.");return}
 const rates={budget:[900,450,350,250],standard:[1900,750,650,500],premium:[4200,1300,1200,1000]}[style],hotel=rates[0]*nights*Math.ceil(people/2),food=rates[1]*days*people,local=rates[2]*days*people,activities=rates[3]*days*people,total=hotel+food+local+activities,places=s[4].split("|");
 $("planTitle").textContent=days+" days in "+s[0];$("summary").textContent=`Suggested ${style} plan for ${people} traveller(s), ${nights} night(s). This is a sample sequence; check distances and travel times before booking.`;
 $("budgetStats").innerHTML=`<b>${rupee(total)}<small>Estimated group spend</small></b><b>${rupee(budget)}<small>Your group budget</small></b><b>${rupee(total/people)}<small>Estimated per person</small></b>`;
 $("itinerary").innerHTML=Array.from({length:days},(_,i)=>`<article class="day"><h4>Day ${i+1} · ${i===0?"Arrival and first impressions":i===days-1?"Last explorations and return":"Explore "+s[0]}</h4><p><b>Morning:</b> ${i===0?"Arrive and settle in. ":"Start early at "}${places[(i*2)%places.length]}.</p><p><b>Afternoon:</b> Visit ${places[(i*2+1)%places.length]}, allowing time for local travel and meals.</p><p><b>Evening:</b> ${i===days-1?"Keep time for your return journey.":"Explore "+places[(i*2+2)%places.length]+" if time permits and enjoy local food."}</p></article>`).join("");
 $("costs").innerHTML=`<h3>Estimated cost breakdown · group total</h3>${[["Accommodation",hotel],["Food",food],["Local transport",local],["Activities and entry fees",activities],["Total",total]].map(x=>`<div class="costrow"><span>${x[0]}</span><b>${rupee(x[1])}</b></div>`).join("")}<p class="note">${total<=budget?"Estimated remaining budget: "+rupee(budget-total):"Estimated amount over budget: "+rupee(total-budget)}. Intercity travel is not included.</p>`;
 $("result").hidden=false;$("result").scrollIntoView({behavior:"smooth"});
});
$("search").oninput=render;$("region").onchange=render;$("placeSearch").oninput=places;
$("close").onclick=()=>{$("details").hidden=true;$("states").scrollIntoView({behavior:"smooth"})};
$("planState").onclick=()=>{$("tripState").value=selected[0];$("planner").scrollIntoView({behavior:"smooth"})};
$("print").onclick=()=>window.print();$("menu").onclick=()=>$("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>$("nav").classList.remove("open"));
init();