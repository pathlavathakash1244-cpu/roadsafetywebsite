// GSAP Animation

gsap.from(".hero h1", {
    y: -80,
    opacity: 0,
    duration: 1
});

gsap.from(".hero p", {
    y: 50,
    opacity: 0,
    delay: 0.4
});

gsap.from(".btn", {
    scale: 0,
    delay: 0.8
});

// Location Variables

let lat = "";
let lng = "";

function getLocation() {

    navigator.geolocation.getCurrentPosition(pos => {

        lat = pos.coords.latitude;
        lng = pos.coords.longitude;

        document.getElementById("locStatus").innerText =
            "Google Map Location Captured ✔";

    });
}

const form = document.getElementById("reportForm");
const table = document.getElementById("tableData");

// Load Reports

function loadData() {

    table.innerHTML = "";

    let data =
        JSON.parse(localStorage.getItem("reports")) || [];

    data.forEach((r, index) => {

        table.innerHTML += `
        <tr>
            <td>${r.location}</td>
            <td>${r.type}</td>
            <td>${r.severity}</td>
            <td>
                <img src="${r.photo}" width="80">
            </td>

            <td>
                <iframe
                    width="220"
                    height="150"
                    src="https://maps.google.com/maps?q=${r.lat},${r.lng}&z=16&output=embed">
                </iframe>
            </td>

            <td>${r.date}</td>

            <td>
                <button class="delete-btn"
                onclick="deleteReport(${index})">
                Delete
                </button>
            </td>
        </tr>`;
    });
}

// Delete Report

function deleteReport(index) {

    if (!confirm("Delete this report?")) return;

    let data =
        JSON.parse(localStorage.getItem("reports")) || [];

    data.splice(index, 1);

    localStorage.setItem("reports",
        JSON.stringify(data));

    loadData();
}

// Submit Form

form.addEventListener("submit", e => {

    e.preventDefault();

    if (!lat || !lng) {

        alert("Please capture location first!");
        return;
    }

    let reader = new FileReader();

    reader.readAsDataURL(
        document.getElementById("photo").files[0]
    );

    reader.onload = () => {

        let data =
            JSON.parse(localStorage.getItem("reports")) || [];

        data.push({
            location: document.getElementById("location").value,
            type: document.getElementById("type").value,
            severity: document.getElementById("severity").value,
            photo: reader.result,
            lat: lat,
            lng: lng,
            date: new Date().toLocaleString()
        });

        localStorage.setItem(
            "reports",
            JSON.stringify(data)
        );

        alert("Report Submitted!");

        form.reset();

        document.getElementById("locStatus").innerText = "";

        lat = "";
        lng = "";

        loadData();
    };
});

loadData();