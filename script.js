// Travel Explorer India - destination data and image links

const photoIds = [
"photo-1566073771259-6a8506099945","photo-1518005020951-eccb494ad742",
"photo-1500530855697-b586d89ba3ee","photo-1524492412937-b28074a5d7da",
"photo-1500534623283-312aade485b7","photo-1512343879784-a960bf40e7f2",
"photo-1514222134-b57cbb8ce073","photo-1500534314209-a25ab782d3f5",
"photo-1501785888041-af3ef285b470","photo-1470770841072-f978cf4d019e",
"photo-1524492412937-b28074a5d7da","photo-1507525428034-b723cf961d3e",
"photo-1518709268805-4e9042af9f23","photo-1518509562904-e7ef99cdcc86",
"photo-1464822759023-fed622ff2c3b","photo-1472396961693-142e6e269027",
"photo-1441974231531-c6227db76b6e","photo-1500530855697-b586d89ba3ee",
"photo-1470252649378-9c29740c9fa8","photo-1519817650390-64a93db51149",
"photo-1518005020951-eccb494ad742","photo-1464822759023-fed622ff2c3b",
"photo-1500534623283-312aade485b7","photo-1512343879784-a960bf40e7f2",
"photo-1524492412937-b28074a5d7da","photo-1500530855697-b586d89ba3ee",
"photo-1470770841072-f978cf4d019e","photo-1501785888041-af3ef285b470",
"photo-1507525428034-b723cf961d3e","photo-1518509562904-e7ef99cdcc86",
"photo-1518005020951-eccb494ad742","photo-1464822759023-fed622ff2c3b",
"photo-1500534314209-a25ab782d3f5","photo-1470252649378-9c29740c9fa8",
"photo-1500534623283-312aade485b7","photo-1507525428034-b723cf961d3e"
];

