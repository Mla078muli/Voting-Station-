const parties = [
  ["hope4sa", "#Hope4SA", "H4SA"],
  ["abantu", "Abantu Batho Congress", "ABC"],
  ["able", "Able Leadership", "AL"],
  ["aadp", "Action Alliance Development Party", "AADP"],
  ["actionsa", "ActionSA", "ASA"],
  ["aar", "Africa Africans Reclaim", "AAR"],
  ["acdp", "African Christian Democratic Party", "ACDP"],
  ["act", "African Congress for Transformation", "ACT"],
  ["acm", "African Content Movement", "ACM"],
  ["ahc", "African Heart Congress", "AHC"],
  ["aic", "African Independent Congress", "AIC"],
  ["amc", "African Movement Congress", "AMC"],
  ["anc", "African National Congress", "ANC"],
  ["apc", "African People's Convention", "APC"],
  ["apm", "African People's Movement", "APM"],
  ["atm", "African Transformation Movement", "ATM"],
  ["aljamaah", "Al Jama-ah", "ALJ"],
  ["acp", "All Citizens Party", "ACP"],
  ["acc", "Alliance of Citizens for Change", "ACC"],
  ["am4c", "Allied Movement for Change", "AM4C"],
  ["azapo", "Azanian People's Organisation", "AZAPO"],
  ["bosa", "Build One South Africa with Mmusi Maimane", "BOSA"],
  ["citizens", "Citizens", "CIT"],
  ["cope", "Congress of the People", "COPE"],
  ["cia", "Conservatives in Action", "CIA"],
  ["da", "Democratic Alliance", "DA"],
  ["dlc", "Democratic Liberal Congress", "DLC"],
  ["eff", "Economic Freedom Fighters", "EFF"],
  ["elfsa", "Economic Liberators Forum South Africa", "ELF-SA"],
  ["f4sd", "Forum 4 Service Delivery", "F4SD"],
  ["free-democrats", "Free Democrats", "FD"],
  ["good", "Good", "GOOD"],
  ["isanco", "Independent South African National Civic Organisation", "ISANCO"],
  ["ifp", "Inkatha Freedom Party", "IFP"],
  ["ncc", "National Coloured Congress", "NCC"],
  ["nfp", "National Freedom Party", "NFP"],
  ["nccm", "Northern Cape Communities Movement", "NCCM"],
  ["ohm", "Organic Humanity Movement", "OHM"],
  ["pac", "Pan Africanist Congress of Azania", "PAC"],
  ["pa", "Patriotic Alliance", "PA"],
  ["pmc", "People's Movement for Change", "PMC"],
  ["rp", "Referendum Party", "RP"],
  ["rise", "Rise Mzansi", "RISE"],
  ["sun", "Sizwe Ummah Nation", "SUN"],
  ["sara", "South African Rainbow Alliance", "SARA"],
  ["sarko", "South African Royal Kingdoms Organization", "SARKO"],
  ["mk", "uMkhonto weSizwe", "MK"],
  ["uat", "United Africans Transformation", "UAT"],
  ["udm", "United Democratic Movement", "UDM"],
  ["uim", "United Independent Movement", "UIM"],
  ["ffplus", "Vryheidsfront Plus", "FF+"],
  ["xiluva", "Xiluva", "XILUVA"]
].map(([id, name, shortName], index) => ({
  id,
  name,
  shortName,
  leaderImage: "",
  color: `hsl(${(index * 43) % 360}, 62%, 38%)`
}));

