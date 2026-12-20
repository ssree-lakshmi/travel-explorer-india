
const destinations = [
  {name:"Andhra Pradesh",region:"South",symbol:"🌊",description:"Explore ancient temples, long coastlines, scenic valleys and rich Telugu culture.",places:["Visakhapatnam","Araku Valley","Tirupati","Vijayawada","Lepakshi"]},
  {name:"Arunachal Pradesh",region:"North East",symbol:"🏔️",description:"Discover Himalayan landscapes, monasteries, mountain villages and beautiful valleys.",places:["Tawang","Ziro Valley","Bomdila","Dirang","Sela Pass"]},
  {name:"Assam",region:"North East",symbol:"🍃",description:"Experience tea gardens, wildlife, the Brahmaputra River and vibrant Assamese culture.",places:["Kaziranga National Park","Guwahati","Majuli","Sivasagar","Haflong"]},
  {name:"Bihar",region:"East",symbol:"🏛️",description:"Explore ancient Buddhist heritage, historic cities and important archaeological sites.",places:["Bodh Gaya","Nalanda","Rajgir","Patna","Vaishali"]},
  {name:"Chhattisgarh",region:"Central",symbol:"🌳",description:"Discover waterfalls, forests, tribal heritage and peaceful natural landscapes.",places:["Chitrakote Falls","Tirathgarh Falls","Jagdalpur","Barnawapara","Sirpur"]},
  {name:"Goa",region:"West",symbol:"🏖️",description:"Enjoy beautiful beaches, Portuguese heritage, seafood and relaxed coastal life.",places:["Baga Beach","Palolem Beach","Old Goa","Dudhsagar Falls","Fontainhas"]},
  {name:"Gujarat",region:"West",symbol:"🦁",description:"Discover the white desert, wildlife, colourful festivals and historic architecture.",places:["Rann of Kutch","Statue of Unity","Gir National Park","Somnath","Dwarka"]},
  {name:"Haryana",region:"North",symbol:"🌾",description:"Explore historic towns, cultural landmarks and nature escapes near Delhi.",places:["Kurukshetra","Sultanpur National Park","Morni Hills","Pinjore Gardens","Sohna"]},
  {name:"Himachal Pradesh",region:"North",symbol:"🏔️",description:"Find snow-covered mountains, pine forests, hill towns and Himalayan adventures.",places:["Manali","Shimla","Spiti Valley","Dharamshala","Kasol"]},
  {name:"Jharkhand",region:"East",symbol:"💧",description:"Discover waterfalls, green forests, hills and tribal traditions.",places:["Hundru Falls","Betla National Park","Netarhat","Deoghar","Patratu Valley"]},
  {name:"Karnataka",region:"South",symbol:"🏰",description:"Explore royal palaces, coffee plantations, ancient ruins and beautiful coastlines.",places:["Hampi","Coorg","Mysuru Palace","Gokarna","Chikmagalur"]},
  {name:"Kerala",region:"South",symbol:"🌴",description:"Experience backwaters, tea-covered hills, beaches and peaceful green landscapes.",places:["Munnar","Alleppey","Wayanad","Varkala","Thekkady"]},
  {name:"Madhya Pradesh",region:"Central",symbol:"🐅",description:"Discover ancient temples, tiger reserves, forts and India's remarkable heritage.",places:["Khajuraho","Kanha National Park","Pachmarhi","Ujjain","Orchha"]},
  {name:"Maharashtra",region:"West",symbol:"⛰️",description:"Explore lively cities, hill stations, historic forts and beautiful coastal escapes.",places:["Mumbai","Lonavala","Mahabaleshwar","Ajanta Caves","Alibaug"]},
  {name:"Manipur",region:"North East",symbol:"🌺",description:"Discover scenic lakes, green hills and unique cultural traditions.",places:["Loktak Lake","Imphal","Keibul Lamjao","Ukhrul","Moirang"]},
  {name:"Meghalaya",region:"North East",symbol:"🌧️",description:"Explore living root bridges, waterfalls, caves and misty green hills.",places:["Shillong","Cherrapunji","Dawki","Mawlynnong","Nongriat"]},
  {name:"Mizoram",region:"North East",symbol:"🌿",description:"Experience quiet mountain towns, green valleys and beautiful viewpoints.",places:["Aizawl","Reiek","Phawngpui","Hmuifang","Vantawng Falls"]},
  {name:"Nagaland",region:"North East",symbol:"🎭",description:"Discover mountain villages, rich traditions and colourful cultural festivals.",places:["Kohima","Dzukou Valley","Mokokchung","Mon","Khonoma"]},
  {name:"Odisha",region:"East",symbol:"🛕",description:"Explore ancient temples, peaceful beaches, lakes and classical arts.",places:["Puri","Konark Sun Temple","Chilika Lake","Bhubaneswar","Gopalpur"]},
  {name:"Punjab",region:"North",symbol:"🌾",description:"Experience vibrant Punjabi culture, historic sites and delicious local food.",places:["Golden Temple","Wagah Border","Anandpur Sahib","Patiala","Kapurthala"]},
  {name:"Rajasthan",region:"North",symbol:"🏜️",description:"Discover desert landscapes, royal palaces, colourful bazaars and historic forts.",places:["Jaipur","Udaipur","Jaisalmer","Jodhpur","Pushkar"]},
  {name:"Sikkim",region:"North East",symbol:"🏔️",description:"Enjoy Himalayan views, Buddhist monasteries, alpine lakes and mountain adventures.",places:["Gangtok","Tsomgo Lake","Nathula Pass","Pelling","Lachung"]},
  {name:"Tamil Nadu",region:"South",symbol:"🛕",description:"Discover ancient Dravidian temples, hill stations, beaches and rich traditions.",places:["Ooty","Kodaikanal","Madurai","Rameswaram","Kanyakumari","Mahabalipuram"]},
  {name:"Telangana",region:"South",symbol:"🏙️",description:"Explore historic forts, grand monuments, lakes and the modern city of Hyderabad.",places:["Hyderabad","Charminar","Golconda Fort","Warangal","Ramappa Temple"]},
  {name:"Tripura",region:"North East",symbol:"🌳",description:"Discover royal palaces, lakes, temples and green natural surroundings.",places:["Agartala","Neermahal","Unakoti","Jampui Hills","Sepahijala"]},
  {name:"Uttar Pradesh",region:"North",symbol:"🕌",description:"Explore iconic monuments, sacred cities and centuries of Indian history.",places:["Agra","Varanasi","Lucknow","Prayagraj","Mathura"]},
  {name:"Uttarakhand",region:"North",symbol:"🏞️",description:"Discover Himalayan peaks, peaceful hill towns, rivers and trekking routes.",places:["Rishikesh","Nainital","Mussoorie","Auli","Kedarnath"]},
  {name:"West Bengal",region:"East",symbol:"🚂",description:"Experience Himalayan tea gardens, historic architecture and vibrant city life.",places:["Darjeeling","Kolkata","Sundarbans","Kalimpong","Digha"]},

  {name:"Andaman and Nicobar Islands",region:"Union Territory",symbol:"🏝️",description:"Discover tropical islands, turquoise waters, coral reefs and beautiful beaches.",places:["Swaraj Dweep","Shaheed Dweep","Radhanagar Beach","Port Blair","Baratang"]},
  {name:"Chandigarh",region:"Union Territory",symbol:"🏙️",description:"Explore planned urban spaces, gardens, architecture and peaceful lakes.",places:["Rock Garden","Sukhna Lake","Rose Garden","Capitol Complex","Sector 17"]},
  {name:"Dadra and Nagar Haveli and Daman and Diu",region:"Union Territory",symbol:"🌊",description:"Enjoy coastal heritage, beaches, forts and green landscapes.",places:["Diu Fort","Devka Beach","Jampore Beach","Silvassa","Vanganga Garden"]},
  {name:"Delhi",region:"Union Territory",symbol:"🏛️",description:"Explore India's capital, its historic monuments, museums and lively markets.",places:["India Gate","Red Fort","Qutub Minar","Humayun's Tomb","Lotus Temple"]},
  {name:"Jammu and Kashmir",region:"Union Territory",symbol:"❄️",description:"Discover beautiful valleys, lakes, mountain scenery and historic gardens.",places:["Srinagar","Gulmarg","Pahalgam","Sonamarg","Doodhpathri"]},
  {name:"Ladakh",region:"Union Territory",symbol:"🏔️",description:"Experience dramatic high-altitude landscapes, monasteries and clear mountain lakes.",places:["Pangong Lake","Nubra Valley","Leh","Tso Moriri","Magnetic Hill"]},
  {name:"Lakshadweep",region:"Union Territory",symbol:"🐠",description:"Discover coral islands, clear lagoons, water activities and quiet beaches.",places:["Agatti Island","Bangaram Island","Kavaratti","Kalpeni","Kadmat"]},
  {name:"Puducherry",region:"Union Territory",symbol:"🌺",description:"Enjoy French colonial streets, seaside promenades, cafés and peaceful beaches.",places:["White Town","Paradise Beach","Auroville","Promenade Beach","Serenity Beach"]}
];