const raw = [
["Andhra Pradesh","South","Explore ancient temples, long coastlines, scenic valleys and rich Telugu culture.","Visakhapatnam|Araku Valley|Tirupati|Vijayawada|Lepakshi"],
["Arunachal Pradesh","North East","Discover Himalayan landscapes, monasteries, mountain villages and beautiful valleys.","Tawang|Ziro Valley|Bomdila|Dirang|Sela Pass"],
["Assam","North East","Experience tea gardens, wildlife, the Brahmaputra River and vibrant Assamese culture.","Kaziranga National Park|Guwahati|Majuli|Sivasagar|Haflong"],
["Bihar","East","Explore ancient Buddhist heritage, historic cities and important archaeological sites.","Bodh Gaya|Nalanda|Rajgir|Patna|Vaishali"],
["Chhattisgarh","Central","Discover waterfalls, forests, tribal heritage and peaceful natural landscapes.","Chitrakote Falls|Tirathgarh Falls|Jagdalpur|Barnawapara|Sirpur"],
["Goa","West","Enjoy beautiful beaches, Portuguese heritage, seafood and relaxed coastal life.","Baga Beach|Palolem Beach|Old Goa|Dudhsagar Falls|Fontainhas"],
["Gujarat","West","Discover the white desert, wildlife, colourful festivals and historic architecture.","Rann of Kutch|Statue of Unity|Gir National Park|Somnath|Dwarka"],
["Haryana","North","Explore historic towns, cultural landmarks and nature escapes near Delhi.","Kurukshetra|Sultanpur National Park|Morni Hills|Pinjore Gardens|Sohna"],
["Himachal Pradesh","North","Find snow-covered mountains, pine forests, hill towns and Himalayan adventures.","Manali|Shimla|Spiti Valley|Dharamshala|Kasol"],
["Jharkhand","East","Discover waterfalls, green forests, hills and tribal traditions.","Hundru Falls|Betla National Park|Netarhat|Deoghar|Patratu Valley"],
["Karnataka","South","Explore royal palaces, coffee plantations, ancient ruins and beautiful coastlines.","Hampi|Coorg|Mysuru Palace|Gokarna|Chikmagalur"],
["Kerala","South","Experience backwaters, tea-covered hills, beaches and peaceful green landscapes.","Munnar|Alleppey|Wayanad|Varkala|Thekkady"],
["Madhya Pradesh","Central","Discover ancient temples, tiger reserves, forts and India's remarkable heritage.","Khajuraho|Kanha National Park|Pachmarhi|Ujjain|Orchha"],
["Maharashtra","West","Explore lively cities, hill stations, historic forts and beautiful coastal escapes.","Mumbai|Lonavala|Mahabaleshwar|Ajanta Caves|Alibaug"],
["Manipur","North East","Discover scenic lakes, green hills and unique cultural traditions.","Loktak Lake|Imphal|Keibul Lamjao|Ukhrul|Moirang"],
["Meghalaya","North East","Explore living root bridges, waterfalls, caves and misty green hills.","Shillong|Cherrapunji|Dawki|Mawlynnong|Nongriat"],
["Mizoram","North East","Experience quiet mountain towns, green valleys and beautiful viewpoints.","Aizawl|Reiek|Phawngpui|Hmuifang|Vantawng Falls"],
["Nagaland","North East","Discover mountain villages, rich traditions and colourful cultural festivals.","Kohima|Dzukou Valley|Mokokchung|Mon|Khonoma"],
["Odisha","East","Explore ancient temples, peaceful beaches, lakes and classical arts.","Puri|Konark Sun Temple|Chilika Lake|Bhubaneswar|Gopalpur"],
["Punjab","North","Experience vibrant Punjabi culture, historic sites and delicious local food.","Golden Temple|Wagah Border|Anandpur Sahib|Patiala|Kapurthala"],
["Rajasthan","North","Discover desert landscapes, royal palaces, colourful bazaars and historic forts.","Jaipur|Udaipur|Jaisalmer|Jodhpur|Pushkar"],
["Sikkim","North East","Enjoy Himalayan views, Buddhist monasteries, alpine lakes and mountain adventures.","Gangtok|Tsomgo Lake|Nathula Pass|Pelling|Lachung"],
["Tamil Nadu","South","Discover ancient Dravidian temples, hill stations, beaches and rich traditions.","Ooty|Kodaikanal|Madurai|Rameswaram|Kanyakumari|Mahabalipuram"],
["Telangana","South","Explore historic forts, grand monuments, lakes and the modern city of Hyderabad.","Hyderabad|Charminar|Golconda Fort|Warangal|Ramappa Temple"],
["Tripura","North East","Discover royal palaces, lakes, temples and green natural surroundings.","Agartala|Neermahal|Unakoti|Jampui Hills|Sepahijala"],
["Uttar Pradesh","North","Explore iconic monuments, sacred cities and centuries of Indian history.","Agra|Varanasi|Lucknow|Prayagraj|Mathura"],
["Uttarakhand","North","Discover Himalayan peaks, peaceful hill towns, rivers and trekking routes.","Rishikesh|Nainital|Mussoorie|Auli|Kedarnath"],
["West Bengal","East","Experience Himalayan tea gardens, historic architecture and vibrant city life.","Darjeeling|Kolkata|Sundarbans|Kalimpong|Digha"],
["Andaman and Nicobar Islands","Union Territory","Discover tropical islands, turquoise waters, coral reefs and beautiful beaches.","Swaraj Dweep|Shaheed Dweep|Radhanagar Beach|Port Blair|Baratang"],
["Chandigarh","Union Territory","Explore planned urban spaces, gardens, architecture and peaceful lakes.","Rock Garden|Sukhna Lake|Rose Garden|Capitol Complex|Sector 17"],
["Dadra and Nagar Haveli and Daman and Diu","Union Territory","Enjoy coastal heritage, beaches, forts and green landscapes.","Diu Fort|Devka Beach|Jampore Beach|Silvassa|Vanganga Garden"],
["Delhi","Union Territory","Explore India's capital, its historic monuments, museums and lively markets.","India Gate|Red Fort|Qutub Minar|Humayun's Tomb|Lotus Temple"],
["Jammu and Kashmir","Union Territory","Discover beautiful valleys, lakes, mountain scenery and historic gardens.","Srinagar|Gulmarg|Pahalgam|Sonamarg|Doodhpathri"],
["Ladakh","Union Territory","Experience dramatic high-altitude landscapes, monasteries and clear mountain lakes.","Pangong Lake|Nubra Valley|Leh|Tso Moriri|Magnetic Hill"],
["Lakshadweep","Union Territory","Discover coral islands, clear lagoons, water activities and quiet beaches.","Agatti Island|Bangaram Island|Kavaratti|Kalpeni|Kadmat"],
["Puducherry","Union Territory","Enjoy French colonial streets, seaside promenades, cafés and peaceful beaches.","White Town|Paradise Beach|Auroville|Promenade Beach|Serenity Beach"]
];

