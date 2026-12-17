// Appliances and Recommendations
const appliances = [
  { id: 1, name: "Air Conditioner (1.5 Ton)", category: "cooling", avgWattage: 1500, icon: "❄️", description: "1.5 ton split AC (most common)" },
  { id: 2, name: "Fan", category: "cooling", avgWattage: 75, icon: "🌀", description: "Standard ceiling fan" },
  { id: 3, name: "Air Cooler", category: "cooling", avgWattage: 200, icon: "💨", description: "Desert/room air cooler" },
  { id: 4, name: "Refrigerator (Double Door)", category: "kitchen", avgWattage: 300, icon: "🧊", description: "Standard double door fridge" },
  { id: 5, name: "TV (43\")", category: "entertainment", avgWattage: 120, icon: "📺", description: "43 inch LED television" },
  { id: 6, name: "Washing Machine", category: "laundry", avgWattage: 500, icon: "🧺", description: "Semi/fully automatic washer" },
  { id: 7, name: "Water Heater/Geyser", category: "heating", avgWattage: 2000, icon: "♨️", description: "Electric water geyser" },
  { id: 8, name: "Microwave Oven", category: "kitchen", avgWattage: 800, icon: "🍽️", description: "Standard microwave oven" },
  { id: 9, name: "Induction Stove on Cooktop", category: "kitchen", avgWattage: 2000, icon: "🍳", description: "Induction cooking stove" },
  { id: 10, name: "Tube Lights (4)", category: "lighting", avgWattage: 80, icon: "💡", description: "Set of 4 LED tube lights" },
  { id: 11, name: "CFL Bulbs (6)", category: "lighting", avgWattage: 80, icon: "🔆", description: "Set of 6 CFL bulbs" },
  { id: 12, name: "Laptop", category: "electronics", avgWattage: 65, icon: "💻", description: "Average laptop computer" },
  { id: 13, name: "Desktop Computer", category: "electronics", avgWattage: 300, icon: "🖥️", description: "Desktop PC with monitor" },
  { id: 14, name: "Iron", category: "appliances", avgWattage: 1000, icon: "🧼", description: "Electric clothes iron" },
  { id: 15, name: "Water Purifier", category: "appliances", avgWattage: 60, icon: "🚰", description: "RO water purifier" },
];

const recommendations = [
  { appliance: "Air Conditioner", tip: "Set AC to 24°C", savings: 5000, description: "Each degree lower increases energy consumption by 6%.", icon: "❄️" },
  { appliance: "Fan", tip: "Use energy-efficient ceiling fans", savings: 1000, description: "BLDC fans consume 40% less energy.", icon: "🌀" },
  { appliance: "Refrigerator", tip: "Keep refrigerator door closed", savings: 1200, description: "Frequent opening increases compressor cycles.", icon: "🧊" },
  { appliance: "TV", tip: "Turn off TV when not in use", savings: 600, description: "Standby power adds unnecessary cost.", icon: "📺" },
  { appliance: "Lighting", tip: "Use LED bulbs", savings: 2000, description: "LEDs consume 80% less energy than incandescent bulbs.", icon: "💡" }
];

const electricityRates = {
  'National Average': 4.0,
  'Delhi': 3.5,
  'Mumbai': 5.5,
  'Bangalore': 4.5,
  'Chennai': 3.0,
  'Kolkata': 4.2,
  'Hyderabad': 3.8,
  'Custom': 4.0
};

let selectedAppliances = [];

window.addEventListener('load', () => {
  loadAppliances();
  updateElectricityRate();
});

// Section Control
function showSection(id) {
  ['hero-section', 'appliance-section', 'settings-section', 'results-section'].forEach(section => {
    document.getElementById(section).classList.add('hidden');
  });

  const el = document.getElementById(id);
  el.classList.remove('hidden');
  el.scrollIntoView({ behavior: 'smooth' });
}

function showHeroSection() { showSection('hero-section'); }
function showApplianceSection() {
  showSection('appliance-section');
  updateSelectedAppliancesList();
}
function showSettingsSection() {
  if (selectedAppliances.length === 0) return alert('Please select at least one appliance.');
  showSection('settings-section');
}
function showResultsSection() { showSection('results-section'); }

