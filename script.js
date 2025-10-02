// KREDENSIAL YANG DIIZINKAN
const ALLOWED_USER = "siswa";
const ALLOWED_PASS = "12345";

// Elemen
const loginPage = document.getElementById("loginPage");
const examPage  = document.getElementById("examPage");
const resultPage= document.getElementById("resultPage");

const loginBtn  = document.getElementById("loginBtn");
const submitBtn = document.getElementById("submitBtn");
const logoutBtn = document.getElementById("logoutBtn");
const retryBtn  = document.getElementById("retryBtn");
const backToLoginBtn = document.getElementById("backToLoginBtn");

const userNameDisplay = document.getElementById("userNameDisplay");
const scoreText = document.getElementById("scoreText");
const detailText = document.getElementById("detailText");

// Simple helper untuk switch page
function showPage(el){
  [loginPage, examPage, resultPage].forEach(p => p.classList.remove("active"));
  el.classList.add("active");
}

// LOGIN
loginBtn.addEventListener("click", () => {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value;

  if(!user || !pass){
    alert("Isi username dan password.");
    return;
  }

  if(user === ALLOWED_USER && pass === ALLOWED_PASS){
    userNameDisplay.textContent = user;
    showPage(examPage);
  } else {
    alert("Username atau password salah.");
  }
});

// KUNCI JAWABAN
const ANSWERS = {
  q1: "a",
  q2: "b",
  q3: "a",
  q4: "b",
  q5: "b"
};

// SUBMIT UJIAN
submitBtn.addEventListener("click", () => {
  const form = document.getElementById("examForm");
  let score = 0;
  let total = Object.keys(ANSWERS).length;
  let detail = [];

  for(const key in ANSWERS){
    const selected = form.querySelector(`input[name="${key}"]:checked`);
    const given = selected ? selected.value : null;
    const correct = ANSWERS[key];

    if(given === correct) score++;
    detail.push(`${key.toUpperCase()}: jawaban kamu = ${given ?? "tidak menjawab"} | benar = ${correct}`);
  }

  scoreText.innerText = `Nilai Anda: ${score} / ${total}`;
  detailText.innerText = detail.join("\n");
  showPage(resultPage);
});

// LOGOUT -> kembali ke login (kosongkan form)
logoutBtn.addEventListener("click", () => {
  resetAll();
  showPage(loginPage);
});

// Ulangi ujian dari hasil
retryBtn.addEventListener("click", () => {
  // Kosongkan pilihan
  document.getElementById("examForm").reset();
  showPage(examPage);
});

// Kembali ke login dari halaman hasil
backToLoginBtn.addEventListener("click", () => {
  resetAll();
  showPage(loginPage);
});

function resetAll(){
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("examForm").reset();
  scoreText.innerText = "Nilai Anda: --";
  detailText.innerText = "";
  userNameDisplay.textContent = "";
}

// Optional: enter key triggers login
document.getElementById("password").addEventListener("keyup", function(e){
  if(e.key === "Enter") loginBtn.click();
});
