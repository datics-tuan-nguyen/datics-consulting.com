// mailto: links do nothing when no mail program is set up (common with webmail).
// Clicking one opens a small dialog: copy the address, or compose in Gmail, Outlook or the mail app.
(() => {
  const css = `
  .mail-dialog{border:1px solid #1E2E3D;border-radius:14px;background:#0B1520;color:#EAF1F3;padding:30px;
    width:min(480px,calc(100vw - 32px));box-shadow:0 24px 70px rgba(0,0,0,.45);font-family:Inter,system-ui,sans-serif}
  .mail-dialog::backdrop{background:rgba(5,10,16,.6)}
  .mail-dialog h3{color:#EAF1F3 !important;font-size:1.4rem;margin:0 0 14px;font-weight:700}
  .mail-dialog .mail-addr{color:#EAF1F3 !important;font-size:1.1rem;font-weight:600;margin:0 0 4px;word-break:break-all;user-select:all}
  .mail-dialog .mail-subj{font-size:.9rem;color:#9FB4BC !important;margin:0 0 22px}
  .mail-dialog .mail-actions{display:flex;flex-wrap:wrap;gap:10px}
  .mail-dialog .mail-actions a,.mail-dialog .mail-actions button{font:600 .95rem Inter,system-ui,sans-serif;padding:10px 18px;
    border-radius:8px;border:1px solid #5FB3B3;color:#5FB3B3;background:none;text-decoration:none;cursor:pointer}
  .mail-dialog .mail-actions .primary{background:#5FB3B3;color:#0B1520}
  .mail-dialog .mail-close{position:absolute;right:14px;top:8px;margin:0}
  .mail-dialog .mail-close button{background:none;border:0;color:#9FB4BC;font-size:28px;cursor:pointer;line-height:1}`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const dlg = document.createElement("dialog");
  dlg.className = "mail-dialog";
  dlg.innerHTML = `
    <form method="dialog" class="mail-close"><button aria-label="Close">×</button></form>
    <h3>Write us an email</h3>
    <p class="mail-addr"></p>
    <p class="mail-subj"></p>
    <div class="mail-actions">
      <button type="button" class="primary mail-copy">Copy address</button>
      <a class="mail-gmail" target="_blank" rel="noopener">Gmail</a>
      <a class="mail-outlook" target="_blank" rel="noopener">Outlook</a>
      <a class="mail-app">Mail app</a>
    </div>`;
  document.body.appendChild(dlg);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  const copyBtn = dlg.querySelector(".mail-copy");
  let current = "";
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(current);
      copyBtn.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(dlg.querySelector(".mail-addr"));
    }
    setTimeout(() => (copyBtn.textContent = "Copy address"), 1600);
  });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || a.closest(".mail-dialog") || typeof dlg.showModal !== "function") return;
    e.preventDefault();
    const url = new URL(a.href);
    const to = decodeURIComponent(url.pathname);
    const subject = url.searchParams.get("subject") || "";
    current = to;
    const q = encodeURIComponent;
    dlg.querySelector(".mail-addr").textContent = to;
    dlg.querySelector(".mail-subj").textContent = subject ? `Subject: ${subject}` : "";
    dlg.querySelector(".mail-gmail").href = `https://mail.google.com/mail/?view=cm&fs=1&to=${q(to)}&su=${q(subject)}`;
    dlg.querySelector(".mail-outlook").href = `https://outlook.office.com/mail/deeplink/compose?to=${q(to)}&subject=${q(subject)}`;
    dlg.querySelector(".mail-app").href = a.href;
    dlg.showModal();
  });
})();
