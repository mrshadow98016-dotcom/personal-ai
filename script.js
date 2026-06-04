// ======================
// STORAGE
// ======================

let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

let currentReminderTask = null;

// ======================
// SPLASH + COMMAND WORD
// ======================

setTimeout(() => {

    if (!localStorage.getItem("command-word")) {

        document
            .getElementById("command-popup")
            .classList.remove("hidden");

    }

}, 3000);

function saveCommandWord() {

    const word =
        document
        .getElementById("commandWord")
        .value
        .trim();

    if (!word) {

        alert("Enter Command Word");
        return;

    }

    localStorage.setItem(
        "command-word",
        word
    );

    document
        .getElementById("command-popup")
        .classList.add("hidden");

}

// ======================
// SHOW LOGIN
// ======================

setTimeout(() => {

    document
        .getElementById("splash-screen")
        .style.display = "none";

    const savedUser =
        JSON.parse(
            localStorage.getItem(
                "personal-ai-user"
            )
        );

    if (savedUser) {

        showHome(savedUser);

    } else {

        document
            .getElementById("login-screen")
            .classList.remove("hidden");

        const word =
            localStorage.getItem(
                "command-word"
            ) || "Master";

        document
            .getElementById("welcome-text")
            .innerText =
            `Welcome ${word}`;

    }

}, 4000);

// ======================
// LOGIN
// ======================

function login() {

    const username =
        document
        .getElementById("username")
        .value
        .trim();

    const userid =
        document
        .getElementById("userid")
        .value
        .trim();

    if (!username || !userid) {

        alert("Fill all fields");
        return;

    }

    const user = {
        username,
        userid
    };

    localStorage.setItem(
        "personal-ai-user",
        JSON.stringify(user)
    );

    showHome(user);

}

function showHome(user) {

    document
        .getElementById("login-screen")
        .classList.add("hidden");

    document
        .getElementById("home-screen")
        .classList.remove("hidden");

    const word =
        localStorage.getItem(
            "command-word"
        ) || "Master";

    document
        .getElementById("home-title")
        .innerText =
        `Welcome ${word} ${user.username}`;

    renderTasks();

}

// ======================
// LIVE CLOCK
// ======================

function updateClock() {

    const now = new Date();

    document
        .getElementById("liveClock")
        .innerText =
        now.toLocaleTimeString();

}

setInterval(updateClock, 1000);

updateClock();

// ======================
// SAVE TASKS
// ======================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// ======================
// ADD TASK
// ======================

function addTask() {

    const title =
        document
        .getElementById("taskTitle")
        .value;

    const date =
        document
        .getElementById("taskDate")
        .value;

    const time =
        document
        .getElementById("taskTime")
        .value;

    const type =
        document
        .getElementById("taskType")
        .value;

    const points =
        document
        .getElementById("taskPoints")
        .value;

    if (
        !title ||
        !date ||
        !time ||
        !points
    ) {

        alert("Fill all fields");
        return;

    }

    tasks.push({

        id: Date.now(),

        title,
        date,
        time,
        type,
        points,

        completed: false,
        alertShown: false

    });

    saveTasks();

    renderTasks();

    document.getElementById("taskTitle").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskTime").value = "";
    document.getElementById("taskPoints").value = "";

}

// ======================
// RENDER
// ======================

function renderTasks() {

    const container =
        document.getElementById(
            "taskContainer"
        );

    container.innerHTML = "";

    let total = 0;
    let pending = 0;
    let completed = 0;

    tasks.forEach(task => {

        if (task.completed) {

            total += Number(task.points);
            completed++;

        } else {

            pending++;

        }

        container.innerHTML += `

        <div class="task-item">

            <h3>${task.title}</h3>

            <p>📅 ${task.date}</p>

            <p>⏰ ${task.time}</p>

            <p>⚡ ${task.points} Points</p>

            <button
            class="complete-btn"
            onclick="completeTask(${task.id})">

            Complete

            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${task.id})">

            Delete

            </button>

        </div>

        `;

    });

    document.getElementById(
        "totalPoints"
    ).innerText = total;

    document.getElementById(
        "pendingTasks"
    ).innerText = pending;

    document.getElementById(
        "completedTasks"
    ).innerText = completed;

    updateProgress(total);

}

