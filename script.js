document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => mainNav.classList.toggle("active"));
  }
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const waBaseUrl = ["https://wa.me", "918143255236"].join("/") + "?text=";
  const arrivalsSection = document.getElementById("arrivals");
  const productsGrid = document.getElementById("products");

  // కొత్త బ్యాగుల లిస్ట్ (ఇక్కడ కొత్త బ్యాగ్ వివరాలు కలిపితే చాలు!)
  const extraBags = [
    {
      img: "IMG-20261227-WA0037.jpg",
      name: "Hand bag with small teddy classic look",
      cat: "Ladies Bags",
      price: "350"
    }
  ];,
    {
      img: "IMG-20261227-WA0036.jpg",
      name: "Hand bag classic look for every occasion",
      cat: "Ladies Bags",
      price: "350"
    }
                          

  if (productsGrid) {
    extraBags.forEach(bag => {
      const waText = encodeURIComponent("Namaste, naku " + bag.name + " (Rs." + bag.price + ") bag order cheyali.");
      const card = document.createElement("article");
      card.className = "product-card";
      card.innerHTML = `<div class="product-image" style="background:#141414;padding:0;"><img src="${bag.img}" alt="${bag.name}" style="width:100%;height:100%;object-fit:cover;display:block;"></div><div class="product-info"><div><h3>${bag.name}</h3><p>${bag.cat}</p></div><strong>₹${bag.price}</strong></div><div style="padding:0 18px 18px;"><a class="gold-button" style="width:100%;justify-content:center;padding:12px;" href="${waBaseUrl + waText}" target="_blank">WhatsApp లో ఆర్డర్ చేయండి ↗</a></div>`;
      productsGrid.prepend(card);
    });
  }

  // Category Filter Logic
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
      <h3 style="color:#d4af37;margin-top:0;">Admin - కొత్త బ్యాగ్ కోడ్ తయారు చేయండి</h3>
      <div id="loginBox">
        <input type="password" id="aPass" placeholder="పాస్‌వర్డ్ ఎంటర్ చేయండి" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aLogin" style="background:#d4af37;color:#090909;border:none;padding:12px;border-radius:8px;font-weight:bold;width:100%;cursor:pointer;">Login</button>
      </div>
      <div id="formBox" style="display:none;">
        <p style="font-size:12px;color:#bbb;margin-top:0;">ముందుగా GitHub లో ఫోటో అప్‌లోడ్ చేసి, ఆ ఫోటో ఫైల్ పేరు కింద రాయండి:</p>
        <input type="text" id="aImgName" placeholder="1. ఫోటో ఫైల్ పేరు (ఉదా: IMG-20261227-WA0040.jpg)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <input type="text" id="aName" placeholder="2. బ్యాగ్ పేరు (ఉదా: School Bag)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <select id="aCat" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
          <option>School Bags</option><option>College Bags</option><option>Office Bags</option><option>Travel Bags</option><option>Suitcases</option><option>Ladies Bags</option>
        </select>
        <input type="number" id="aPrice" placeholder="3. ధర ₹ (ఉదా: 499)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aGen" style="background:#25D366;color:#000;border:none;padding:13px;border-radius:8px;font-weight:bold;width:100%;cursor:pointer;">చిన్న కోడ్ కాపీ చేయండి</button>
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
  document.getElementById("aGen").onclick = () => {
    const img = document.getElementById("aImgName").value.trim();
    const n = document.getElementById("aName").value.trim();
    const c = document.getElementById("aCat").value;
    const p = document.getElementById("aPrice").value.trim();
    if (!img || !n || !p) return alert("ఫోటో ఫైల్ పేరు, బ్యాగ్ పేరు, ధర మూడు వివరాలు ఇవ్వండి.");
    const snippet = `    {\n      img: "${img}",\n      name: "${n}",\n      cat: "${c}",\n      price: "${p}"\n    },`;
    navigator.clipboard.writeText(snippet).then(() => {
      alert("చిన్న కోడ్ కాపీ అయింది! దీన్ని script.js లో extraBags = [ కింద పేస్ట్ చేసి Commit చేయండి.");
    });
  };
});
