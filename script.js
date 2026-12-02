const SUPABASE_URL = "https://tceelmktwpwndzfysfyr.supabase.co";
const SUPABASE_KEY = "sb_publishable_swIlqY-d472ThTTBIXLyLg_xT-lTYl9";

const db = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const statusBox = document.getElementById("auth-status");
const panel = document.getElementById("management-panel");

async function checkSession() {
  const { data: { session } } = await db.auth.getSession();

  if (!session) {
    showLogin();
    return;
  }

  const { data: profile, error } = await db
    .from("profiles")
    .select("full_name, role")
    .eq("id", session.user.id)
    .single();

  if (error || !profile) {
    statusBox.textContent = "לא נמצא פרופיל משתמש.";
    return;
  }

  statusBox.textContent = "מחובר: " + profile.full_name;

  if (profile.role === "owner") {
    panel.hidden = false;
    loadManagementData();
  } else {
    statusBox.textContent += " | אזור עובדים יתווסף בהמשך.";
  }
}

function showLogin() {
  statusBox.innerHTML = `
    <h2>כניסה למערכת Nitai Stars</h2>
    <input id="login-email" type="email" placeholder="כתובת אימייל">
    <input id="login-password" type="password" placeholder="סיסמה">
    <button id="login-button">כניסה</button>
    <p id="login-message"></p>
  `;

  document.getElementById("login-button").onclick = login;
}

async function login() {
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;
  const message = document.getElementById("login-message");

  const { error } = await db.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    message.textContent = "פרטי הכניסה אינם תקינים.";
    return;
  }

  checkSession();
}

async function loadManagementData() {
  const { data: tasks } = await db
    .from("tasks")
    .select("title, status, due_date")
    .order("created_at", { ascending: false });

  const tasksList = document.getElementById("tasks-list");

  tasksList.innerHTML = "";

  (tasks || []).forEach(task => {
    const item = document.createElement("p");
    item.textContent =
      task.title + " – " + task.status +
      (task.due_date ? " – " + task.due_date : "");
    tasksList.appendChild(item);
  });

  const { data: announcements } = await db
    .from("announcements")
    .select("title, message")
    .order("created_at", { ascending: false });

  const announcementsList =
    document.getElementById("announcements-list");

  announcementsList.innerHTML = "";

  (announcements || []).forEach(a => {
    const item = document.createElement("p");
    item.textContent = a.title + ": " + a.message;
    announcementsList.appendChild(item);
  });
}

document.getElementById("logout-button")?.addEventListener(
  "click",
  async () => {
    await db.auth.signOut();
    location.reload();
  }
);

checkSession();
