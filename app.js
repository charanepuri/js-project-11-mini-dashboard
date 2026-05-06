// LOGIN AUTHENTICATION

const loginBtn = document.getElementById("loginBtn");
const loginContainer = document.getElementById("loginContainer");
const dashboard = document.getElementById("dashboard");
const loginMessage = document.getElementById("loginMessage");

loginBtn.addEventListener("click", () => {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {

        loginContainer.classList.add("hidden");
        dashboard.classList.remove("hidden");

    } else {

        loginMessage.textContent = "Invalid Credentials";

    }

});

// THEME PERSISTENCE

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

});

// DASHBOARD DATA

const usersCount = document.getElementById("usersCount");
const revenueCount = document.getElementById("revenueCount");
const ordersCount = document.getElementById("ordersCount");
const growthCount = document.getElementById("growthCount");

let dashboardData = {
    users: 1200,
    revenue: 18500,
    orders: 320,
    growth: 12
};

function updateDashboardStats() {

    dashboardData.users += Math.floor(Math.random() * 20);
    dashboardData.revenue += Math.floor(Math.random() * 1000);
    dashboardData.orders += Math.floor(Math.random() * 10);
    dashboardData.growth = (Math.random() * 20).toFixed(1);

    usersCount.textContent = dashboardData.users;
    revenueCount.textContent = `$${dashboardData.revenue}`;
    ordersCount.textContent = dashboardData.orders;
    growthCount.textContent = `${dashboardData.growth}%`;

}

updateDashboardStats();

// REVENUE CHART

const revenueChart = new Chart(document.getElementById("revenueChart"), {

    type: "line",

    data: {

        labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],

        datasets: [{
            label: "Revenue",
            data: [1000, 2200, 3000, 4200, 5000, 6200],
            borderWidth: 3,
            fill: true,
            tension: 0.4
        }]

    }

});

// ORDERS CHART

const ordersChart = new Chart(document.getElementById("ordersChart"), {

    type: "bar",

    data: {

        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],

        datasets: [{
            label: "Orders",
            data: [12, 19, 8, 15, 22, 17],
            borderWidth: 1
        }]

    }

});

// ACTIVITY SECTION

const activityList = document.getElementById("activityList");

const activities = [
    "New customer joined",
    "Revenue updated",
    "New order placed",
    "Payment received",
    "Dashboard synced"
];

function addActivity() {

    const li = document.createElement("li");

    li.textContent = activities[
        Math.floor(Math.random() * activities.length)
    ];

    activityList.prepend(li);

    if (activityList.children.length > 6) {
        activityList.removeChild(activityList.lastChild);
    }

}

setInterval(() => {

    updateDashboardStats();
    addActivity();

}, 4000);

// SEARCH FILTER

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    const activitiesItems = document.querySelectorAll("#activityList li");

    activitiesItems.forEach(item => {

        if (item.textContent.toLowerCase().includes(searchValue)) {
            item.style.display = "block";
        } else {
            item.style.display = "none";
        }

    });

});

// DOWNLOAD REPORT

const downloadBtn = document.getElementById("downloadBtn");

downloadBtn.addEventListener("click", () => {

    const report = `
Dashboard Report

Users: ${dashboardData.users}
Revenue: $${dashboardData.revenue}
Orders: ${dashboardData.orders}
Growth: ${dashboardData.growth}%
    `;

    const blob = new Blob([report], {
        type: "text/plain"
    });

    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);

    link.download = "dashboard-report.txt";

    link.click();

});

// LIVE API INTEGRATION

async function fetchUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        const users = await response.json();

        const apiUsers = document.getElementById("apiUsers");

        users.slice(0, 5).forEach(user => {

            const li = document.createElement("li");

            li.textContent = user.name;

            apiUsers.appendChild(li);

        });

    } catch (error) {

        console.log(error);

    }

}

fetchUsers();
