const scheduleData = {
  monday: {
    theme: "linear-gradient(135deg, #f6d365, #fda085)",
    exercises: [
      { name: "Flat DB Press", description: "", media: "assets/monday/flat-db-press.mp4" },
      { name: "BB Shoulder Press", description: "", media: "assets/monday/bb-shoulder-press.mp4" },
      { name: "Cable Front Raise", description: "", media: "assets/monday/cable-front-raise.gif" },
      { name: "Pec Fly Machine", description: "", media: "assets/monday/pec-fly.jpg" },
      { name: "Incline Smith Machine Press", description: "", media: "assets/monday/incline-smith-press.mp4" },
      { name: "DB Lateral Raise", description: "", media: "assets/monday/db-lateral-raise.gif" },
      { name: "Decline Machine Press", description: "", media: "assets/monday/decline-machine-press.mp4" },
      { name: "Triceps Cable Pushdown", description: "", media: "assets/monday/triceps-pushdown.gif" },
      { name: "Reverse Pec Fly", description: "", media: "assets/monday/reverse-pec-fly.gif" },
      { name: "Triceps Dips Machine", description: "", media: "assets/monday/triceps-dips.mp4" }
    ]
  },

  tuesday: {
    theme: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    exercises: [
      { name: "Wide Squats – 4 sets", description: "", media: "assets/tuesday/wide-squat.mp4" },
      { name: "Hip Thrust / Hip Bridge – 4 sets", description: "", media: "assets/tuesday/hip-thrust.mp4" },
      { name: "Leg Press", description: "", media: "assets/tuesday/leg-press.mp4" },
      { name: "Hip Extension", description: "", media: "assets/tuesday/hip-extension.gif" },
      { name: "Leg Extension", description: "", media: "assets/tuesday/leg-extension.mp4" },
      { name: "Leg Curl", description: "", media: "assets/tuesday/leg-curl.mp4" },
      { name: "Stiff Leg Deadlift", description: "", media: "assets/tuesday/stiff-leg-deadlift.mp4" },
      { name: "Seated Calf Raises", description: "", media: "assets/tuesday/seated-calf-raise.gif" }
    ]
  },

  wednesday: {
    theme: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    exercises: [
      { name: "Abs Machine", description: "", media: "assets/wednesday/abs-machine.mp4" },
      { name: "Side Machine", description: "", media: "assets/wednesday/side-machine.mp4" },
      { name: "Reverse Crunches", description: "", media: "assets/wednesday/reverse-crunch.mp4" },
      { name: "Normal Crunches (Toe Touch)", description: "", media: "assets/wednesday/toe-touch-crunch.gif" },
      { name: "Seated V Crunch", description: "", media: "assets/wednesday/seated-v-crunch.mp4" },
      { name: "Half Circle", description: "", media: "assets/wednesday/half-circle.gif" },
      { name: "Cycling Twist", description: "", media: "assets/wednesday/cycling-twist.mp4" },
      { name: "Mountain Climbers", description: "", media: "assets/wednesday/mountain-climbers.mp4" },
      { name: "Side V Crunch (Unilateral)", description: "", media: "assets/wednesday/side-v-crunch.mp4" },
      { name: "Scissor Flutter", description: "", media: "assets/wednesday/scissor-flutter.gif" },
      { name: "Boat Pose", description: "", media: "assets/wednesday/boat-pose.jpg" },
      { name: "Plank (Final Round)", description: "", media: "assets/wednesday/plank.mp4" }
    ]
  },

  thursday: {
    theme: "linear-gradient(135deg, #0a0b0aff, #8fd3f4)",
    exercises: [
      { name: "Deadlift – 4 sets", description: "", media: "assets/thursday/deadlift.mp4" },
      { name: "Bent Over Barbell Row", description: "", media: "assets/thursday/bent-over-row.mp4" },
      { name: "Biceps Cable Curl", description: "", media: "assets/thursday/biceps-cable-curl.mp4" },
      { name: "Lat Pulldown", description: "", media: "assets/thursday/lat-pulldown.mp4" },
      { name: "Straight Arm Pulldown", description: "", media: "assets/thursday/straight-arm-pulldown.jpeg" },
      { name: "Supported DB Row", description: "", media: "assets/thursday/supported-db-row.mp4" },
      { name: "Preacher Curl", description: "", media: "assets/thursday/preacher-curl.mp4" },
      { name: "Seated Row", description: "", media: "assets/thursday/seated-row.mp4" },
      { name: "DB Hammer Hold", description: "", media: "assets/thursday/db-hammer-hold.mp4" }
    ]
  },

  friday: {
    theme: "linear-gradient(135deg, #fccb90, #d57eeb)",
    exercises: [
      { name: "DB Raise with Squats – 20 reps", description: "", media: "assets/friday/db-squat-raise.mp4" },
      { name: "DB Snatch – 10 reps", description: "", media: "assets/friday/db-snatch.mp4" },
      { name: "Monster Walk – 10 reps", description: "", media: "assets/friday/monster-walk.gif" },
      { name: "Kettlebell Swings – 20 reps", description: "", media: "assets/friday/kettlebell-swing.mp4" },
      { name: "Mountain Climbers – 20 reps", description: "", media: "assets/friday/mountain-climbers.mp4" },
      { name: "Shoulder Toe Touch", description: "", media: "assets/friday/shoulder-toe-touch.gif" },
      { name: "Plate Snatch", description: "", media: "assets/friday/plate-snatch.mp4" },
      { name: "Ball Squats", description: "", media: "assets/friday/ball-squat.gif" },
      { name: "Burpees", description: "", media: "assets/friday/burpees.mp4" },
      { name: "Sled Push", description: "", media: "assets/friday/sled-push.mp4" },
      { name: "Battle Rope", description: "", media: "assets/friday/battle-rope.mp4" }
    ]
  },

  saturday: {
    theme: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    exercises: [
      { name: "Deadlift", description: "", media: "assets/saturday/deadlift.mp4" },
      { name: "Leg Curl", description: "", media: "assets/saturday/leg-curl.mp4" },
      { name: "Shoulder Press Machine", description: "", media: "assets/saturday/shoulder-press.mp4" },
      { name: "Leg Press", description: "", media: "assets/saturday/leg-press.mp4" },
      { name: "Bent Over Row", description: "", media: "assets/saturday/bent-over-row.mp4" },
      { name: "Seated Row", description: "", media: "assets/saturday/seated-row.mp4" },
      { name: "Lateral Raise", description: "", media: "assets/saturday/lateral-raise.gif" },
      { name: "Leg Extension", description: "", media: "assets/saturday/leg-extension.mp4" },
      { name: "Flat Barbell Chest Press", description: "", media: "assets/saturday/flat-bb-press.mp4" }
    ]
  }
};

/* ========= LOGIC (DO NOT TOUCH) ========= */

const daySelector = document.getElementById("daySelector");
const scheduleDiv = document.getElementById("schedule");

daySelector.addEventListener("change", () => {
  const day = daySelector.value;
  scheduleDiv.innerHTML = "";

  if (!day) return;

  document.body.style.background = scheduleData[day].theme;

  scheduleData[day].exercises.forEach((ex, index) => {
    const card = document.createElement("div");
    card.className = ex.media.endsWith(".mp4") ? "card video-card" : "card";

    const mediaTag = ex.media.endsWith(".mp4")
      ? `
        <video controls muted playsinline preload="metadata">
          <source src="${ex.media}" type="video/mp4">
        </video>`
      : `<img src="${ex.media}" alt="${ex.name}">`;

    card.innerHTML = `
      <div class="serial">${index + 1}</div>
      ${mediaTag}
      <div>
        <h3>${ex.name}</h3>
        <p>${ex.description}</p>
      </div>
    `;

    scheduleDiv.appendChild(card);
  });
});
