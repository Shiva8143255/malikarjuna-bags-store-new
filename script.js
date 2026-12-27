document.addEventListener("DOMContentLoaded", function () {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => mainNav.classList.toggle("active"));
  }
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const ghEditUrl = "https://github.com";
  const waBaseUrl = "https://wa.me";

  const modal = document.createElement("div");
  modal.id = "adminModal";
  modal.style.cssText = "display:none;position:fixed;inset:0;background:rgba(0,0,0,0.95);z-index:9999;overflow-y:auto;padding:16px;";
  modal.innerHTML = `
    <div style="max-width:420px;margin:20px auto;background:#141414;border:1px solid #d4af37;border-radius:16px;padding:20px;color:#fff;font-family:sans-serif;">
      <button id="closeAdmin" style="float:right;background:none;border:none;color:#aaa;font-size:22px;">✕</button>
      <h3 style="color:#d4af37;margin-top:0;">Admin - కొత్త బ్యాగ్ యాడ్ చేయండి</h3>
      <div id="loginBox">
        <input type="password" id="aPass" placeholder="పాస్‌వర్డ్ ఎంటర్ చేయండి" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aLogin" style="background:#d4af37;color:#090909;border:none;padding:12px;border-radius:8px;font-weight:bold;width:100%;">Login</button>
      </div>
      <div id="formBox" style="display:none;">
        <input type="file" id="aFile" accept="image/*" style="width:100%;margin-bottom:12px;color:#fff;">
        <input type="text" id="aName" placeholder="బ్యాగ్ పేరు (ఉదా: School Bag)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <select id="aCat" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
          <option>School Bags</option><option>College Bags</option><option>Office Bags</option><option>Travel Bags</option><option>Suitcases</option><option>Ladies Bags</option>
        </select>
        <input type="number" id="aPrice" placeholder="ధర ₹ (ఉదా: 499)" style="width:100%;padding:12px;border-radius:8px;border:1px solid #333;background:#090909;color:#fff;margin-bottom:12px;box-sizing:border-box;">
        <button id="aAdd" style="background:#d4af37;color:#090909;border:none;padding:13px;border-radius:8px;font-weight:bold;width:100%;">వెబ్‌సైట్‌లో యాడ్ చేయండి</button>
        <div id="saveBox" style="display:none;margin-top:12px;">
          <button id="aCopy" style="background:#25D366;color:#000;border:none;padding:12px;border-radius:8px;font-weight:bold;width:100%;">1. అప్‌డేట్ అయిన కోడ్ కాపీ చేయండి</button>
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
    if (!f || !n || !p) return alert("ఫోటో, పేరు, ధర మూడు వివరాలు ఇవ్వండి.");
    const r = new FileReader();
    r.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const cv = document.createElement("canvas");
        const sc = Math.min(1, 500 / img.width);
        cv.width = img.width * sc; cv.height = img.height * sc;
        cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
        const dataUrl = cv.toDataURL("image/jpeg", 0.75);
        const wa = encodeURIComponent("Namaste, " + n + " Rs." + p + " kavali.");
        const waFullUrl = waBaseUrl + wa;
        const card = document.createElement("article");
        card.className = "product-card";
        card.innerHTML = `<div class="product-image" style="background:#141414;padding:0;"><img src="${dataUrl}" style="width:100%;height:100%;object-fit:cover;display:block;"></div><div class="product-info"><div><h3>${n}</h3><p>${c}</p></div><strong>₹${p}</strong></div><div style="padding:0 18px 18px;"><a class="gold-button" style="width:100%;justify-content:center;padding:12px;" href="${waFullUrl}" target="_blank">WhatsApp లో ఆర్డర్ చేయండి ↗</a></div>`;
        document.getElementById("products").prepend(card);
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
    navigator.clipboard.writeText("<!DOCTYPE html>\n" + clone.outerHTML).then(() => {
      alert("కోడ్ కాపీ అయింది! ఇప్పుడు 2వ బటన్ నొక్కి GitHub లో పేస్ట్ చేసి Commit చేయండి.");
    });
  };
});
