
// 1. setTimeout()

setTimeout(function() {
    alert("Welcome to WanderGo Travels!");
}, 3000);


// 2. setInterval()

let messages = [
    "Get 20% discount on your first trip!",
    "Explore Goa with exciting offers!",
    "Book your dream holiday today!"
];

let i = 0;

setInterval(function() {
    document.getElementById("offer").innerText = messages[i];
    i = (i + 1) % messages.length;
}, 3000);


// 3. Callback Function

function saveMessage(message, callback) {
    setTimeout(function() {
        document.getElementById("result").innerText = message;
        callback();
    }, 1000);
}

function completed() {
    console.log("Task completed successfully");
}


// 4. Fetch API

function loadPackages() {
    fetch("destinations.json")

    .then(function(response) {
        if (!response.ok) {
            throw new Error("Data not found");
        }
        return response.json();
    })

    .then(function(data) {
        document.getElementById("loading").style.display = "none";

        let output = "";

        data.forEach(function(place) {
            output += `
                <div class="card">
                    <h3>${place.destination}</h3>
                    <p>${place.description}</p>
                    <p>Duration: ${place.duration}</p>
                    <p>Price: ${place.price}</p>
                    <button onclick="selectPlace('${place.destination}')">
                        Select
                    </button>
                </div>
            `;
        });

        document.getElementById("packageList").innerHTML = output;
    })

    .catch(function(error) {
        document.getElementById("loading").style.display = "none";
        document.getElementById("error").innerText = error.message;
    });
}

loadPackages();


// 5. Select Destination

function selectPlace(place) {
    document.getElementById("destination").value = place;
    saveDestination();
}


// 6. Local Storage and Session Storage

function saveDestination() {
    let place = document.getElementById("destination").value;

    if (place === "") {
        alert("Please select a destination");
        return;
    }

    localStorage.setItem("destination", place);

    sessionStorage.setItem("currentDestination", place);

    saveMessage("Your destination is saved: " + place, completed);

    document.getElementById("session").innerText =
        "Session Destination: " + sessionStorage.getItem("currentDestination");
}


// Retrieve saved destination

window.onload = function() {
    let saved = localStorage.getItem("destination");

    if (saved) {
        document.getElementById("destination").value = saved;
        document.getElementById("result").innerText =
            "Previously selected: " + saved;
    }

    let current = sessionStorage.getItem("currentDestination");

    if (current) {
        document.getElementById("session").innerText =
            "Session Destination: " + current;
    }
};


// 7. Change Theme

function changeTheme() {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}


// Retrieve saved theme

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

