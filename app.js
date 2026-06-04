setTimeout(() => {

  if(
    !localStorage.getItem(
      "command-word"
    )
  ){

    document
      .getElementById(
        "command-popup"
      )
      .classList.remove(
        "hidden"
      );

  }

},3000);

function saveCommandWord(){

  const word =
    document
      .getElementById(
        "commandWord"
      )
      .value
      .trim();

  if(!word){

    alert(
      "Enter Command Word"
    );

    return;

  }

  localStorage.setItem(
    "command-word",
    word
  );

  document
    .getElementById(
      "command-popup"
    )
    .classList.add(
      "hidden"
    );

  alert(
    `Welcome ${word}`
  );

}
/* SHOW LOGIN */

setTimeout(() => {

  if(
    localStorage.getItem(
      "command-word"
    )
  ){

    document
      .getElementById(
        "splash-screen"
      )
      .style.display =
      "none";

    document
      .getElementById(
        "login-screen"
      )
      .classList.remove(
        "hidden"
      );

    const word =
      localStorage.getItem(
        "command-word"
      );

    document
      .getElementById(
        "welcome-text"
      )
      .innerText =
      `Welcome ${word}`;

  }

},4000);

/* LOGIN */

function login(){

  const username =
    document
      .getElementById(
        "username"
      )
      .value
      .trim();

  const userid =
    document
      .getElementById(
        "userid"
      )
      .value
      .trim();

  if(
    !username ||
    !userid
  ){

    alert(
      "Fill all fields"
    );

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

  document
    .getElementById(
      "login-screen"
    )
    .classList.add(
      "hidden"
    );

  document
    .getElementById(
      "home-screen"
    )
    .classList.remove(
      "hidden"
    );

  const word =
    localStorage.getItem(
      "command-word"
    );

  document
    .getElementById(
      "home-title"
    )
    .innerText =
    `Welcome ${word} ${username}`;

}
let tasks = [];

/* ADD TASK */

function addTask(){

  const title =
    document.getElementById(
      "taskTitle"
    ).value;

  const date =
    document.getElementById(
      "taskDate"
    ).value;

  const time =
    document.getElementById(
      "taskTime"
    ).value;

  const type =
    document.getElementById(
      "taskType"
    ).value;

  const points =
    document.getElementById(
      "taskPoints"
    ).value;

  if(
    !title ||
    !date ||
    !time ||
    !points
  ){

    alert("Fill all fields");

    return;

  }

  tasks.push({

    id:Date.now(),

    title,
    date,
    time,
    type,
    points,

    completed:false

  });

  renderTasks();

}

/* RENDER */

function renderTasks(){

  const container =
    document.getElementById(
      "taskContainer"
    );

  container.innerHTML = "";

  let total = 0;
  let pending = 0;
  let completed = 0;

  tasks.forEach(task=>{

    if(task.completed){

      total += Number(
        task.points
      );

      completed++;

    }
    else{

      pending++;

    }

    container.innerHTML += `

      <div class="task-item">

        <h3>${task.title}</h3>

        <p>
        📅 ${task.date}
        </p>

        <p>
        ⏰ ${task.time}
        </p>

        <p>
        ⚡ ${task.points}
        </p>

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

}

/* COMPLETE */

function completeTask(id){

  tasks = tasks.map(task=>{

    if(task.id === id){

      task.completed = true;

    }

    return task;

  });

  renderTasks();

}

/* DELETE */

function deleteTask(id){

  tasks = tasks.filter(
    task => task.id !== id
  );

  renderTasks();

}
if ("Notification" in window) {
  Notification.requestPermission();
}
const alarmSound = new Audio("alarm.mp3");

setInterval(() => {

  const now = new Date();

  const currentDate =
    now.toISOString().split("T")[0];

  const currentTime =
    now.toTimeString().slice(0,5);

  tasks.forEach(task => {

    if(
      !task.completed &&
      task.date === currentDate &&
      task.time === currentTime &&
      !task.alertShown
    ){

      task.alertShown = true;

      alarmSound.play();

      if(Notification.permission === "granted"){

        new Notification(
          "Mission Reminder ⚡",
          {
            body:
            task.title +
            " is ready now!"
          }
        );

      }

      showMissionPopup(task);

    }

  });

},30000);
function checkLevelUp(){

  let total = 0;

  tasks.forEach(task=>{

    if(task.completed){

      total += Number(task.points);

    }

  });

  if(total >= 100){

    document
      .getElementById(
        "levelUpPopup"
      )
      .classList.remove(
        "hidden"
      );

  }

}

function closeLevelUp(){

  document
    .getElementById(
      "levelUpPopup"
    )
    .classList.add(
      "hidden"
    );

}