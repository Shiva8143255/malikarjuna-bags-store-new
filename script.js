document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => mainNav.classList.toggle("active"));
  }
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const ghEditUrl = ["https://github.com", "Shiva8143255", "malikarjuna-bags-store-new", "edit", "main", "index.html"].join("/");
  const waBaseUrl = ["https:/", "wa.me", "918143255236"].join("/") + "?text=";

  // Category Filter Logic
  const arrivalsSection = document.getElementById("arrivals");
  const productsGrid = document.getElementById("products");
  if (arrivalsSection && productsGrid && !document.getElementById("catFilterBar")) {
    const filterBar = document.createElement("div");
    filterBar.id = "catFilterBar";
    filterBar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px;";
    const categories = ["All", "School Bags", "College Bags", "Office Bags", "Travel Bags", "Suitcases", "Ladies Bags"];
    categories.forEach((cat, idx) => {
      const btn = document.createElement("button");
      btn.textContent = cat === "All" ? "అన్నీ (All)" : cat;
      btn.style.cssText = idx === 0
        ? "background:#d4af37;color:#090909;border:1px solid #d4af37;padding:8px 15px;border-radius:20px;font-size:13px;font-weight:700;cursor:pointer;"
        : "background:#161616;color:#ddd;border:1px solid #333;padding:8px 15px;border-radius:20px;font-size:13px;cursor:pointer;";
      btn.onclick = () => {
        filterBar.querySelectorAll("button").forEach(b => {
          b.style.background = "#161616";
          b.style.color = "#ddd";
          b.style.borderColor = "#333";
          b.style.fontWeight = "400";
        });
        btn.style.background = "#d4af37";
        btn.style.color = "#090909";
        btn.style.borderColor = "#d4af37";
        btn.style.fontWeight = "700";

        productsGrid.querySelectorAll(".product-card").forEach(card => {
          const pTag = card.querySelector(".product-info p");
          const cardCat = pTag ? pTag.textContent.trim() : "";
          card.style.display = (cat === "All" || cardCat === cat) ? "" : "none";
        });
      };
      filterBar.appendChild(btn);
    });
    arrivalsSection.insertBefore(filterBar, productsGrid);
  }

  // Link top collection cards to filter
  document.querySelectorAll(".collection-card").forEach(card => {
    card.addEventListener("click", () => {
      const h3 = card.querySelector("h3");
      if (!h3) return;
      const targetCat = h3.textContent.trim();
      const bar = document.getElementById("catFilterBar");
      if (bar) {
        bar.querySelectorAll("button").forEach(b => {
          if (b.textContent === targetCat) b.click();
        });
      }
    });
  });

  // Admin Modal
  const modal = document.createElement("div");
  modal.id = "adminModal";
  modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:9999;overflow-y:auto;padding:16px;";
  modal.innerHTML = `
    <div style="max-width:420px;margin:20px auto;background:#141414;border:1px solid #d4af37;border-radius:16px;padding:22px;color:#fff;font-family:sans-serif;">
      <button id="closeAdmin" style="float:right;background:none;border:none;color:#aaa;font-size:22px;cursor:pointer;">✕</button>
      <h3 style="color:#d4af37;margin-top:0;">Admin - కొత్త బ్యాగ్ యాడ్ చేయండి</h3>
      <div id="loginBox">
        <input type="password" id="aPass" placeholder="పాస్‌వర్డ్ ఎంటర్ చేయండి" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aLogin" style="background:#d4af37;color:#090909;border:none;padding:12px;border-radius:8px;font-weight:bold;width:100%;cursor:pointer;">Login</button>
      </div>
      <div id="formBox" style="display:none;">
        <label style="display:block;font-size:12px;color:#bbb;margin-bottom:6px;">1. గ్యాలరీ నుండి బ్యాగ్ ఫోటో ఎంచుకోండి:</label>
        <input type="file" id="aFile" accept="image/*" style="width:100%;margin-bottom:12px;color:#fff;">
        <input type="text" id="aName" placeholder="2. బ్యాగ్ పేరు (ఉదా: School Bag)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <select id="aCat" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
          <option>School Bags</option><option>College Bags</option><option>Office Bags</option><option>Travel Bags</option><option>Suitcases</option><option>Ladies Bags</option>
        </select>
        <input type="number" id="aPrice" placeholder="3. ధర ₹ (ఉదా: 499)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aAdd" style="background:#d4af37;color:#090909;border:none;padding:13px;border-radius:8px;font-weight:bold;width:100%;cursor:pointer;">వెబ్‌సైట్‌లో యాడ్ చేయండి</button>
        <div id="saveBox" style="display:none;margin-top:14px;border-top:1px solid #333;padding-top:12px;">
          <p style="font-size:12px;color:#d4af37;margin:0 0 8px;">అందరికీ కనిపించడానికి ఈ 2 బటన్లు నొక్కండి:</p>
          <button id="aCopy" style="background:#25D366;color:#000;border:none;padding:12px;border-radius:8px;font-weight:bold;width:100%;cursor:pointer;">1. అప్‌డేట్ అయిన కోడ్ కాపీ చేయండి</button>
          <a href="${ghEditUrl}" target="_blank" style="display:block;background:#fff;color:#000;padding:12px;border-radius:8px;font-weight:bold;text-align:center;text-decoration:none;margin-top:8px;">2. GitHub ఓపెన్ చేసి పేస్ట్ చేయండి ↗</a>
        </div>
      </div>
    </div>`;
  document.body.appendChild(modal);

  const openBtn = document.getElementById("openAdminBtn");
  if (openBtn) openBtn.onclick = (e) => { e.preventDefault(); modal.style.display = "block"; };
  document.getElementById("closeAdmin").onclick = () => { modal.style.display = "none"; };
  document.getElementById("aLogin").onclick = () => {
    if (document.getElementById("aPass").value === "814325") {
      document.getElementById("loginBox").style.display = "none";
      document.getElementById("formBox").style.display = "block";
    } else alert("తప్పు పాస్‌వర్డ్!");
  };
  document.getElementById("aAdd").onclick = () => {
    const f = document.getElementById("aFile").files[0];
    const n = document.getElementById("aName").value.trim();
    const c = document.getElementById("aCat").value;
    const p = document.getElementById("aPrice").value.trim();
    if (!f || !n || !p) return alert("దయచేసి ఫోటో, బ్యాగ్ పేరు, మరియు ధర మూడు వివరాలు ఇవ్వండి.");
    const r = new FileReader();
    r.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement("canvas");
        const sc = Math.min(1, 500 / img.width);
        cv.width = img.width * sc; cv.height = img.height * sc;
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        const dataUrl = cv.toDataURL("image/jpeg", 0.78);
        const waText = encodeURIComponent("Namaste, naku " + n + " (Rs." + p + ") bag order cheyali.");
        const fullWa = waBaseUrl + waText;
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `<div class="product-image" style="background:#141414;padding:0;"><img src="${dataUrl}" alt="${n}" style="width:100%;height:100%;object-fit:cover;display:block;"></div><div class="product-info"><div><h3>${n}</h3><p>${c}</p></div><strong>₹${p}</strong></div><div style="padding:0 18px 18px;"><a class="gold-button" style="width:100%;justify-content:center;padding:12px;" href="${fullWa}" target="_blank">WhatsApp లో ఆర్డర్ చేయండి ↗</a></div>`;
        if (productsGrid) productsGrid.prepend(card);
        document.getElementById("saveBox").style.display = "block";
        alert("కొత్త బ్యాగ్ యాడ్ అయింది! ఇప్పుడు 1వ బటన్ నొక్కి కోడ్ కాపీ చేయండి.");
      };
      img.src = e.target.result;
    };
    r.readAsDataURL(f);
  };
  document.getElementById("aCopy").onclick = () => {
    const clone = document.documentElement.cloneNode(true);
    const m = clone.querySelector("#adminModal");
    if (m) m.remove();
    const bar = clone.querySelector("#catFilterBar");
    if (bar) bar.remove();
    navigator.clipboard.writeText("<!DOCTYPE html>\n" + clone.outerHTML).then(() => {
      alert("కోడ్ కాపీ అయింది! ఇప్పుడు 2వ బటన్ నొక్కి GitHub లో పేస్ట్ చేసి Commit చేయండి.");
    });
  };
});