// ======================
// COMPLETE
// ======================

function completeTask(id) {

    tasks = tasks.map(task => {

        if (task.id === id) {

            task.completed = true;

        }

        return task;

    });

    saveTasks();

    renderTasks();

    checkLevelUp();

}

// ======================
// DELETE
// ======================

function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id !== id
    );

    saveTasks();

    renderTasks();

}

// ======================
// PROGRESS BAR
// ======================

function updateProgress(totalPoints) {

    let percent =
        Math.min(
            (totalPoints / 100) * 100,
            100
        );

    document
        .getElementById("progressFill")
        .style.width =
        percent + "%";

}

// ======================
// LEVEL UP
// ======================

function checkLevelUp() {

    let total = 0;

    tasks.forEach(task => {

        if (task.completed) {

            total += Number(
                task.points
            );

        }

    });

    if (total >= 100) {

        document
            .getElementById(
                "levelUpPopup"
            )
            .classList.remove(
                "hidden"
            );

    }

}

function closeLevelUp() {

    document
        .getElementById(
            "levelUpPopup"
        )
        .classList.add(
            "hidden"
        );

}

// ======================
// NOTIFICATION
// ======================

if ("Notification" in window) {

    Notification.requestPermission();

}

const alarmSound =
document.getElementById(
    "alarmSound"
);

function showMissionPopup(task) {

    currentReminderTask = task;

    document
        .getElementById(
            "popupMissionName"
        )
        .innerText =
        task.title;

    document
        .getElementById(
            "missionPopup"
        )
        .classList.remove(
            "hidden"
        );

}

// ======================
// POPUP BUTTONS
// ======================

document
.getElementById("completeMission")
.addEventListener("click", () => {

    currentReminderTask.completed = true;

    saveTasks();

    renderTasks();

    document
        .getElementById(
            "missionPopup"
        )
        .classList.add(
            "hidden"
        );

});

document
.getElementById("holdMission")
.addEventListener("click", () => {

    let d = new Date();

    d.setMinutes(
        d.getMinutes() + 10
    );

    currentReminderTask.time =
        String(d.getHours())
        .padStart(2, "0")
        + ":" +
        String(d.getMinutes())
        .padStart(2, "0");

    currentReminderTask.alertShown = false;

    saveTasks();

    renderTasks();

    document
        .getElementById(
            "missionPopup"
        )
        .classList.add(
            "hidden"
        );

});

document
.getElementById("cancelMission")
.addEventListener("click", () => {

    document
        .getElementById(
            "missionPopup"
        )
        .classList.add(
            "hidden"
        );

});

// ======================
// CHECK TASKS
// ======================

setInterval(() => {

    const now = new Date();

    const currentDate =
        now.toISOString()
        .split("T")[0];

    const currentTime =
        now
        .toTimeString()
        .slice(0, 5);

    tasks.forEach(task => {

        if (

            !task.completed &&
            task.date === currentDate &&
            task.time === currentTime &&
            !task.alertShown

        ) {

            task.alertShown = true;

            saveTasks();

            alarmSound.play().catch(() => {});

            if (
                Notification.permission
                === "granted"
            ) {

                new Notification(
                    "⏰ Mission Reminder",
                    {
                        body:
                        task.title
                    }
                );

            }

            showMissionPopup(task);

        }

    });

}, 1000);
if ("serviceWorker" in navigator) {

  window.addEventListener(
    "load",
    () => {

      navigator.serviceWorker
        .register(
          "./service-worker.js"
        )

        .then(() => {

          console.log(
            "Service Worker Registered"
          );

        })

        .catch(error => {

          console.log(error);

        });

    }
  );

}