const destinations = raw.map((r, i) => ({
  name: r[0],
  region: r[1],
  description: r[2],
  places: r[3].split("|"),
  image: `https://images.unsplash.com/${photoIds[i]}?auto=format&fit=crop&w=900&q=80`
}));

const $ = id => document.getElementById(id);
const stateGrid = $("stateGrid");
const searchInput = $("search");
const regionSelect = $("region");
const details = $("details");
const tripState = $("tripState");

let selectedDestination = null;

function renderDestinations() {
  const q = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;

  const filtered = destinations.filter(d =>
    (d.name.toLowerCase().includes(q) ||
     d.places.some(p => p.toLowerCase().includes(q))) &&
    (region === "all" || d.region === region)
  );

  stateGrid.replaceChildren();
  $("resultCount").textContent =
    `Showing ${filtered.length} of ${destinations.length} destinations`;

  if (!filtered.length) {
    stateGrid.textContent = "No destinations found. Try another search.";
    return;
  }

  filtered.forEach(d => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "state-card";

    const img = document.createElement("img");
    img.src = d.image;
    img.alt = `Scenery representing ${d.name}`;
    img.loading = "lazy";

    img.onerror = () => {
      img.src = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80";
    };

    const copy = document.createElement("span");
    copy.className = "card-copy";

    const title = document.createElement("h3");
    title.textContent = d.name;

    const regionText = document.createElement("p");
    regionText.textContent = d.region;

    const explore = document.createElement("span");
    explore.className = "explore";
    explore.textContent = "Explore destination ↗";

    copy.append(title, regionText, explore);
    card.append(img, copy);

    card.addEventListener("click", () => showDestination(d));
    stateGrid.append(card);
  });
}

