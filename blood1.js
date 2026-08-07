// Store donors and campaigns in localStorage
let donors = JSON.parse(localStorage.getItem("donors")) || [];
let campaigns = JSON.parse(localStorage.getItem("campaigns")) || [];

// Make functions available globally
window.showSection = showSection;
window.registerDonor = registerDonor;
window.editDonor = editDonor;
window.deleteDonor = deleteDonor;
window.searchDonors = searchDonors;
window.createCampaign = createCampaign;
window.editCampaign = editCampaign;
window.deleteCampaign = deleteCampaign;

// Show active section
function showSection(sectionId) {
  document.querySelectorAll("section").forEach((section) => {
    section.classList.remove("active");
  });
  document.getElementById(sectionId).classList.add("active");
}

// Generate unique ID
function generateId() {
  return "ID" + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Register new donor
function registerDonor(event) {
  event.preventDefault();

  const donorId = document.getElementById("donor-id").value;
  const donor = {
    id: donorId || generateId(),
    name: document.getElementById("name").value,
    age: document.getElementById("age").value,
    bloodGroup: document.getElementById("blood-group").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value,
  };

  if (donorId) {
    // Update existing donor
    const index = donors.findIndex((d) => d.id === donorId);
    donors[index] = donor;
    document.getElementById("donor-form-title").textContent =
      "Donor Registration";
  } else {
    // Add new donor
    donors.push(donor);
  }

  localStorage.setItem("donors", JSON.stringify(donors));

  event.target.reset();
  document.getElementById("donor-id").value = "";
  alert(
    donorId
      ? "Donor updated successfully!"
      : "Donor registered successfully! Donor ID: " + donor.id,
  );
  displayDonors();
}

// Edit donor
function editDonor(donorId) {
  const donor = donors.find((d) => d.id === donorId);
  if (donor) {
    document.getElementById("donor-id").value = donor.id;
    document.getElementById("name").value = donor.name;
    document.getElementById("age").value = donor.age;
    document.getElementById("blood-group").value = donor.bloodGroup;
    document.getElementById("phone").value = donor.phone;
    document.getElementById("address").value = donor.address;
    document.getElementById("donor-form-title").textContent = "Edit Donor";
    showSection("donor-registration");
  }
}

// Delete donor
function deleteDonor(donorId) {
  if (confirm("Are you sure you want to delete this donor?")) {
    donors = donors.filter((donor) => donor.id !== donorId);
    localStorage.setItem("donors", JSON.stringify(donors));
    displayDonors();
  }
}

// Display donors in table
function displayDonors(donorsList = donors) {
  const tbody = document.getElementById("donors-list");
  tbody.innerHTML = "";

  donorsList.forEach((donor) => {
    const row = document.createElement("tr");
    row.innerHTML = `
            <td>${donor.id}</td>
            <td>${donor.name}</td>
            <td>${donor.age}</td>
            <td>${donor.bloodGroup}</td>
            <td>${donor.phone}</td>
            <td>${donor.address}</td>
            <td>
                <button onclick="editDonor('${donor.id}')" class="edit-btn">Edit</button>
                <button onclick="deleteDonor('${donor.id}')" class="delete-btn">Delete</button>
            </td>
        `;
    tbody.appendChild(row);
  });
}

// Search donors by blood group
function searchDonors() {
  const searchTerm = document
    .getElementById("search-donor")
    .value.toUpperCase();
  const filteredDonors = donors.filter((donor) =>
    donor.bloodGroup.toUpperCase().includes(searchTerm),
  );
  displayDonors(filteredDonors);
}

// Create or update campaign
function createCampaign(event) {
  event.preventDefault();

  const campaignId = document.getElementById("campaign-id").value;
  const campaign = {
    id: campaignId || generateId(),
    name: document.getElementById("campaign-name").value,
    date: document.getElementById("campaign-date").value,
    location: document.getElementById("campaign-location").value,
    description: document.getElementById("campaign-description").value,
  };

  if (campaignId) {
    // Update existing campaign
    const index = campaigns.findIndex((c) => c.id === campaignId);
    campaigns[index] = campaign;
    document.getElementById("campaign-form-title").textContent =
      "Create Campaign";
  } else {
    // Add new campaign
    campaigns.push(campaign);
  }

  localStorage.setItem("campaigns", JSON.stringify(campaigns));

  event.target.reset();
  document.getElementById("campaign-id").value = "";
  alert(
    campaignId
      ? "Campaign updated successfully!"
      : "Campaign created successfully!",
  );
  displayCampaigns();
}

// Edit campaign
function editCampaign(campaignId) {
  const campaign = campaigns.find((c) => c.id === campaignId);
  if (campaign) {
    document.getElementById("campaign-id").value = campaign.id;
    document.getElementById("campaign-name").value = campaign.name;
    document.getElementById("campaign-date").value = campaign.date;
    document.getElementById("campaign-location").value = campaign.location;
    document.getElementById("campaign-description").value =
      campaign.description;
    document.getElementById("campaign-form-title").textContent =
      "Edit Campaign";
    showSection("campaign");
    window.scrollTo(0, 0);
  }
}

// Delete campaign
function deleteCampaign(campaignId) {
  if (confirm("Are you sure you want to delete this campaign?")) {
    campaigns = campaigns.filter((campaign) => campaign.id !== campaignId);
    localStorage.setItem("campaigns", JSON.stringify(campaigns));
    displayCampaigns();
  }
}

// Display campaigns
function displayCampaigns() {
  const campaignsList = document.getElementById("campaigns-list");
  campaignsList.innerHTML = "";

  campaigns.forEach((campaign) => {
    const card = document.createElement("div");
    card.className = "campaign-card";
    card.innerHTML = `
            <h3>${campaign.name}</h3>
            <p><strong>Date:</strong> ${campaign.date}</p>
            <p><strong>Location:</strong> ${campaign.location}</p>
            <p>${campaign.description}</p>
            <div class="campaign-actions">
                <button onclick="editCampaign('${campaign.id}')" class="edit-btn">Edit</button>
                <button onclick="deleteCampaign('${campaign.id}')" class="delete-btn">Delete</button>
            </div>
        `;
    campaignsList.appendChild(card);
  });
}

// Initialize displays
document.addEventListener("DOMContentLoaded", () => {
  displayDonors();
  displayCampaigns();
});