const municipalitiesByProvince = {
  "Eastern Cape": [
    "Buffalo City Metropolitan Municipality",
    "Nelson Mandela Bay Metropolitan Municipality",
    "Amahlathi Local Municipality",
    "Dr Beyers Naude Local Municipality",
    "Blue Crane Route Local Municipality",
    "Elundini Local Municipality",
    "Emalahleni Local Municipality",
    "Engcobo Local Municipality",
    "Enoch Mgijima Local Municipality",
    "Great Kei Local Municipality",
    "Ingquza Hill Local Municipality",
    "Intsika Yethu Local Municipality",
    "Inxuba Yethemba Local Municipality",
    "King Sabata Dalindyebo Local Municipality",
    "Kouga Local Municipality",
    "Koukamma Local Municipality",
    "Makana Local Municipality",
    "Matatiele Local Municipality",
    "Mbhashe Local Municipality",
    "Mbizana Local Municipality",
    "Mnquma Local Municipality",
    "Ndlambe Local Municipality",
    "Ngqushwa Local Municipality",
    "Ntabankulu Local Municipality",
    "Nyandeni Local Municipality",
    "Port St Johns Local Municipality",
    "Raymond Mhlaba Local Municipality",
    "Sakhisizwe Local Municipality",
    "Senqu Local Municipality",
    "Sundays River Valley Local Municipality",
    "Umzimvubu Local Municipality",
    "Walter Sisulu Local Municipality",
    "Winnie Madikizela-Mandela Local Municipality"
  ],
  "Free State": [
    "Mangaung Metropolitan Municipality",
    "Dihlabeng Local Municipality",
    "Kopanong Local Municipality",
    "Letsemeng Local Municipality",
    "Mafube Local Municipality",
    "Maluti-a-Phofung Local Municipality",
    "Mantsopa Local Municipality",
    "Masilonyana Local Municipality",
    "Matjhabeng Local Municipality",
    "Metsimaholo Local Municipality",
    "Mohokare Local Municipality",
    "Moqhaka Local Municipality",
    "Nala Local Municipality",
    "Ngwathe Local Municipality",
    "Nketoana Local Municipality",
    "Phumelela Local Municipality",
    "Setsoto Local Municipality",
    "Tokologo Local Municipality",
    "Tswelopele Local Municipality"
  ],
  "Gauteng": [
    "City of Ekurhuleni Metropolitan Municipality",
    "City of Johannesburg Metropolitan Municipality",
    "City of Tshwane Metropolitan Municipality",
    "Emfuleni Local Municipality",
    "Lesedi Local Municipality",
    "Merafong City Local Municipality",
    "Midvaal Local Municipality",
    "Mogale City Local Municipality",
    "Rand West City Local Municipality"
  ],
  "KwaZulu-Natal": [
    "eThekwini Metropolitan Municipality",
    "AbaQulusi Local Municipality",
    "Alfred Duma Local Municipality",
    "Big Five Hlabisa Local Municipality",
    "Dannhauser Local Municipality",
    "Dr Nkosazana Dlamini Zuma Local Municipality",
    "eDumbe Local Municipality",
    "eMadlangeni Local Municipality",
    "Endumeni Local Municipality",
    "Greater Kokstad Local Municipality",
    "Impendle Local Municipality",
    "Inkosi Langalibalele Local Municipality",
    "Jozini Local Municipality",
    "KwaDukuza Local Municipality",
    "Mandeni Local Municipality",
    "Maphumulo Local Municipality",
    "Mkhambathini Local Municipality",
    "Mfolozi Local Municipality",
    "Mpofana Local Municipality",
    "Msinga Local Municipality",
    "Msunduzi Local Municipality",
    "Mthonjaneni Local Municipality",
    "Mtubatuba Local Municipality",
    "Ndwedwe Local Municipality",
    "Newcastle Local Municipality",
    "Nkandla Local Municipality",
    "Nongoma Local Municipality",
    "Nquthu Local Municipality",
    "Okhahlamba Local Municipality",
    "Ray Nkonyeni Local Municipality",
    "Richmond Local Municipality",
    "Ubuhlebezwe Local Municipality",
    "Ulundi Local Municipality",
    "uMhlabuyalingana Local Municipality",
    "uMhlathuze Local Municipality",
    "uMlalazi Local Municipality",
    "uMngeni Local Municipality",
    "uMshwathi Local Municipality",
    "Umdoni Local Municipality",
    "Umzumbe Local Municipality",
    "Umvoti Local Municipality",
    "uMuziwabantu Local Municipality",
    "Umzimkhulu Local Municipality",
    "uPhongolo Local Municipality"
  ],
  Limpopo: [
    "Ba-Phalaborwa Local Municipality",
    "Bela-Bela Local Municipality",
    "Blouberg Local Municipality",
    "Collins Chabane Local Municipality",
    "Elias Motsoaledi Local Municipality",
    "Ephraim Mogale Local Municipality",
    "Fetakgomo Tubatse Local Municipality",
    "Greater Giyani Local Municipality",
    "Greater Letaba Local Municipality",
    "Greater Tzaneen Local Municipality",
    "Lephalale Local Municipality",
    "Lepelle-Nkumpi Local Municipality",
    "Makhado Local Municipality",
    "Makhuduthamaga Local Municipality",
    "Maruleng Local Municipality",
    "Modimolle-Mookgophong Local Municipality",
    "Mogalakwena Local Municipality",
    "Molemole Local Municipality",
    "Musina Local Municipality",
    "Polokwane Local Municipality",
    "Thabazimbi Local Municipality",
    "Thulamela Local Municipality"
  ],
  Mpumalanga: [
    "Bushbuckridge Local Municipality",
    "Chief Albert Luthuli Local Municipality",
    "City of Mbombela Local Municipality",
    "Dipaleseng Local Municipality",
    "Dr JS Moroka Local Municipality",
    "Dr Pixley Ka Isaka Seme Local Municipality",
    "Emakhazeni Local Municipality",
    "Emalahleni Local Municipality",
    "Govan Mbeki Local Municipality",
    "Lekwa Local Municipality",
    "Mkhondo Local Municipality",
    "Msukaligwa Local Municipality",
    "Nkomazi Local Municipality",
    "Steve Tshwete Local Municipality",
    "Thembisile Hani Local Municipality",
    "Thaba Chweu Local Municipality",
    "Victor Khanye Local Municipality"
  ],
  "Northern Cape": [
    "Dawid Kruiper Local Municipality",
    "Dikgatlong Local Municipality",
    "Emthanjeni Local Municipality",
    "Gamagara Local Municipality",
    "Ga-Segonyana Local Municipality",
    "Hantam Local Municipality",
    "Joe Morolong Local Municipality",
    "Kai !Garib Local Municipality",
    "Kamiesberg Local Municipality",
    "Kareeberg Local Municipality",
    "Karoo Hoogland Local Municipality",
    "Kgatelopele Local Municipality",
    "Khai-Ma Local Municipality",
    "Magareng Local Municipality",
    "Nama Khoi Local Municipality",
    "Phokwane Local Municipality",
    "Renosterberg Local Municipality",
    "Richtersveld Local Municipality",
    "Siyancuma Local Municipality",
    "Siyathemba Local Municipality",
    "Sol Plaatje Local Municipality",
    "Thembelihle Local Municipality",
    "Tsantsabane Local Municipality",
    "Ubuntu Local Municipality",
    "Umsobomvu Local Municipality"
  ],
  "North West": [
    "City of Matlosana Local Municipality",
    "Ditsobotla Local Municipality",
    "Greater Taung Local Municipality",
    "JB Marks Local Municipality",
    "Kagisano-Molopo Local Municipality",
    "Kgetlengrivier Local Municipality",
    "Lekwa-Teemane Local Municipality",
    "Madibeng Local Municipality",
    "Mahikeng Local Municipality",
    "Mamusa Local Municipality",
    "Maquassi Hills Local Municipality",
    "Moretele Local Municipality",
    "Moses Kotane Local Municipality",
    "Naledi Local Municipality",
    "Ramotshere Moiloa Local Municipality",
    "Ratlou Local Municipality",
    "Rustenburg Local Municipality",
    "Tswaing Local Municipality"
  ],
  "Western Cape": [
    "Beaufort West Local Municipality",
    "Bergrivier Local Municipality",
    "Bitou Local Municipality",
    "Breede Valley Local Municipality",
    "Cape Agulhas Local Municipality",
    "Cederberg Local Municipality",
    "City of Cape Town Metropolitan Municipality",
    "Drakenstein Local Municipality",
    "George Local Municipality",
    "Hessequa Local Municipality",
    "Kannaland Local Municipality",
    "Knysna Local Municipality",
    "Laingsburg Local Municipality",
    "Langeberg Local Municipality",
    "Matzikama Local Municipality",
    "Mossel Bay Local Municipality",
    "Oudtshoorn Local Municipality",
    "Overstrand Local Municipality",
    "Prince Albert Local Municipality",
    "Saldanha Bay Local Municipality",
    "Stellenbosch Local Municipality",
    "Swartland Local Municipality",
    "Swellendam Local Municipality",
    "Theewaterskloof Local Municipality",
    "Witzenberg Local Municipality"
  ]
};