// Load appliance cards
function loadAppliances() {
  const grid = document.getElementById('appliances-grid');
  const categories = [...new Set(appliances.map(app => app.category))];
  grid.innerHTML = categories.map(category => {
    const items = appliances.filter(app => app.category === category).map(app => `
      <div class="appliance-card" id="appliance-${app.id}" onclick="toggleAppliance(${app.id})">
        <div class="flex justify-between">
          <div class="flex space-x-3">
            <span class="text-2xl">${app.icon}</span>
            <div>
              <h4 class="font-semibold">${app.name}</h4>
              <p class="text-sm text-gray-500">${app.description}</p>
            </div>
          </div>
          <span class="text-sm">${app.avgWattage}W</span>
        </div>
        <div class="hidden mt-3" id="usage-input-${app.id}">
          <label class="block text-sm">Daily Usage (hours)</label>
          <input type="number" min="0" max="24" step="0.5" value="8" onchange="updateApplianceHours(${app.id}, this.value)" onclick="event.stopPropagation()" class="form-input">
        </div>
      </div>
    `).join('');
    return `<div><h3 class="text-xl font-semibold mb-3 capitalize">${category}</h3><div class="grid grid-cols-1 md:grid-cols-2 gap-4">${items}</div></div>`;
  }).join('');
}

function toggleAppliance(id) {
  const app = appliances.find(a => a.id === id);
  const index = selectedAppliances.findIndex(a => a.id === id);
  const card = document.getElementById(`appliance-${id}`);
  const input = document.getElementById(`usage-input-${id}`);

  if (index >= 0) {
    selectedAppliances.splice(index, 1);
    card.classList.remove('selected');
    input.classList.add('hidden');
  } else {
    selectedAppliances.push({ ...app, hours: 8 });
    card.classList.add('selected');
    input.classList.remove('hidden');
  }
  updateSelectedAppliancesList();
  document.getElementById('next-button').disabled = selectedAppliances.length === 0;
}

function updateApplianceHours(id, hours) {
  const app = selectedAppliances.find(a => a.id === id);
  if (app) app.hours = parseFloat(hours) || 0;
  updateSelectedAppliancesList();
}

function updateSelectedAppliancesList() {
  const container = document.getElementById('selected-appliances');
  if (!selectedAppliances.length) {
    container.innerHTML = '<p class="text-gray-500 text-center py-8">No appliances selected yet</p>';
    return;
  }
  container.innerHTML = selectedAppliances.map(app => `
    <div class="flex justify-between p-2 bg-gray-50 rounded">
      <div class="flex space-x-2"><span>${app.icon}</span><span>${app.name}</span></div>
      <span class="text-xs text-gray-500">${app.hours}h/day</span>
    </div>
  `).join('');
}

function updateElectricityRate() {
  const location = document.getElementById('location-select').value;
  const rateInput = document.getElementById('electricity-rate');
  if (location !== 'Custom') {
    rateInput.value = electricityRates[location];
    rateInput.readOnly = true;
  } else {
    rateInput.readOnly = false;
  }
}