const stateGrid = document.getElementById("stateGrid");
const searchInput = document.getElementById("search");
const regionSelect = document.getElementById("region");
const resultCount = document.getElementById("resultCount");
const details = document.getElementById("details");
const tripState = document.getElementById("tripState");

let selectedDestination = null;

function renderDestinations() {
  const search = searchInput.value.trim().toLowerCase();
  const region = regionSelect.value;

  const filtered = destinations.filter(destination => {
    const matchesSearch =
      destination.name.toLowerCase().includes(search) ||
      destination.places.some(place => place.toLowerCase().includes(search));

    const matchesRegion =
      region === "all" || destination.region === region;

    return matchesSearch && matchesRegion;
  });

  stateGrid.replaceChildren();
  resultCount.textContent = `Showing ${filtered.length} of ${destinations.length} destinations`;

  if (filtered.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No destinations found. Try another search.";
    stateGrid.appendChild(message);
    return;
  }

  filtered.forEach(destination => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "state-card";

    const symbol = document.createElement("span");
    symbol.className = "symbol";
    symbol.textContent = destination.symbol;

    const title = document.createElement("h3");
    title.textContent = destination.name;

    const regionText = document.createElement("p");
    regionText.textContent = destination.region;

    const explore = document.createElement("span");
    explore.className = "explore";
    explore.textContent = "Explore destination ↗";

    card.append(symbol, title, regionText, explore);
    card.addEventListener("click", () => showDestination(destination));
    stateGrid.appendChild(card);
  });
}

