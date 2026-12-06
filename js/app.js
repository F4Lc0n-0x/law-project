
// ===================================
// 1. LOCAL STORAGE FUNCTIONS
// ===================================

function saveData(key, data) {

    localStorage.setItem(
        key,
        JSON.stringify(data)
    );

}

function getData(key) {

    const data = localStorage.getItem(key);

    return data ? JSON.parse(data) : [];

}


// ===================================
// 2. SAMPLE DATA
// ===================================

const sampleClients = [

    {
        id: 1,
        name: "Ahmed Mohamed",
        phone: "0551234567",
        email: "ahmed@gmail.com"
    },

    {
        id: 2,
        name: "Ali Hassan",
        phone: "0559876543",
        email: "ali@gmail.com"
    },

    {
        id: 3,
        name: "Omar Khaled",
        phone: "0551112233",
        email: "omar@gmail.com"
    }

];


const sampleCases = [

    {
        id: 1,
        title: "Property Dispute",
        client: "Ahmed Mohamed",
        status: "Open"
    },

    {
        id: 2,
        title: "Contract Dispute",
        client: "Ali Hassan",
        status: "Closed"
    },

    {
        id: 3,
        title: "Family Case",
        client: "Omar Khaled",
        status: "Pending"
    }

];


const sampleAppointments = [

    {
        title: "Client Meeting",
        date: "2026-12-10"
    },

    {
        title: "Court Hearing",
        date: "2026-12-15"
    }

];


const sampleDocuments = [

    {
        name: "Contract.pdf",
        type: "Legal Contract"
    },

    {
        name: "Case Report.pdf",
        type: "Case Report"
    }

];


// ===================================
// 3. INITIALIZE LOCAL STORAGE
// ===================================

function initializeData() {

    if (localStorage.getItem("clients") === null) {
        saveData("clients", sampleClients);
    }

    if (localStorage.getItem("cases") === null) {
        saveData("cases", sampleCases);
    }

    if (localStorage.getItem("appointments") === null) {
        saveData("appointments", sampleAppointments);
    }

    if (localStorage.getItem("documents") === null) {
        saveData("documents", sampleDocuments);
    }

}

initializeData();


// ===================================
// 4. LOGIN SYSTEM
// ===================================

const loginButton = document.getElementById("login-btn");

loginButton.addEventListener("click", function() {

    const username =
        document.getElementById("username").value;

    const password =
        document.getElementById("password").value;

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        document.getElementById("login-section")
            .classList.add("hidden");

        document.getElementById("app-section")
            .classList.remove("hidden");

        document.getElementById("login-error")
            .textContent = "";

        showSection("dashboard");

        renderAll();

    }

    else {

        document.getElementById("login-error")
            .textContent = "Invalid username or password!";

    }

});


// ===================================
// 5. LOGOUT
// ===================================

document.getElementById("logout-btn")
    .addEventListener("click", function() {

        document.getElementById("app-section")
            .classList.add("hidden");

        document.getElementById("login-section")
            .classList.remove("hidden");

        document.getElementById("username").value = "";

        document.getElementById("password").value = "";

    });


// ===================================
// 6. NAVIGATION
// ===================================

const navButtons = document.querySelectorAll(".nav-btn");

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const sectionId = button.dataset.section;

        showSection(sectionId);

    });

});


function showSection(sectionId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {

        page.classList.add("hidden");

    });

    document.getElementById(sectionId)
        .classList.remove("hidden");


    navButtons.forEach(function(button) {

        button.classList.remove("active");

        if (button.dataset.section === sectionId) {

            button.classList.add("active");

        }

    });

}


// ===================================
// 7. RENDER CLIENTS
// ===================================

function renderClients() {

    const clients = getData("clients");

    const table = document.getElementById("clients-table");

    table.innerHTML = "";

    clients.forEach(function(client) {

        const row = document.createElement("tr");

        [client.id, client.name, client.phone, client.email]
            .forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

        table.appendChild(row);

    });

}


// ===================================
// 8. RENDER CASES
// ===================================

function renderCases() {

    const cases = getData("cases");

    const table = document.getElementById("cases-table");

    table.innerHTML = "";

    cases.forEach(function(caseItem) {

        const row = document.createElement("tr");

        [
            caseItem.id,
            caseItem.title,
            caseItem.client,
            caseItem.status
        ].forEach(function(value) {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

}


// ===================================
// 9. RENDER APPOINTMENTS
// ===================================

function renderAppointments() {

    const appointments = getData("appointments");

    const table = document.getElementById("appointments-table");

    table.innerHTML = "";

    appointments.forEach(function(appointment) {

        const row = document.createElement("tr");

        [appointment.title, appointment.date]
            .forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

        table.appendChild(row);

    });

}


// ===================================
// 10. RENDER DOCUMENTS
// ===================================

function renderDocuments() {

    const documents = getData("documents");

    const table = document.getElementById("documents-table");

    table.innerHTML = "";

    documents.forEach(function(documentItem) {

        const row = document.createElement("tr");

        [documentItem.name, documentItem.type]
            .forEach(function(value) {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

        table.appendChild(row);

    });

}


// ===================================
// 11. UPDATE DASHBOARD
// ===================================

function updateDashboard() {

    const clients = getData("clients");

    const cases = getData("cases");

    const appointments = getData("appointments");

    const documents = getData("documents");


    document.getElementById("total-clients")
        .textContent = clients.length;

    document.getElementById("total-cases")
        .textContent = cases.length;

    document.getElementById("total-appointments")
        .textContent = appointments.length;

    document.getElementById("total-documents")
        .textContent = documents.length;


    // Update Reports

    document.getElementById("report-clients")
        .textContent = clients.length;

    document.getElementById("report-cases")
        .textContent = cases.length;

    document.getElementById("report-appointments")
        .textContent = appointments.length;

    document.getElementById("report-documents")
        .textContent = documents.length;

}


// ===================================
// 12. RENDER ALL SECTIONS
// ===================================

function renderAll() {

    renderClients();

    renderCases();

    renderAppointments();

    renderDocuments();

    updateDashboard();

}
