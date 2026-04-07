import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
  getFirestore,
  collection,
  addDoc,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {

};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
///////////////

// 新增資料
const sendBtn = document.getElementById("send_btn");

sendBtn.addEventListener("click", async () => {
  const data = {
    category: document.getElementById("category").value,
    role: document.getElementById("role").value,

    email: document.getElementById("email").value,
    password: document.getElementById("password").value,

    last_name: document.getElementById("last_name").value,
    first_name: document.getElementById("first_name").value,

    birthday: document.getElementById("birthday").value,
    gender: document.getElementById("gender").value,

    created_device: document.getElementById("created_device").value,

    recovery_email: document.getElementById("recovery_email").value,
    recovery_contact: document.getElementById("recovery_contact").value,

    last_used_google: document.getElementById("last_used_google").value,
    google_status: document.getElementById("google_status").value,

    fb_id: document.getElementById("fb_id").value,
    fb_pin: document.getElementById("fb_pin").value,
    fb_privacy: document.getElementById("fb_privacy").value,
    fb_status: document.getElementById("fb_status").value,
    last_used_fb: document.getElementById("last_used_fb").value,

    twitter_id: document.getElementById("twitter_id").value,
    has_grok: document.getElementById("has_grok").value,

    has_chatgpt: document.getElementById("has_chatgpt").value,

    notes: document.getElementById("notes").value,

    created_at: new Date()
  };

  try {
    await addDoc(collection(db, "accounts"), data);
    alert("✅ 已儲存");
    clearForm(); // ⭐ 加這行
  } catch (e) {
    console.error(e);
    alert("❌ 儲存失敗");
  }
});

// 顯示資料
const displayArea = document.getElementById("display_area");

onSnapshot(collection(db, "accounts"), (snapshot) => {
  displayArea.innerHTML = "";

  snapshot.forEach((doc) => {
    const d = doc.data();

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${d.last_name || ""}　${d.first_name || ""}</h3>

      <p>📂 類別：${d.category || ""}</p>

      <p>📧 電子郵件：${d.email || ""}</p>
      <p>🔑 密碼：${d.password || ""}</p>

      <p>🎂 生日：${d.birthday || ""}</p>
      <p>⚧ 性別：${d.gender || ""}</p>

      <p>📱 創建裝置：${d.created_device || ""}</p>

      <p>🟢 Google 狀態：${d.google_status || ""}</p>
      <p>📅 上次使用 Google：${d.last_used_google || ""}</p>

      <p>🔵 FB 狀態：${d.fb_status || ""}</p>
      <p>📅 上次使用 FB：${d.last_used_fb || ""}</p>

      <p>🤖 Grok：${d.has_grok || ""}</p>
      <p>💬 ChatGPT：${d.has_chatgpt || ""}</p>

      <p>📝 備註：${d.notes || ""}</p>
    `;

        displayArea.appendChild(div);
      });
    });

// 清空表單
function clearForm() {
  document.querySelectorAll("#input_area input, #input_area select, #input_area textarea")
    .forEach(el => el.value = "");
}

// 重設按鈕
document.getElementById("reset_btn").addEventListener("click", () => {
  const confirmReset = confirm("確定要清空所有欄位嗎？");
  if (!confirmReset) return;

  clearForm();
});