/* =====================================================
   EXERCISE REGISTRY
   (ALL media stored in /assets/)
   ===================================================== */

const EXERCISES = {

  /* ---------- PUSH (MONDAY) ---------- */
  flat_db_press: { name: "Flat DB Press", media: "assets/flat-db-press.gif" },
  bb_shoulder_press: { name: "BB Shoulder Press", media: "assets/bb-shoulder-press.gif" },
  cable_front_raise: { name: "Cable Front Raise", media: "assets/cable-front-raise.gif" },
  pec_fly_machine: { name: "Pec Fly Machine", media: "assets/pec-fly.gif" },
  incline_smith_press: { name: "Incline Smith Machine Press", media: "assets/Smith-Machine-Incline-Bench-Press.gif" },
  db_lateral_raise: { name: "DB Lateral Raise", media: "assets/Dumbbell-Lateral-Raise.gif" },
  decline_machine_press: { name: "Decline Machine Press", media: "assets/decline-machine-press.mp4" },
  triceps_pushdown: { name: "Triceps Cable Pushdown", media: "assets/Pushdown.gif" },
  reverse_pec_fly: { name: "Reverse Pec Fly", media: "assets/Rear-Delt-Machine-Flys.gif" },
  triceps_dips: { name: "Triceps Dips Machine", media: "assets/220.gif" },

  /* ---------- LOWER BODY (TUESDAY) ---------- */
  wide_squat: { name: "Wide Squats – 4 sets", media: "assets/Wide-Stance-Squat.gif" },
  hip_thrust: { name: "Hip Thrust / Hip Bridge – 4 sets", media: "assets/hip-thrust.mp4" },
  leg_press: { name: "Leg Press", media: "assets/leg-press.gif" },
  hip_extension: { name: "Hip Extension", media: "assets/hipthrust.gif" },
  leg_extension: { name: "Leg Extension", media: "assets/leg-extension.gif" },
  leg_curl: { name: "Leg Curl", media: "assets/legcurls.gif" },
  stiff_leg_deadlift: { name: "Stiff Leg Deadlift", media: "assets/Stiff-Leg-Deadlift.gif" },
  seated_calf_raise: { name: "Seated Calf Raises", media: "assets/Lever-Seated-Calf-Raise.gif" },

  /* ---------- ABS (WEDNESDAY) ---------- */
  abs_machine: { name: "Abs Machine", media: "assets/absmachine.gif" },
  side_machine: { name: "Side Machine", media: "assets/side-machine.gif" },
  reverse_crunch: { name: "Reverse Crunches", media: "assets/reverse-crunch.gif" },
  toe_touch_crunch: { name: "Normal Crunches (Toe Touch)", media: "assets/toe-touch-crunch.gif" },
  seated_v_crunch: { name: "Seated V Crunch", media: "assets/seated-v-crunch.gif" },
  half_circle: { name: "Half Circle", media: "assets/half-circle.gif" },
  cycling_twist: { name: "Cycling Twist", media: "assets/cycling-twist.gif" },
  mountain_climbers: { name: "Mountain Climbers", media: "assets/mountain-climbers.gif" },
  side_v_crunch: { name: "Side V Crunch (Unilateral)", media: "assets/sidecrunch.gif" },
  scissor_flutter: { name: "Scissor Flutter", media: "assets/scissor-flutter.gif" },
  boat_pose: { name: "Boat Pose", media: "assets/Boat-Pose.gif" },
  plank: { name: "Plank (Final Round)", media: "assets/plank.gif" },

  /* ---------- PULL (THURSDAY) ---------- */
  deadlift: { name: "Deadlift – 4 sets", media: "assets/deadlift.mp4" },
  bent_over_row: { name: "Bent Over Barbell Row", media: "assets/bent-over-row.mp4" },
  biceps_cable_curl: { name: "Biceps Cable Curl", media: "assets/biceps-cable-curl.mp4" },
  lat_pulldown: { name: "Lat Pulldown", media: "assets/lat-pulldown.mp4" },
  straight_arm_pulldown: { name: "Straight Arm Pulldown", media: "assets/straight-arm-pulldown.jpeg" },
  supported_db_row: { name: "Supported DB Row", media: "assets/supported-db-row.mp4" },
  preacher_curl: { name: "Preacher Curl", media: "assets/preacher-curl.mp4" },
  seated_row: { name: "Seated Row", media: "assets/seated-row.mp4" },
  db_hammer_hold: { name: "DB Hammer Hold", media: "assets/db-hammer-hold.mp4" },

  /* ---------- FUNCTIONAL (FRIDAY) ---------- */
  db_squat_raise: { name: "DB Raise with Squats – 20 reps", media: "assets/dbraise.gif" },
  db_snatch: { name: "DB Snatch – 10 reps", media: "assets/dumbellsnatch.gif" },
  monster_walk: { name: "Monster Walk – 10 reps", media: "assets/monsterwalk.gif" },
  kettlebell_swing: { name: "Kettlebell Swings – 20 reps", media: "assets/kettle.gif" },
  shoulder_toe_touch: { name: "Shoulder Toe Touch", media: "assets/shoulder-toe-touch.gif" },
  plate_snatch: { name: "Plate Snatch", media: "assets/plate-snatch.mp4" },
  ball_squat: { name: "Ball Squats", media: "assets/ballsquat.gif" },
  burpees: { name: "Burpees", media: "assets/funny-burpees.gif" },
  sled_push: { name: "Sled Push", media: "assets/sled.gif" },
  battle_rope: { name: "Battle Rope", media: "assets/battlerope.gif" },

  /* ---------- SATURDAY ---------- */
  shoulder_press_machine: { name: "Shoulder Press Machine", media: "assets/shoulderpressmachine.gif" },
  flat_bb_press: { name: "Flat Barbell Chest Press", media: "assets/flatbbpress.gif" },
  lateral_raise: { name: "Lateral Raise", media: "assets/Dumbbell-Lateral-Raise.gif" }
};