const storageKey = "sa-election-demo-state";

const tabs = document.querySelectorAll(".tab");
const views = document.querySelectorAll(".view");
const voterForm = document.querySelector("#voterForm");
const voterName = document.querySelector("#voterName");
const idNumber = document.querySelector("#idNumber");
const province = document.querySelector("#province");
const municipality = document.querySelector("#municipality");
const voterStatus = document.querySelector("#voterStatus");
const voterMessage = document.querySelector("#voterMessage");
const partySearch = document.querySelector("#partySearch");
const ballotList = document.querySelector("#ballotList");
const selectedParty = document.querySelector("#selectedParty");
const castVote = document.querySelector("#castVote");
const voteMessage = document.querySelector("#voteMessage");
const totalVotes = document.querySelector("#totalVotes");
const barChart = document.querySelector("#barChart");
const resultTable = document.querySelector("#resultTable");
const auditLog = document.querySelector("#auditLog");
const clearAudit = document.querySelector("#clearAudit");

let state = loadState();
let verifiedVoter = null;
let currentChoice = "";

function createEmptyVotes() {
  return parties.reduce((votes, party) => {
    votes[party.id] = 0;
    return votes;
  }, {});
}

function loadState() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return { votes: createEmptyVotes(), votedIds: [], audit: [] };
  const parsed = JSON.parse(saved);
  return {
    votes: { ...createEmptyVotes(), ...parsed.votes },
    votedIds: parsed.votedIds || [],
    audit: parsed.audit || []
  };
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function isValidDatePart(year, month, day) {
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
}