function calculateAndShowResults() {
  const rate = parseFloat(document.getElementById('electricity-rate').value);
  if (!rate || rate <= 0) return alert('Please enter a valid electricity rate.');

  const totalUsage = selectedAppliances.reduce((sum, app) => sum + (app.avgWattage * app.hours * 30 / 1000), 0);
  const totalMonthlyCost = totalUsage * rate;
  const totalAnnualCost = totalMonthlyCost * 12;

  document.getElementById('metrics-cards').innerHTML = `
    <div class="metric-card metric-card-blue">⚡ ${totalUsage.toFixed(1)} kWh/month</div>
    <div class="metric-card metric-card-green">💰 ₹${totalMonthlyCost.toFixed(2)}/month</div>
    <div class="metric-card metric-card-purple">📅 ₹${totalAnnualCost.toFixed(2)}/year</div>
  `;

  document.getElementById('appliance-breakdown').innerHTML = selectedAppliances.map(app => {
    const usage = (app.avgWattage * app.hours * 30 / 1000);
    const cost = usage * rate;
    const percentage = ((usage / totalUsage) * 100).toFixed(1);
    return `
      <div class="flex justify-between items-center mb-2">
        <div class="flex items-center space-x-2">
          <span class="text-xl">${app.icon}</span>
          <div>
            <div class="font-semibold">${app.name}</div>
            <div class="text-sm text-gray-500">${usage.toFixed(1)} kWh/month</div>
          </div>
        </div>
        <div class="font-bold">₹${cost.toFixed(2)}</div>
      </div>
      <div class="progress-bar mt-2">
        <div class="progress-fill" style="width: ${percentage}%;"></div>
      </div>
    `;
  }).join('');

  // Benchmark Comparison
  const nationalAverage = 250, efficientHome = 180;
  document.getElementById('comparison-section').innerHTML = `
    <div class="metric-card metric-card-blue"><div class="text-xl font-semibold mb-2">🏠 Your Home</div><div class="text-2xl">${totalUsage.toFixed(1)} kWh/month</div></div>
    <div class="metric-card metric-card-green"><div class="text-xl font-semibold mb-2">🇮🇳 National Avg</div><div class="text-2xl">${nationalAverage} kWh/month</div></div>
    <div class="metric-card metric-card-purple"><div class="text-xl font-semibold mb-2">💡 Efficient Home</div><div class="text-2xl">${efficientHome} kWh/month</div></div>
  `;

  // Tips
  const selectedNames = selectedAppliances.map(app => app.name);
  const tipsHTML = recommendations
    .filter(rec => selectedNames.some(name => name.includes(rec.appliance)))
    .map(rec => `
      <div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-2">
        <div class="flex justify-between items-center">
          <div class="font-semibold">${rec.icon} ${rec.tip}</div>
          <div class="bg-green-200 text-green-800 text-xs px-2 py-1 rounded-full font-semibold">
            Up to ₹${rec.savings}/year
          </div>
        </div>
        <div class="text-green-700 text-sm mt-1">${rec.description}</div>
      </div>
    `).join('');
  document.getElementById('recommendations-section').innerHTML = tipsHTML || '<p class="text-gray-500">No recommendations for selected appliances.</p>';

  // Chart
  const labels = selectedAppliances.map(app => app.name);
  const usageData = selectedAppliances.map(app => (app.avgWattage * app.hours * 30 / 1000).toFixed(1));
  if (window.usageChart) window.usageChart.destroy();
  const ctx = document.getElementById('usage-chart').getContext('2d');
  window.usageChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels,
      datasets: [{ data: usageData, backgroundColor: ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'] }]
    },
    options: { plugins: { legend: { position: 'bottom' } } }
  });

  // Report Info
  document.getElementById('report-home-type').textContent = document.getElementById('home-type').value.toUpperCase();
  document.getElementById('report-location').textContent = document.getElementById('location-select').value;
  document.getElementById('report-rate').textContent = rate.toFixed(2);
  document.getElementById('report-date').textContent = new Date().toLocaleDateString();

  showResultsSection();
  
}

function downloadPDF() {
  const original = document.getElementById('results-section');
  const clone = original.cloneNode(true);

  // Clean layout
  clone.style.width = '800px';
  clone.style.margin = '0 auto';
  clone.style.padding = '20px';
  clone.style.background = '#ffffff';
  clone.style.color = '#000000';

  // Remove buttons and controls
  clone.querySelectorAll('.no-print, button, select, input').forEach(el => el.remove());

  // Convert canvas chart to image
  const originalCanvas = document.getElementById('usage-chart');
  const cloneCanvas = clone.querySelector('#usage-chart');

  if (originalCanvas && cloneCanvas) {
    const imageData = originalCanvas.toDataURL('image/png');
    const image = document.createElement('img');
    image.src = imageData;
    image.style.width = '100%';
    image.style.maxHeight = '300px';
    cloneCanvas.replaceWith(image);
  }

  // Offscreen container for rendering
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '-9999px';
  container.appendChild(clone);
  document.body.appendChild(container);

  const opt = {
    margin:       [0.5, 0.5],
    filename:     'Energy_Usage_Report.pdf',
    image:        { type: 'jpeg', quality: 1 },
    html2canvas:  { scale: 2, useCORS: true },
    jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
  };

  html2pdf().from(clone).set(opt).save().then(() => {
    document.body.removeChild(container);
  });
}