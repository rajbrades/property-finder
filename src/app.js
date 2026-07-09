const properties = [
  {
    id: 1,
    name: 'Kierland Low-HOA Townhome',
    area: 'Kierland / Scottsdale Quarter',
    price: 685000,
    beds: 3,
    baths: 2.5,
    hoa: 185,
    dom: 74,
    priceDrop: 35000,
    driveToTenX: 6,
    strAllowed: '30+ day minimum likely; verify HOA docs',
    propertyType: 'Townhome',
    highlights: ['Low maintenance', 'Executive-friendly', 'Walkable dining'],
    risks: ['HOA lease language must be reviewed', 'Smaller outdoor area'],
    scores: { deal: 78, hoa: 82, corporate: 93, str: 72, downside: 84 },
  },
  {
    id: 2,
    name: 'No-HOA Central Scottsdale Ranch',
    area: 'Central Scottsdale',
    price: 815000,
    beds: 4,
    baths: 2,
    hoa: 0,
    dom: 91,
    priceDrop: 60000,
    driveToTenX: 14,
    strAllowed: 'City compliance required; no HOA friction',
    propertyType: 'Single-family',
    highlights: ['No HOA', 'Pool upside', 'Strong STR flexibility'],
    risks: ['Higher capex exposure', 'Pool operating costs'],
    scores: { deal: 86, hoa: 98, corporate: 82, str: 88, downside: 79 },
  },
  {
    id: 3,
    name: 'Old Town Condo With Price Drop',
    area: 'Old Town Scottsdale',
    price: 465000,
    beds: 2,
    baths: 2,
    hoa: 425,
    dom: 118,
    priceDrop: 45000,
    driveToTenX: 24,
    strAllowed: 'High HOA restriction risk',
    propertyType: 'Condo',
    highlights: ['Tourism demand', 'Lower entry price', 'Long DOM'],
    risks: ['High HOA', 'Corporate commute weaker', 'Rental caps likely'],
    scores: { deal: 74, hoa: 39, corporate: 54, str: 68, downside: 61 },
  },
];

const weights = { deal: 25, hoa: 20, corporate: 20, str: 20, downside: 15 };
let state = { maxHoa: 250, maxDrive: 20, selectedId: 2 };

function currency(value) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

function blendedScore(scores) {
  return Math.round(Object.entries(weights).reduce((sum, [key, weight]) => sum + scores[key] * (weight / 100), 0));
}

function filteredProperties() {
  return properties
    .filter((property) => property.hoa <= state.maxHoa && property.driveToTenX <= state.maxDrive)
    .sort((a, b) => blendedScore(b.scores) - blendedScore(a.scores));
}

function render() {
  const filtered = filteredProperties();
  const selected = properties.find((property) => property.id === state.selectedId) || filtered[0] || properties[0];
  const top = filtered[0];
  document.getElementById('app').innerHTML = `
    <section class="hero">
      <div>
        <p class="eyebrow">Scottsdale Corporate + STR Finder</p>
        <h1>Rank low-HOA properties that can work for you, 10X Health lodging, and rental income.</h1>
        <p class="heroCopy">This prototype prioritizes deal quality, low HOA friction, 10X Health corporate housing fit, short-term rental upside, and long-term downside protection.</p>
      </div>
      <div class="heroCard">
        <span>Top blended score</span>
        <strong>${top ? blendedScore(top.scores) : '—'}</strong>
        <small>${top ? top.name : 'No properties match current filters'}</small>
      </div>
    </section>
    <section class="controls">
      <label>Max HOA: <strong>${currency(state.maxHoa)}/mo</strong><input id="maxHoa" type="range" min="0" max="700" step="25" value="${state.maxHoa}" /></label>
      <label>Max drive to 10X: <strong>${state.maxDrive} min</strong><input id="maxDrive" type="range" min="5" max="35" step="1" value="${state.maxDrive}" /></label>
    </section>
    <section class="layout">
      <div class="list">
        <h2>Deal shortlist</h2>
        ${filtered.length === 0 ? '<p class="empty">No matches. Increase HOA or commute limits.</p>' : ''}
        ${filtered.map((property) => `
          <button class="propertyCard ${property.id === selected.id ? 'active' : ''}" data-property-id="${property.id}">
            <span class="score">${blendedScore(property.scores)}</span>
            <div><strong>${property.name}</strong><small>${property.area} · ${property.beds}BR/${property.baths}BA · ${property.driveToTenX} min to 10X</small></div>
          </button>`).join('')}
      </div>
      <article class="detail">
        <div class="detailHeader"><div><p class="eyebrow">Selected property</p><h2>${selected.name}</h2><p>${selected.area} · ${selected.propertyType}</p></div><div class="bigScore">${blendedScore(selected.scores)}</div></div>
        <div class="metrics">
          ${metric('Price', currency(selected.price))}
          ${metric('HOA', `${currency(selected.hoa)}/mo`)}
          ${metric('DOM', `${selected.dom} days`)}
          ${metric('Price drop', currency(selected.priceDrop))}
        </div>
        <div class="scoreGrid">${Object.entries(selected.scores).map(([key, value]) => `<div class="scoreRow"><span>${key}</span><div><i style="width:${value}%"></i></div><strong>${value}</strong></div>`).join('')}</div>
        <div class="notes">
          <div><h3>Why it works</h3><ul>${selected.highlights.map((item) => `<li>${item}</li>`).join('')}</ul></div>
          <div><h3>Risks to verify</h3><ul>${selected.risks.map((item) => `<li>${item}</li>`).join('')}</ul></div>
        </div>
        <section class="strategy"><h3>Recommended strategy</h3><p>Underwrite this as a furnished mid-term corporate rental first, STR overflow second, and long-term rental fallback third. Confirm HOA lease language and Scottsdale STR compliance before offering.</p><p><strong>Rental note:</strong> ${selected.strAllowed}</p></section>
      </article>
    </section>`;
  bindEvents();
}

function metric(label, value) {
  return `<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
}

function bindEvents() {
  document.getElementById('maxHoa').addEventListener('input', (event) => { state.maxHoa = Number(event.target.value); render(); });
  document.getElementById('maxDrive').addEventListener('input', (event) => { state.maxDrive = Number(event.target.value); render(); });
  document.querySelectorAll('[data-property-id]').forEach((button) => {
    button.addEventListener('click', () => { state.selectedId = Number(button.dataset.propertyId); render(); });
  });
}

render();
