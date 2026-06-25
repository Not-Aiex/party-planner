const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2605-FTB-ET-WEB-FT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;
let parties = [];
let selectedParty;

async function getParties() {
  try {
    const response = await fetch(API);
    if (!response.ok) {
      throw new Error(`Http error status: ${response.status}`);
    }
    result = await response.json();
    parties = result.data;
    console.log(parties);
    render();
  } catch (error) {
    console.error(error);
  }
}

async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    const result = await response.json();
    selectedParty = result.data;
    console.log(selectedParty);
    render();
  } catch (error) {
    console.error(error);
  }
}

function PartyListItem(party) {
  const $party = document.createElement("li");
  if (party.id === selectedParty?.id) {
    $party.classList.add("selected");
  }
  $party.innerHTML = `
    <button>${party.name}</button>
    `;
  $party.addEventListener("click", () => getParty(party.id));
  return $party;
}

function PartyList() {
  const $party = document.createElement("ul");
  $party.classList.add("party");
  const $parties = parties.map(PartyListItem);
  $party.replaceChildren(...$parties);
  return $party;
}

function PartyDetails() {
  if (!selectedParty) {
    console.log("No party selected");
    const $p = document.createElement("p");
    $p.textContent = "Please select a party to learn more.";
    return $p;
  } else {
    const section = document.createElement("section");
    const $p = document.createElement("h3");
    const dateAndLocation = document.createElement("p");
    const description = document.createElement("p");
    $p.textContent = `${selectedParty.name}: #${selectedParty.id}`;
    dateAndLocation.textContent = `${selectedParty.date}<br>${selectedParty.location}`;
    description.textContent = `${selectedParty.description}`;
    section.append($p, dateAndLocation, description);
    return section;
  }
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
        <section>
            <h2>Upcoming Parties</h2>
            <PartyList></PartyList>
        </section>
        <section id="selected">
            <h2>Party Details</h2>
            <PartyDetails></PartyDetails>
        </section>
    </main>
    `;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("PartyDetails").replaceWith(PartyDetails());
}

async function init() {
  await getParties();
  render();
}

init();