function passesLuhn(value) {
  let sum = 0;
  let shouldDouble = false;

  for (let index = value.length - 1; index >= 0; index -= 1) {
    let digit = Number(value[index]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }

  return sum % 10 === 0;
}

function isValidSaId(value) {
  if (!/^\d{13}$/.test(value)) return false;

  const yy = Number(value.slice(0, 2));
  const month = Number(value.slice(2, 4));
  const day = Number(value.slice(4, 6));
  const currentYear = new Date().getFullYear();
  const currentCentury = Math.floor(currentYear / 100) * 100;
  const yearCandidate = currentCentury + yy;
  const fullYear = yearCandidate > currentYear ? yearCandidate - 100 : yearCandidate;
  const citizenshipDigit = value[10];

  return isValidDatePart(fullYear, month, day) && citizenshipDigit === "0" && passesLuhn(value);
}

function maskId(value) {
  return `${value.slice(0, 6)}*****${value.slice(-2)}`;
}

function setMessage(element, text, type = "") {
  element.className = `message ${type}`.trim();
  element.textContent = text;
}

function addAudit(text) {
  state.audit.unshift({ text, time: new Date().toLocaleString() });
  state.audit = state.audit.slice(0, 12);
  saveState();
  renderAudit();
}

function updateMunicipalities() {
  const list = municipalitiesByProvince[province.value] || [];
  municipality.disabled = !list.length;
  municipality.innerHTML = list.length
    ? `<option value="">Select municipality</option>${list.map((item) => `<option>${item}</option>`).join("")}`
    : `<option value="">Select province first</option>`;
}

function renderBallot() {
  const search = partySearch.value.trim().toLowerCase();
  const visibleParties = parties.filter((party) => {
    return party.name.toLowerCase().includes(search) || party.shortName.toLowerCase().includes(search);
  });

  ballotList.innerHTML = visibleParties.length
    ? visibleParties
        .map(
          (party) => `
            <label class="ballot-option">
              <input type="radio" name="party" value="${party.id}" ${currentChoice === party.id ? "checked" : ""} />
              <span class="leader-photo">
                ${
                  party.leaderImage
                    ? `<img src="${party.leaderImage}" alt="${party.name} leader" />`
                    : `<span>Leader<br />Photo</span>`
                }
              </span>
              <span>
                <span class="party-name">${party.name}</span>
                <span class="party-desc">IEC 2024 national ballot party</span>
              </span>
              <span class="party-mark" style="background:${party.color}">${party.shortName}</span>
            </label>
          `
        )
        .join("")
    : `<p class="message">No party matches your search.</p>`;
}

function verifyVoter(event) {
  event.preventDefault();

  const name = voterName.value.trim();
  const id = idNumber.value.trim();

  if (!name || !isValidSaId(id) || !province.value || !municipality.value) {
    verifiedVoter = null;
    voterStatus.textContent = "Rejected";
    voterStatus.style.color = "var(--red)";
    castVote.disabled = true;
    setMessage(voterMessage, "Voter rejected. Use a name, valid South African citizen ID number, province, and municipality.", "error");
    return;
  }

  if (state.votedIds.includes(id)) {
    verifiedVoter = null;
    voterStatus.textContent = "Already voted";
    voterStatus.style.color = "var(--amber)";
    castVote.disabled = true;
    setMessage(voterMessage, "This ID number has already voted in this demo election.", "error");
    addAudit(`Blocked duplicate vote for ID ${maskId(id)}.`);
    return;
  }

  verifiedVoter = { name, id, province: province.value, municipality: municipality.value };
  voterStatus.textContent = "Verified";
  voterStatus.style.color = "var(--green)";
  castVote.disabled = !currentChoice;
  setMessage(voterMessage, `${name} from ${municipality.value}, ${province.value}, is verified and may vote.`, "success");
  addAudit(`Verified voter ${name} with ID ${maskId(id)} in ${municipality.value}.`);
}

function selectParty(event) {
  const choice = event.target.closest("input[name='party']");
  if (!choice) return;

  currentChoice = choice.value;
  const party = parties.find((item) => item.id === currentChoice);
  selectedParty.textContent = party.shortName;
  castVote.disabled = !verifiedVoter;
  setMessage(voteMessage, `${party.name} selected. Cast the vote when ready.`);
}

function submitVote() {
  if (!verifiedVoter) {
    setMessage(voteMessage, "Verify the voter before casting a vote.", "error");
    return;
  }

  if (!currentChoice) {
    setMessage(voteMessage, "Select one party before casting a vote.", "error");
    return;
  }

  if (state.votedIds.includes(verifiedVoter.id)) {
    setMessage(voteMessage, "Duplicate vote blocked for this ID number.", "error");
    return;
  }

  const party = parties.find((item) => item.id === currentChoice);
  state.votes[currentChoice] += 1;
  state.votedIds.push(verifiedVoter.id);
  saveState();

  setMessage(voteMessage, `Vote captured for ${party.name}. Public results have been updated.`, "success");
  addAudit(`Vote captured for ${party.shortName} from ${verifiedVoter.municipality}.`);

  verifiedVoter = null;
  currentChoice = "";
  voterForm.reset();
  updateMunicipalities();
  selectedParty.textContent = "None";
  voterStatus.textContent = "Not checked";
  voterStatus.style.color = "var(--muted)";
  castVote.disabled = true;
  partySearch.value = "";
  renderBallot();
  renderResults();
}

function renderResults() {
  const total = parties.reduce((sum, party) => sum + (state.votes[party.id] || 0), 0);
  totalVotes.textContent = `${total} vote${total === 1 ? "" : "s"}`;

  const ranked = parties.slice().sort((a, b) => (state.votes[b.id] || 0) - (state.votes[a.id] || 0));

  barChart.innerHTML = ranked
    .map((party) => {
      const count = state.votes[party.id] || 0;
      const percent = total ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <span class="bar-label">${party.shortName}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width:${Math.max(percent, count ? 8 : 0)}%; background:${party.color}">
              ${percent}%
            </div>
          </div>
          <span class="bar-votes">${count} votes</span>
        </div>
      `;
    })
    .join("");

  resultTable.innerHTML = ranked
    .map((party, index) => {
      const count = state.votes[party.id] || 0;
      const percent = total ? ((count / total) * 100).toFixed(1) : "0.0";
      return `
        <div class="result-row">
          <strong>${index + 1}. ${party.name}</strong>
          <span>${count} votes</span>
          <span>${percent}%</span>
        </div>
      `;
    })
    .join("");
}

function renderAudit() {
  if (!state.audit.length) {
    auditLog.innerHTML = `<li class="empty-log">No voting activity yet.</li>`;
    return;
  }

  auditLog.innerHTML = state.audit
    .map((entry) => `<li><strong>${entry.time}</strong> - ${entry.text}</li>`)
    .join("");
}

function switchView(viewId) {
  tabs.forEach((tab) => tab.classList.toggle("active", tab.dataset.view === viewId));
  views.forEach((view) => view.classList.toggle("active", view.id === viewId));
  if (viewId === "resultsView") renderResults();
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => switchView(tab.dataset.view));
});

province.addEventListener("change", updateMunicipalities);
partySearch.addEventListener("input", renderBallot);
voterForm.addEventListener("submit", verifyVoter);
ballotList.addEventListener("change", selectParty);
castVote.addEventListener("click", submitVote);
clearAudit.addEventListener("click", () => {
  state.audit = [];
  saveState();
  renderAudit();
});

renderBallot();
renderResults();
renderAudit();
updateMunicipalities();