/* =====================================================
   DAY CONFIG (IDS ONLY)
   ===================================================== */

const scheduleData = {

  monday: {
    theme: "linear-gradient(135deg, #f6d365, #fda085)",
    exerciseIds: [
      "flat_db_press",
      "bb_shoulder_press",
      "cable_front_raise",
      "pec_fly_machine",
      "incline_smith_press",
      "db_lateral_raise",
      "decline_machine_press",
      "triceps_pushdown",
      "reverse_pec_fly",
      "triceps_dips"
    ]
  },

  tuesday: {
    theme: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
    exerciseIds: [
      "wide_squat",
      "hip_thrust",
      "leg_press",
      "hip_extension",
      "leg_extension",
      "leg_curl",
      "stiff_leg_deadlift",
      "seated_calf_raise"
    ]
  },

  wednesday: {
    theme: "linear-gradient(135deg, #d4fc79, #96e6a1)",
    exerciseIds: [
      "abs_machine",
      "side_machine",
      "reverse_crunch",
      "toe_touch_crunch",
      "seated_v_crunch",
      "half_circle",
      "cycling_twist",
      "mountain_climbers",
      "side_v_crunch",
      "scissor_flutter",
      "boat_pose",
      "plank"
    ]
  },

  thursday: {
    theme: "linear-gradient(135deg, #0a0b0a, #8fd3f4)",
    exerciseIds: [
      "deadlift",
      "bent_over_row",
      "biceps_cable_curl",
      "lat_pulldown",
      "straight_arm_pulldown",
      "supported_db_row",
      "preacher_curl",
      "seated_row",
      "db_hammer_hold"
    ]
  },

  friday: {
    theme: "linear-gradient(135deg, #fccb90, #d57eeb)",
    exerciseIds: [
      "db_squat_raise",
      "db_snatch",
      "monster_walk",
      "kettlebell_swing",
      "mountain_climbers",
      "shoulder_toe_touch",
      "plate_snatch",
      "ball_squat",
      "burpees",
      "sled_push",
      "battle_rope"
    ]
  },

  saturday: {
    theme: "linear-gradient(135deg, #fbc2eb, #a6c1ee)",
    exerciseIds: [
      "deadlift",
      "leg_curl",
      "shoulder_press_machine",
      "leg_press",
      "bent_over_row",
      "seated_row",
      "lateral_raise",
      "leg_extension",
      "flat_bb_press"
    ]
  }
};

/* =====================================================
   RENDER LOGIC (UNCHANGED UX)
   ===================================================== */

const daySelector = document.getElementById("daySelector");
const scheduleDiv = document.getElementById("schedule");

daySelector.addEventListener("change", () => {
  const day = daySelector.value;
  scheduleDiv.innerHTML = "";

  if (!day || !scheduleData[day]) return;

  document.body.style.background = scheduleData[day].theme;

  scheduleData[day].exerciseIds.forEach((id, index) => {
    const ex = EXERCISES[id];
    if (!ex) return;

    const card = document.createElement("div");
    card.className = "card";

    const isVideo = ex.media.endsWith(".mp4");

    const media = isVideo
      ? `<video controls muted playsinline preload="metadata">
           <source src="${ex.media}" type="video/mp4">
         </video>`
      : `<img src="${ex.media}" alt="${ex.name}">`;

    card.innerHTML = `
      <div class="serial">${index + 1}</div>
      ${media}
      <div class="info">
        <h3>${ex.name}</h3>
      </div>
    `;

    scheduleDiv.appendChild(card);
  });
});
