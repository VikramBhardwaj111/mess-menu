/* Boys Hostel Mess — today's menu, live timings, 14-day cycle.
   Anchored so that Sunday, 6 December 2026 is cycle day "Sunday 1". */

const CYCLE_DAYS = [
  "Sunday 1", "Monday 1", "Tuesday 1", "Wednesday 1", "Thursday 1", "Friday 1", "Saturday 1",
  "Sunday 2", "Monday 2", "Tuesday 2", "Wednesday 2", "Thursday 2", "Friday 2", "Saturday 2"
];

const ANCHOR_DATE = new Date(2026, 11, 6); // Sunday 1 (month is 0-indexed)

/* Seasonal vegetables by cycle day. Placeholders in the menu text are replaced
   with the entry for the current season (Aug–Oct, Nov–Feb, Mar–May). */
const SEASONAL = {
  "Sunday 1":    { south: "Cauliflower Poriyal" },
  "Monday 1":    { north: "Jimikand Matar" },
  "Wednesday 1": { north: "Shalgam Matar" },
  "Thursday 1":  { south: "Beans Poriyal" },
  "Friday 1":    { south: "Chikkudukaya Curry" },
  "Saturday 1":  { north: "Baingan Bharta" },
  "Sunday 2":    { south: "Cabbage Dum" },
  "Monday 2":    { north: "Gobhi Gajar Matar" },
  "Wednesday 2": { north: "Aloo Methi" },
  "Thursday 2":  { south: "Palak Corn + Makki Roti" },
  "Friday 2":    { south: "Kundru 65" },
  "Saturday 2":  { south: "Turnip Peas Curry" }
};

const SEASONAL_ALT = {
  "Sunday 1":    { "Aug-Oct": "Jimikand Pulusu", "Mar-May": "Kundru Masala" },
  "Monday 1":    { "Aug-Oct": "Bhindi Masala", "Mar-May": "Aloo Beans" },
  "Wednesday 1": { "Aug-Oct": "Lauki / Tori Lababdar", "Mar-May": "Ghia Kofta Curry" },
  "Thursday 1":  { "Aug-Oct": "Mix Veg Poriyal", "Mar-May": "Tomato Curry" },
  "Friday 1":    { "Aug-Oct": "Bhindi Pulusu", "Mar-May": "Jimikand Pulusu" },
  "Saturday 1":  { "Aug-Oct": "Arbi Ajwaini Masala", "Mar-May": "Aloo Gobhi Adraki" },
  "Sunday 2":    { "Aug-Oct": "Beans Poriyal", "Mar-May": "Kundru Masala" },
  "Monday 2":    { "Aug-Oct": "Bhindi Do Pyaza / Aloo Parwal", "Mar-May": "Aloo Hara Pyaz / Karela Aloo Fry" },
  "Wednesday 2": { "Aug-Oct": "Nutri Keema Matar", "Mar-May": "Aloo Shimla Mirch" },
  "Thursday 2":  { "Aug-Oct": "Beans Tomato", "Mar-May": "Beans Poriyal" },
  "Friday 2":    { "Aug-Oct": "Bhindi Masala", "Mar-May": "Ghia Kofta Curry" },
  "Saturday 2":  { "Aug-Oct": "Arbi Pulusu", "Mar-May": "Beans Dum Fry" }
};