function showDestination(destination) {
  selectedDestination = destination;
  document.getElementById("stateTitle").textContent = destination.name;
  document.getElementById("stateDesc").textContent = destination.description;

  const placeSearch = document.getElementById("placeSearch");
  placeSearch.value = "";
  renderPlaces(destination.places);

  details.hidden = false;
  details.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderPlaces(places) {
  const container = document.getElementById("places");
  const query = document.getElementById("placeSearch").value.trim().toLowerCase();

  container.replaceChildren();

  const filtered = places.filter(place => place.toLowerCase().includes(query));

  if (!filtered.length) {
    const message = document.createElement("p");
    message.textContent = "No matching places found.";
    container.appendChild(message);
    return;
  }

  filtered.forEach((place, index) => {
    const card = document.createElement("article");
    card.className = "place-card";

    const title = document.createElement("h3");
    title.textContent = place;

    const description = document.createElement("p");
    description.textContent = `Place ${index + 1} to explore in ${selectedDestination.name}.`;

    card.append(title, description);
    container.appendChild(card);
  });
}

destinations.forEach(destination => {
  const option = document.createElement("option");
  option.value = destination.name;
  option.textContent = destination.name;
  tripState.appendChild(option);
});

searchInput.addEventListener("input", renderDestinations);
regionSelect.addEventListener("change", renderDestinations);

document.getElementById("close").addEventListener("click", () => {
  details.hidden = true;
  document.getElementById("states").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("placeSearch").addEventListener("input", () => {
  if (selectedDestination) {
    renderPlaces(selectedDestination.places);
  }
});

document.getElementById("planState").addEventListener("click", () => {
  if (!selectedDestination) return;
  tripState.value = selectedDestination.name;
  document.getElementById("planner").scrollIntoView({ behavior: "smooth" });
});

const menuButton = document.getElementById("menu");
const nav = document.getElementById("nav");

menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const itineraryIdeas = {
  "Tamil Nadu": ["Explore a historic temple and local market", "Visit a hill station or scenic coastal destination", "Enjoy local cuisine and a relaxed sightseeing day"],
  "Kerala": ["Explore backwaters and local villages", "Visit tea gardens and scenic viewpoints", "Enjoy a beach or nature experience"],
  "Himachal Pradesh": ["Explore the hill town and nearby viewpoints", "Visit mountain valleys and local attractions", "Enjoy a relaxed nature and café day"],
  "Rajasthan": ["Explore a historic fort and palace", "Visit local markets and cultural attractions", "Enjoy traditional food and a heritage walk"],
  "Goa": ["Explore beaches and the coastline", "Visit heritage sites and local markets", "Enjoy a relaxed beach day"],
  "Meghalaya": ["Explore waterfalls and viewpoints", "Visit caves or a living root bridge", "Enjoy scenic drives and local food"],
  "Uttarakhand": ["Explore a hill town and nearby viewpoints", "Visit a river, lake or mountain attraction", "Enjoy a nature walk and local cuisine"],
  "Ladakh": ["Explore Leh and nearby monasteries", "Visit a high-altitude lake or valley, subject to conditions", "Enjoy mountain views and local culture"]
};

function formatRupees(value) {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}

document.getElementById("tripForm").addEventListener("submit", event => {
  event.preventDefault();

  const destination = destinations.find(item => item.name === tripState.value);
  const days = Number(document.getElementById("days").value);
  const nights = Number(document.getElementById("nights").value);
  const budget = Number(document.getElementById("budget").value);
  const people = Number(document.getElementById("people").value);
  const style = document.getElementById("style").value;

  if (!destination || days < 1 || days > 14 || nights < 0 || nights > 13 ||
      budget < 1000 || people < 1 || people > 20) {
    alert("Please check your trip details and enter valid values.");
    return;
  }

  const multiplier = {
    budget: 0.75,
    standard: 1,
    premium: 1.7
  }[style];

  const perPersonPerDay = 1800 * multiplier;
  const estimatedTotal = perPersonPerDay * days * people;
  const accommodation = perPersonPerDay * 0.35 * nights * people;
  const food = perPersonPerDay * 0.25 * days * people;
  const transport = perPersonPerDay * 0.20 * days * people;
  const activities = perPersonPerDay * 0.20 * days * people;

  document.getElementById("planTitle").textContent =
    `Your ${destination.name} escape`;

  document.getElementById("summary").textContent =
    `${days} days, ${nights} nights for ${people} traveller(s) · ${style} travel style.`;

  const budgetStats = document.getElementById("budgetStats");
  budgetStats.replaceChildren();

  [
    ["Estimated trip cost", formatRupees(estimatedTotal)],
    ["Your group budget", formatRupees(budget)],
    ["Estimated per person", formatRupees(estimatedTotal / people)]
  ].forEach(([label, value]) => {
    const item = document.createElement("div");
    const amount = document.createElement("b");
    amount.textContent = value;
    const caption = document.createElement("small");
    caption.textContent = label;
    item.append(amount, caption);
    budgetStats.appendChild(item);
  });

  const itinerary = document.getElementById("itinerary");
  itinerary.replaceChildren();

  const ideas = itineraryIdeas[destination.name] || [
    `Explore the main attractions of ${destination.name}`,
    `Visit ${destination.places[0]} and nearby places`,
    `Enjoy local food, culture and sightseeing`
  ];

  for (let day = 1; day <= days; day++) {
    const item = document.createElement("article");
    item.className = "itinerary-day";

    const heading = document.createElement("h4");
    heading.textContent = `DAY ${day}`;

    const description = document.createElement("p");
    description.textContent = ideas[(day - 1) % ideas.length];

    item.append(heading, description);
    itinerary.appendChild(item);
  }

  const costs = document.getElementById("costs");
  costs.replaceChildren();

  const table = document.createElement("table");
  table.className = "cost-table";

  const rows = [
    ["Expense", "Estimated cost"],
    ["Accommodation", formatRupees(accommodation)],
    ["Food", formatRupees(food)],
    ["Local transport", formatRupees(transport)],
    ["Activities and sightseeing", formatRupees(activities)],
    ["Total estimate", formatRupees(estimatedTotal)]
  ];

  rows.forEach((row, index) => {
    const tr = document.createElement("tr");
    row.forEach(value => {
      const cell = document.createElement(index === 0 ? "th" : "td");
      cell.textContent = value;
      tr.appendChild(cell);
    });
    table.appendChild(tr);
  });

  costs.appendChild(table);

  const budgetMessage = document.createElement("p");
  budgetMessage.style.marginTop = "20px";
  budgetMessage.style.fontWeight = "600";

  if (budget >= estimatedTotal) {
    budgetMessage.textContent = "Your budget looks sufficient for this estimated trip.";
  } else {
    budgetMessage.textContent =
      `Your estimated trip is ${formatRupees(estimatedTotal - budget)} above your budget. Consider reducing the trip length or choosing a lower-cost travel style.`;
  }

  costs.appendChild(budgetMessage);

  const result = document.getElementById("result");
  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

document.getElementById("print").addEventListener("click", () => {
  window.print();
});

renderDestinations();