function showDestination(d) {
  selectedDestination = d;
  $("stateTitle").textContent = d.name;
  $("stateDesc").textContent = d.description;
  $("placeSearch").value = "";
  renderPlaces(d.places);
  details.hidden = false;
  details.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderPlaces(places) {
  const box = $("places");
  const q = $("placeSearch").value.trim().toLowerCase();

  box.replaceChildren();

  const list = places.filter(p => p.toLowerCase().includes(q));

  if (!list.length) {
    box.textContent = "No matching places found.";
    return;
  }

  list.forEach(p => {
    const article = document.createElement("article");
    article.className = "place-card";

    const h = document.createElement("h3");
    h.textContent = p;

    const para = document.createElement("p");
    para.textContent = `A place to discover in ${selectedDestination.name}.`;

    article.append(h, para);
    box.append(article);
  });
}

// Add all destinations to the trip planner dropdown.
destinations.forEach(d => {
  const option = document.createElement("option");
  option.value = d.name;
  option.textContent = d.name;
  tripState.append(option);
});

// Search and region filters.
searchInput.addEventListener("input", renderDestinations);
regionSelect.addEventListener("change", renderDestinations);

// Destination detail controls.
$("close").addEventListener("click", () => {
  details.hidden = true;
  $("states").scrollIntoView({ behavior: "smooth" });
});

$("placeSearch").addEventListener("input", () => {
  if (selectedDestination) {
    renderPlaces(selectedDestination.places);
  }
});

$("planState").addEventListener("click", () => {
  if (selectedDestination) {
    tripState.value = selectedDestination.name;
    $("planner").scrollIntoView({ behavior: "smooth" });
  }
});

// Mobile navigation.
const nav = $("nav");

$("menu").addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(a => {
  a.addEventListener("click", () => nav.classList.remove("open"));
});

// Suggested itinerary ideas.
const itineraryIdeas = {
  "Tamil Nadu": [
    "Explore a historic temple and local market",
    "Visit a hill station or scenic coastal destination",
    "Enjoy local cuisine and a relaxed sightseeing day"
  ],
  "Kerala": [
    "Explore backwaters and local villages",
    "Visit tea gardens and scenic viewpoints",
    "Enjoy a beach or nature experience"
  ],
  "Himachal Pradesh": [
    "Explore the hill town and nearby viewpoints",
    "Visit mountain valleys and local attractions",
    "Enjoy a relaxed nature and café day"
  ],
  "Rajasthan": [
    "Explore a historic fort and palace",
    "Visit local markets and cultural attractions",
    "Enjoy traditional food and a heritage walk"
  ],
  "Goa": [
    "Explore beaches and the coastline",
    "Visit heritage sites and local markets",
    "Enjoy a relaxed beach day"
  ],
  "Meghalaya": [
    "Explore waterfalls and viewpoints",
    "Visit caves or a living root bridge",
    "Enjoy scenic drives and local food"
  ],
  "Uttarakhand": [
    "Explore a hill town and nearby viewpoints",
    "Visit a river, lake or mountain attraction",
    "Enjoy a nature walk and local cuisine"
  ],
  "Ladakh": [
    "Explore Leh and nearby monasteries",
    "Visit a high-altitude lake or valley, subject to conditions",
    "Enjoy mountain views and local culture"
  ]
};

const rupees = n => "₹" + Math.round(n).toLocaleString("en-IN");

// Generate the travel plan.
$("tripForm").addEventListener("submit", e => {
  e.preventDefault();

  const d = destinations.find(x => x.name === tripState.value);
  const days = Number($("days").value);
  const nights = Number($("nights").value);
  const budget = Number($("budget").value);
  const people = Number($("people").value);
  const style = $("style").value;

  if (!d || days < 1 || days > 14 || nights < 0 ||
      nights > 13 || budget < 1000 || people < 1 || people > 20) {
    alert("Please check your trip details and enter valid values.");
    return;
  }

  const multiplier = {
    budget: 0.75,
    standard: 1,
    premium: 1.7
  }[style];

  const perPersonPerDay = 1800 * multiplier;
  const total = perPersonPerDay * days * people;
  const accommodation = perPersonPerDay * 0.35 * nights * people;
  const food = perPersonPerDay * 0.25 * days * people;
  const transport = perPersonPerDay * 0.20 * days * people;
  const activities = perPersonPerDay * 0.20 * days * people;

  $("planTitle").textContent = `Your ${d.name} escape`;
  $("summary").textContent =
    `${days} days, ${nights} nights for ${people} traveller(s) · ${style} travel style.`;

  // Budget summary.
  const stats = $("budgetStats");
  stats.replaceChildren();

  [
    ["Estimated trip cost", rupees(total)],
    ["Your group budget", rupees(budget)],
    ["Estimated per person", rupees(total / people)]
  ].forEach(([label, value]) => {
    const item = document.createElement("div");
    const b = document.createElement("b");
    const small = document.createElement("small");

    b.textContent = value;
    small.textContent = label;

    item.append(b, small);
    stats.append(item);
  });

  // Day-by-day itinerary.
  const itinerary = $("itinerary");
  itinerary.replaceChildren();

  const ideas = itineraryIdeas[d.name] || [
    `Explore the main attractions of ${d.name}`,
    `Visit ${d.places[0]} and nearby places`,
    "Enjoy local food, culture and sightseeing"
  ];

  for (let day = 1; day <= days; day++) {
    const article = document.createElement("article");
    const h = document.createElement("h4");
    const p = document.createElement("p");

    article.className = "itinerary-day";
    h.textContent = `DAY ${day}`;
    p.textContent = ideas[(day - 1) % ideas.length];

    article.append(h, p);
    itinerary.append(article);
  }

  // Estimated expense table.
  const costs = $("costs");
  const table = document.createElement("table");
  table.className = "cost-table";

  [
    ["Expense", "Estimated cost"],
    ["Accommodation", rupees(accommodation)],
    ["Food", rupees(food)],
    ["Local transport", rupees(transport)],
    ["Activities and sightseeing", rupees(activities)],
    ["Total estimate", rupees(total)]
  ].forEach((row, i) => {
    const tr = document.createElement("tr");

    row.forEach(value => {
      const cell = document.createElement(i === 0 ? "th" : "td");
      cell.textContent = value;
      tr.append(cell);
    });

    table.append(tr);
  });

  costs.replaceChildren(table);

  const message = document.createElement("p");
  message.style.marginTop = "20px";
  message.style.fontWeight = "600";

  message.textContent = budget >= total
    ? "Your budget looks sufficient for this estimated trip."
    : `Your estimated trip is ${rupees(total - budget)} above your budget. Consider reducing the trip length or choosing a lower-cost travel style.`;

  costs.append(message);

  $("result").hidden = false;
  $("result").scrollIntoView({ behavior: "smooth", block: "start" });
});

// Print or save the travel plan as PDF.
$("print").addEventListener("click", () => window.print());

// Load all destination cards.
renderDestinations();