/* Menu: each meal is a list of [section, items] pairs taken from the mess menu. */
const MENU = {
  "Sunday 1": {
    breakfast: [
      ["North", "Stuffed Mix Prantha"],
      ["Accompaniment", "Packed Curd"],
      ["Continental", "Cold Sandwich + Tomato Ketchup"],
      ["South", "Mysore Bonda + South Tomato Chutney"],
      ["Bread & drinks", "White Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Kara Kuzhambu · Cabbage Poriyal · Puliyodharai"],
      ["North", "Pindi Chhole · Aloo Pyaz Masaledar · Plain Rice"],
      ["Sides", "Boondi Raita · Roti & Bhatura · Pickled Salad"]
    ],
    snacks: [
      ["Snack", "Kulcha + Nutri Gravy"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Mysore Sambhar · Seasonal Veg (South) · Plain Rice"],
      ["North", "Moong Chhilka Dal · Matar Nutri · Bhuna Onion Pulao"],
      ["Sides", "Roti · Fryums"],
      ["Dessert", "Gulab Jamun"]
    ]
  },
  "Monday 1": {
    breakfast: [
      ["North", "Aloo Prantha"],
      ["Accompaniment", "Pickle"],
      ["Continental", "Veg Stuffed Toast + Tomato Ketchup"],
      ["South", "Idli with Sambhar + Coconut Chutney"],
      ["Bread & drinks", "Milk Dalia · Brown Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Mudha Pappu · Tomato Meal Maker · Plain Rice"],
      ["North", "Dal Milijuli · Seasonal Veg (North) · Veg Pulao"],
      ["Sides", "Plain Curd · Fryums · Green Salad"]
    ],
    snacks: [
      ["Snack", "Bread Roll + Tomato Ketchup"],
      ["Beverage", "Tea / Lemon Water"]
    ],
    dinner: [
      ["South", "Majjiga Pulusu · Dondakaya Fry · Soya Biryani"],
      ["North", "Yellow Dal Fry · Palak Paneer / Kadai Paneer · Plain Rice"],
      ["Sides", "Roti & Missi Roti · Green Salad"],
      ["Dessert", "Semiya Kheer"]
    ]
  },
  "Tuesday 1": {
    breakfast: [
      ["North", "Poori + Aloo Curry"],
      ["Accompaniment", "Black Chana Masala + Tomato Ketchup"],
      ["South", "Tomato Bath + Peanut Chutney"],
      ["Bread & drinks", "Banana · White Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Vankaya Curry · Mor Kuzhambu · Lemon Rice"],
      ["North", "Rajma · Mix Veg · Plain Rice"],
      ["Sides", "Fruit Raita · Green Salad"]
    ],
    snacks: [
      ["Snack", "Vada Pav + Tomato Ketchup"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Beerakaya Pappu · Vada Curry · Plain Rice"],
      ["North", "Sabut Masoor Dal · Mushroom Matar / Methi Malai Matar · Veg Dum Biryani"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Besan Burfi"]
    ]
  },
  "Wednesday 1": {
    breakfast: [
      ["North", "Kulcha (toasted) + Chana / Matar Gravy"],
      ["Continental", "Vermicelli Upma + Tomato Ketchup"],
      ["South", "Minapa Punugulu + South Tomato Chutney"],
      ["Bread & drinks", "Mixed Cut Fruits · Brown Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Pachi Pulusu · Seasonal Veg (South) · Plain Rice"],
      ["North", "Punjabi Kadhi Pakoda · Aloo Matar Gravy · Plain Rice"],
      ["Sides", "Majjiga Pulusu · Green Salad · Fryums"]
    ],
    snacks: [
      ["Snack", "Hakka Noodles + Tomato Ketchup"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Kandhi Pappu · Meal Maker Curry · Plain Rice"],
      ["North", "Dal Palak · Paneer Do Pyaza · Matar Pulao"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Rasgulla"]
    ]
  },
  "Thursday 1": {
    breakfast: [
      ["North", "Plain Prantha"],
      ["Accompaniment", "Aloo Bhujia"],
      ["Continental", "Vegetable Macaroni + Tomato Ketchup"],
      ["South", "Mix Veg Utthapam + Coconut Chutney"],
      ["Bread & drinks", "Vegetable Dalia · White Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Tomato Pappu · Veg 65 / Mirchi Bajji · Bisi Bele Bath"],
      ["North", "Yellow Dal Fry · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Fryums · Green Salad"]
    ],
    snacks: [
      ["Snack", "Bombay Sandwich + Tomato Ketchup"],
      ["Beverage", "Tea / Rooh Afza"]
    ],
    dinner: [
      ["South", "Tamarind Rasam · Potato Peas Poriyal · Plain Rice"],
      ["North", "Maah Ki Dal · Aloo Baingan Chokha · Jeera Rice"],
      ["Sides", "Roti / Litti · Fryums"],
      ["Dessert", "Moong Dal Halwa"]
    ]
  },
  "Friday 1": {
    breakfast: [
      ["North", "Stuffed Mooli / Onion Prantha"],
      ["Accompaniment", "Packed Curd"],
      ["Continental", "Aloo Bonda + Tomato Ketchup"],
      ["South", "Vegetable Rawa Upma + Tomato Gojju"],
      ["Bread & drinks", "Mix Dal Sprouts · Brown Bread · Jam · Masala Tea / Coffee"]
    ],
    lunch: [
      ["South", "Sambhar · Bagara Baingan · Plain Rice"],
      ["North", "Black Chana · Mix Veg Kofta · Veg Pulao"],
      ["Sides", "Mix-Veg Raita · Pickled Salad"]
    ],
    snacks: [
      ["Snack", "Bread Pakoda + Tomato Ketchup"],
      ["Beverage", "Tea / Aam Panna"]
    ],
    dinner: [
      ["South", "Tomato Rasam · Seasonal Veg (South) · Tomato Rice"],
      ["North", "Arhar Dal · Mix Veg · Plain Rice"],
      ["Sides", "Roti & Ajwain Roti · Fryums"],
      ["Dessert", "Balushahi"]
    ]
  },
  "Saturday 1": {
    breakfast: [
      ["North", "Soya Paneer Prantha"],
      ["Accompaniment", "Pickle"],
      ["Continental", "Indori Poha + Tomato Ketchup"],
      ["South", "Idli / Vada + Peanut Chutney"],
      ["Bread & drinks", "White Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Senaga Pappu · Khuska"],
      ["North", "Matar Mushroom · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Dahi Bhalla"]
    ],
    snacks: [
      ["Snack", "Samosa / Kachori + Tomato Ketchup"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Sambhar · Aratikaya Vepudu · Plain Rice"],
      ["North", "Rajma · Aloo Shimla · Plain Rice"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Kheer"]
    ]
  },
  "Sunday 2": {
    breakfast: [
      ["North", "Stuffed Mix Prantha"],
      ["Accompaniment", "Pickle"],
      ["Continental", "Mangalore Bajji + Coriander Coconut Chutney"],
      ["South", "Hot Pongal + Vegetable Sambhar"],
      ["Bread & drinks", "Brown Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Garlic Pepper Rasam · Gutti Vankaya · Tomato Rice"],
      ["North", "Pindi Chhole · Khatta Meetha Petha · Jeera Rice"],
      ["Sides", "Plain Curd · Roti & Bhatura · Pickled Onion"]
    ],
    snacks: [
      ["Snack", "Veg Coleslaw Sandwich + Tomato Ketchup"],
      ["Beverage", "Tea / Tang"]
    ],
    dinner: [
      ["South", "Thakkali Sambhar · Seasonal Veg (South) · Plain Rice"],
      ["North", "Hari Moong Dal · Nutri Chilly · Veg Pulao"],
      ["Sides", "Roti · Fryums"],
      ["Dessert", "Suji Halwa"]
    ]
  },
  "Monday 2": {
    breakfast: [
      ["North", "Plain Prantha"],
      ["Accompaniment", "Packed Curd"],
      ["Continental", "Vermicelli Upma + Tomato Ketchup"],
      ["South", "Minapa Punugulu + South Tomato Chutney"],
      ["Bread & drinks", "Moong Sprouts · White Bread · Jam · Masala Tea / Coffee"]
    ],
    lunch: [
      ["South", "Chamagadda Pulusu · Vegetable Sagu · Curd Rice"],
      ["North", "Dal Makhni · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Ghiya Raita · Green Salad"]
    ],
    snacks: [
      ["Snack", "Veg Bajji + Green Chutney"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Tomato Pappu · Aloo Gadda Vepudu · Chitranna Rice"],
      ["North", "Yellow Moong Dal · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Coconut Laddu"]
    ]
  },
  "Tuesday 2": {
    breakfast: [
      ["North", "Plain Prantha + Hing Jeera Aloo"],
      ["Continental", "Sweet Dalia"],
      ["South", "Masala Vegetable Idli + Coconut Chutney"],
      ["Bread & drinks", "Banana · Brown Bread · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Drumstick Sambhar · Potato 65 · Coconut Rice"],
      ["North", "Lobia Dal · Mix Veg · Plain Rice"],
      ["Sides", "Mix-Veg Raita · Green Salad"]
    ],
    snacks: [
      ["Snack", "Bhel Poori + Green Chutney"],
      ["Beverage", "Tea / Lemon Water"]
    ],
    dinner: [
      ["South", "Beerakaya Pappu · Vegetable Kurma · Hyderabadi Biryani"],
      ["North", "Maah Chana Dal · Paneer Butter Masala · Plain Rice"],
      ["Sides", "Roti · Fryums"],
      ["Dessert", "Gulab Jamun"]
    ]
  },
  "Wednesday 2": {
    breakfast: [
      ["North", "Poori + Aloo Chana Curry"],
      ["Continental", "Cold Sandwich + Pickled Onion"],
      ["South", "Vegetable Rawa Upma + Tomato Chutney"],
      ["Bread & drinks", "Soyaseed Sprouts · White Bread · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Tamarind Rasam · Chettinad Curry · Pudina Rice"],
      ["North", "Sabut Masoor Dal · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Boondi Raita · Fryums"]
    ],
    snacks: [
      ["Snack", "Paneer / Veg Wrap + Imli Chutney"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Pasi Paruppu Sambhar · Dondakaya Fry · Puliyodharai"],
      ["North", "Rajma Rasila · Aloo Matar Dry · Veg Pulao"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Besan Barfi"]
    ]
  },
  "Thursday 2": {
    breakfast: [
      ["North", "Mix Prantha"],
      ["Accompaniment", "Pickle"],
      ["Continental", "Vegetable Macaroni + Tomato Ketchup"],
      ["South", "Idli with Sambhar + Coconut Chutney"],
      ["Bread & drinks", "Mixed Cut Fruits · Brown Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Pappu Charu · Seasonal Veg (South) · Soya Biryani"],
      ["North", "Punjabi Kadhi Pakoda · Seasonal Veg (North) · Plain Rice"],
      ["Sides", "Majjiga Pulusu · Green Salad"]
    ],
    snacks: [
      ["Snack", "Kachouri + Bhujiya"],
      ["Beverage", "Tea / Rooh Afza"]
    ],
    dinner: [
      ["South", "Senaga Pappu · Avial · Plain Rice"],
      ["North", "White Chana · Manchurian · Fried Rice / Noodles"],
      ["Sides", "Roti · Green Salad"],
      ["Dessert", "Boondi Laddu"]
    ]
  },
  "Friday 2": {
    breakfast: [
      ["North", "Plain Prantha"],
      ["Accompaniment", "Soya Paneer Bhurji"],
      ["Continental", "Aloo Bonda + Coconut Chutney"],
      ["South", "Vermicelli Upma + Tomato Ketchup"],
      ["Bread & drinks", "White Bread · Jam · Masala Tea / Coffee"]
    ],
    lunch: [
      ["South", "Mysore Sambhar · Veg 65 / Cabbage 65 · Plain Rice"],
      ["North", "Dal Palak · Soya Chaap Masala · Jeera Rice"],
      ["Sides", "Plain Curd · Fryums"]
    ],
    snacks: [
      ["Snack", "Dabeli + Aloo Sabji"],
      ["Beverage", "Tea / Coffee"]
    ],
    dinner: [
      ["South", "Meal Maker Curry · Kerala Urulai Roast · Plain Rice"],
      ["North", "Dal Makhni · Seasonal Veg (North) · Vegetable Khichdi"],
      ["Sides", "Roti & Ajwain Roti"],
      ["Dessert", "Chef Special"]
    ]
  },
  "Saturday 2": {
    breakfast: [
      ["North", "Stuffed Gobhi / Onion Prantha"],
      ["Accompaniment", "Packed Curd"],
      ["Continental", "Indori Poha + Tomato Ketchup"],
      ["South", "Medu Vada with Sambhar + Peanut Chutney"],
      ["Bread & drinks", "Mix Dal Sprouts · Brown Bread · Jam · Masala Tea / Coffee · Plain Milk"]
    ],
    lunch: [
      ["South", "Cabbage Pappu · Aloo Gadda Vepudu · Andhra Veg Biryani"],
      ["North", "Rajma · Kadai Paneer · Plain Rice"],
      ["Sides", "Dahi Bhalla"]
    ],
    snacks: [
      ["Snack", "Hakka Noodles + Imli Chutney"],
      ["Beverage", "Tea / Tang"]
    ],
    dinner: [
      ["South", "Pepper Rasam · Seasonal Veg (South) · Bisi Bele Bath"],
      ["North", "Panchratani Dal · Mix Veg · Plain Rice"],
      ["Sides", "Roti · Fryums"],
      ["Dessert", "Fruit Custard"]
    ]
  }
};

/* Meal windows in minutes from midnight. Sunday/holiday breakfast and lunch start later. */
const MEALS = [
  { key: "breakfast", name: "Breakfast", emoji: "🌅", start: 7 * 60 + 30, end: 9 * 60 + 30, holidayStart: 8 * 60, holidayEnd: 10 * 60 },
  { key: "lunch", name: "Lunch", emoji: "☀️", start: 11 * 60 + 30, end: 15 * 60, holidayStart: 12 * 60 + 30, holidayEnd: 15 * 60 },
  { key: "snacks", name: "Evening snacks", emoji: "☕", start: 17 * 60, end: 18 * 60 + 30 },
  { key: "dinner", name: "Dinner", emoji: "🌙", start: 19 * 60 + 30, end: 21 * 60 + 30 }
];

const THEME_KEY = "mess-theme";
const state = { selected: null, week: 1, todayCycle: null, statusKey: "", lastToday: null };

const $ = (id) => document.getElementById(id);

/* ---------- Dates and seasons ---------- */

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getCycleDayForDate(date) {
  const days = Math.round((startOfDay(date) - startOfDay(ANCHOR_DATE)) / 86400000);
  return CYCLE_DAYS[((days % 14) + 14) % 14];
}

function getSeasonKey(date) {
  const month = date.getMonth();
  if (month >= 7 && month <= 9) return "Aug-Oct";
  if (month >= 2 && month <= 4) return "Mar-May";
  return "Nov-Feb";
}

function isHoliday(date) {
  return date.getDay() === 0; // Sundays use the holiday schedule
}

function mealWindow(meal, holiday) {
  return {
    start: holiday && meal.holidayStart !== undefined ? meal.holidayStart : meal.start,
    end: holiday && meal.holidayEnd !== undefined ? meal.holidayEnd : meal.end
  };
}

function formatMinutes(minutes) {
  const h24 = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
}

function shortTime(minutes) {
  const h = Math.floor(minutes / 60) % 12 || 12;
  return `${h}:${String(minutes % 60).padStart(2, "0")}`;
}

function formatWindow(meal, holiday) {
  const w = mealWindow(meal, holiday);
  return `${shortTime(w.start)} – ${shortTime(w.end)} ${w.end >= 12 * 60 ? "pm" : "am"}`;
}

function formatCountdown(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((v) => String(v).padStart(2, "0")).join(":");
}

function formatDuration(seconds) {
  const mins = Math.round(seconds / 60);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m ? `${h} hr ${m} min` : `${h} hr`;
}

/* ---------- Menu helpers ---------- */

function resolveItem(text, cycleDay, season) {
  if (!text.includes("Seasonal Veg")) return { text, seasonal: false };
  const revealed = SEASONAL[cycleDay] && SEASONAL[cycleDay][text.includes("North") ? "north" : "south"];
  if (!revealed) return { text, seasonal: true };
  const alt = SEASONAL_ALT[cycleDay] ? SEASONAL_ALT[cycleDay][season] : null;
  const finalText = alt || revealed;
  return { text: text.replace(/Seasonal Veg \((North|South)\)/, finalText), seasonal: true };
}

function mealStatus(meal, nowMinutes, isToday) {
  if (!isToday) return "other";
  const w = mealWindow(meal, isHoliday(new Date()));
  if (nowMinutes >= w.end) return "done";
  if (nowMinutes >= w.start) return "live";
  return "next";
}

/* ---------- Rendering ---------- */

function renderDayStrip() {
  const strip = $("day-strip");
  strip.innerHTML = "";

  CYCLE_DAYS.filter((day) => day.endsWith(String(state.week))).forEach((day) => {
    const [name, week] = day.split(" ");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "day-btn";
    btn.dataset.day = day;
    const label = name.slice(0, 3);
    btn.innerHTML = `<small>${label}</small><b>${week}</b>`;
    btn.setAttribute("aria-pressed", String(day === state.selected));
    btn.setAttribute("aria-label", `${day} menu`);
    if (day === state.selected) btn.classList.add("is-selected");
    btn.addEventListener("click", () => {
      state.selected = day;
      renderDayStrip();
      renderMenu();
      renderTimings(new Date());
    });
    strip.appendChild(btn);
  });

  document.querySelectorAll(".seg-btn").forEach((btn) => {
    btn.classList.toggle("is-active", Number(btn.dataset.week) === state.week);
    btn.setAttribute("aria-pressed", String(Number(btn.dataset.week) === state.week));
  });

  $("today-btn").disabled = state.selected === state.todayCycle;
}

function renderMenu() {
  const now = new Date();
  const isToday = state.selected === getCycleDayForDate(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const holiday = isHoliday(now);
  const season = getSeasonKey(now);
  const container = $("meals");

  const cards = MEALS.map((meal) => {
    const status = mealStatus(meal, nowMinutes, isToday);
    const rows = (MENU[state.selected][meal.key] || [])
      .map(([label, text]) => {
        const item = resolveItem(text, state.selected, season);
        const seasonNote = item.seasonal ? `<span class="season">${season} seasonal pick</span>` : "";
        return `<div class="menu-row"><dt>${label}</dt><dd>${item.text}${seasonNote}</dd></div>`;
      })
      .join("");

    const chip =
      status === "live" ? `<span class="chip chip-live">Serving now</span>` :
      status === "done" ? `<span class="chip chip-done">Served</span>` :
      status === "next" ? `<span class="chip chip-next">Up next</span>` : "";

    const classes = ["meal-card"];
    if (status === "live") classes.push("is-live");
    if (status === "done") classes.push("is-past");

    return {
      meal,
      status,
      html: `
      <article class="${classes.join(" ")}">
        <header class="meal-head">
          <div>
            <h2 class="meal-name"><span class="emoji" aria-hidden="true">${meal.emoji}</span>${meal.name}</h2>
            <p class="meal-window">${formatWindow(meal, isToday ? holiday : !state.selected.startsWith("Sunday"))}</p>
          </div>
          ${chip}
        </header>
        <dl class="menu-rows">${rows}</dl>
      </article>`
    };
  });

  // Today follows the clock: serving now, then nearest upcoming, then finished meals at the end.
  if (isToday) {
    const rank = { live: 0, next: 1, done: 2 };
    cards.sort((a, b) => {
      if (rank[a.status] !== rank[b.status]) return rank[a.status] - rank[b.status];
      if (a.status === "done") return b.meal.end - a.meal.end;
      return a.meal.start - b.meal.start;
    });
  }

  container.innerHTML = cards.map((card) => card.html).join("");
}

function renderTimings(now) {
  const holiday = isHoliday(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  $("timings").innerHTML = MEALS.map((meal) => {
    const w = mealWindow(meal, holiday);
    const live = nowMinutes >= w.start && nowMinutes < w.end && state.selected === state.todayCycle;
    return `
      <div class="timing ${live ? "is-live" : ""}">
        <span class="timing-name">${meal.name}</span>
        <span class="timing-time">${formatWindow(meal, holiday)}</span>
      </div>`;
  }).join("");
  $("schedule-chip").textContent = holiday ? "Sunday / holiday" : "Working day";
  $("schedule-name").textContent = holiday ? "Sunday / holiday" : "working day";
}

function updateNowCard(now) {
  const holiday = isHoliday(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes() + now.getSeconds() / 60;
  const card = $("now-card");
  const progress = $("now-progress");

  const live = MEALS.find((meal) => {
    const w = mealWindow(meal, holiday);
    return nowMinutes >= w.start && nowMinutes < w.end;
  });

  card.classList.toggle("is-live", Boolean(live));

  if (live) {
    const w = mealWindow(live, holiday);
    const left = (w.end - nowMinutes) * 60;
    $("now-label").textContent = "Serving now";
    $("now-title").textContent = live.name;
    $("now-sub").textContent = `${formatWindow(live, holiday)} · ${live.name === "Evening snacks" ? "tea and snacks counter open" : "counter open"}`;
    $("now-countdown").textContent = formatCountdown(left);
    $("now-countdown-label").textContent = "time left";
    progress.style.width = `${Math.min(100, ((nowMinutes - w.start) / (w.end - w.start)) * 100)}%`;
    return;
  }

  const upcoming = MEALS.find((meal) => nowMinutes < mealWindow(meal, holiday).start);

  if (upcoming) {
    const w = mealWindow(upcoming, holiday);
    $("now-label").textContent = "Up next";
    $("now-title").textContent = `${upcoming.name} at ${formatMinutes(w.start)}`;
    $("now-sub").textContent = `${formatWindow(upcoming, holiday)} · opens in ${formatDuration((w.start - nowMinutes) * 60)}`;
    $("now-countdown").textContent = formatCountdown((w.start - nowMinutes) * 60);
    $("now-countdown-label").textContent = "until service";
    progress.style.width = "0%";
    return;
  }

  const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const tomorrowHoliday = isHoliday(tomorrow);
  const tomorrowBreakfast = mealWindow(MEALS[0], tomorrowHoliday);
  const minutesLeft = 24 * 60 - nowMinutes + tomorrowBreakfast.start;
  $("now-label").textContent = "Mess closed";
  $("now-title").textContent = "Service is done for today";
  $("now-sub").textContent = `Breakfast opens tomorrow at ${formatMinutes(tomorrowBreakfast.start)}`;
  $("now-countdown").textContent = formatCountdown(minutesLeft * 60);
  $("now-countdown-label").textContent = "until breakfast";
  progress.style.width = "0%";
}

/* ---------- Clock ---------- */

function tick() {
  const now = new Date();
  const todayCycle = getCycleDayForDate(now);

  $("today-date").textContent = now.toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });
  $("today-cycle").textContent = todayCycle;

  if (state.todayCycle === null) {
    state.todayCycle = todayCycle;
    state.selected = todayCycle;
    state.week = todayCycle.endsWith("2") ? 2 : 1;
    renderDayStrip();
    renderMenu();
    renderTimings(now);
  } else if (state.todayCycle !== todayCycle) {
    // Crossed midnight: refresh "today" without losing the user's chosen day.
    state.todayCycle = todayCycle;
    renderDayStrip();
  }

  updateNowCard(now);

  const holiday = isHoliday(now);
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const live = MEALS.find((meal) => {
    const w = mealWindow(meal, holiday);
    return nowMinutes >= w.start && nowMinutes < w.end;
  });
  const statusKey = `${state.selected}|${live ? live.key : "none"}|${nowMinutes >= MEALS[0].end}`;
  if (statusKey !== state.statusKey) {
    state.statusKey = statusKey;
    renderMenu();
    renderTimings(now);
  }

  $("today-btn").disabled = state.selected === state.todayCycle;
}

/* ---------- Theme ---------- */

function setTheme(dark) {
  const root = document.documentElement;
  if (dark) {
    root.dataset.theme = "dark";
  } else {
    delete root.dataset.theme;
  }
  $("theme-label").textContent = dark ? "Light" : "Dark";
  $("theme-toggle").setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#000000" : "#ffffff");
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch (e) {}
}

/* ---------- Wiring ---------- */

document.querySelectorAll(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.week = Number(btn.dataset.week);
    state.selected = CYCLE_DAYS.find((day) => day.endsWith(String(state.week)));
    renderDayStrip();
    renderMenu();
    renderTimings(new Date());
  });
});

$("today-btn").addEventListener("click", () => {
  const now = new Date();
  state.todayCycle = getCycleDayForDate(now);
  state.selected = state.todayCycle;
  state.week = state.todayCycle.endsWith("2") ? 2 : 1;
  renderDayStrip();
  renderMenu();
  renderTimings(now);
});

$("theme-toggle").addEventListener("click", () => {
  setTheme(document.documentElement.dataset.theme !== "dark");
});

setTheme(document.documentElement.dataset.theme === "dark");
tick();
setInterval(tick, 1000);
