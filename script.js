
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();





// CARECONNECT DAILY REPORT - FICTIONAL SAMPLE DATA

const hospitalPatients = [
    { id: 1, date: "2026-11-26" },
    { id: 2, date: "2026-11-26" },
    { id: 3, date: "2026-11-26" },
    { id: 4, date: "2026-11-26" },
    { id: 5, date: "2026-11-26" }
];

const hospitalAppointments = [
    { id: 1, date: "2026-11-26" },
    { id: 2, date: "2026-11-26" },
    { id: 3, date: "2026-11-26" },
    { id: 4, date: "2026-11-25" }
];

const hospitalLabTests = [
    { id: 1, date: "2026-11-26", status: "Completed" },
    { id: 2, date: "2026-11-26", status: "Completed" },
    { id: 3, date: "2026-11-26", status: "Pending" },
    { id: 4, date: "2026-11-26", status: "Pending" },
    { id: 5, date: "2026-11-25", status: "Completed" }
];

// CALCULATE AND DISPLAY THE DAILY REPORT

function generateDailyReport() {
    const dateInput = document.getElementById("reportDate");

    if (!dateInput) return;

    const selectedDate = dateInput.value;

    const patients = hospitalPatients.filter(
        patient => patient.date === selectedDate
    ).length;

    const appointments = hospitalAppointments.filter(
        appointment => appointment.date === selectedDate
    ).length;

    const completed = hospitalLabTests.filter(
        test => test.date === selectedDate &&
                test.status === "Completed"
    ).length;

    const pending = hospitalLabTests.filter(
        test => test.date === selectedDate &&
                test.status === "Pending"
    ).length;

    document.getElementById("patientsTotal").textContent = patients;
    document.getElementById("appointmentsTotal").textContent = appointments;
    document.getElementById("labCompleted").textContent = completed;
    document.getElementById("labPending").textContent = pending;

    document.getElementById("dailySummary").textContent =
        `On ${selectedDate}, the hospital registered ${patients} patients, ` +
        `booked ${appointments} appointments, completed ${completed} ` +
        `laboratory tests and has ${pending} tests pending.`;
}

// UPDATE THE REPORT WHEN THE DATE CHANGES

const reportDateInput = document.getElementById("reportDate");

if (reportDateInput) {
    reportDateInput.addEventListener("change", generateDailyReport);
    generateDailyReport();
}
