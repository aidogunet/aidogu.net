/* Aidogu — copy buttons for code blocks. No tracking, no external calls. */
(function () {
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy") ? resolve() : reject(new Error("copy failed"));
      } catch (e) {
        reject(e);
      }
      document.body.removeChild(ta);
    });
  }

  var blocks = document.querySelectorAll(".prose pre, pre.copyable");
  blocks.forEach(function (pre) {
    var code = pre.querySelector("code");
    if (!code) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "copy-btn";
    btn.textContent = "Copy";
    btn.setAttribute("aria-label", "Copy code to clipboard");
    btn.addEventListener("click", function (ev) {
      ev.preventDefault();
      copyText(code.innerText).then(function () {
        btn.textContent = "Copied";
        btn.classList.add("ok");
        window.setTimeout(function () {
          btn.textContent = "Copy";
          btn.classList.remove("ok");
        }, 1600);
      }).catch(function () {
        try {
          var range = document.createRange();
          range.selectNodeContents(code);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        } catch (e) { /* selection is best effort */ }
        btn.textContent = "Selected — Ctrl+C";
        btn.classList.add("ok");
        window.setTimeout(function () {
          btn.textContent = "Copy";
          btn.classList.remove("ok");
        }, 2400);
      });
    });
    pre.appendChild(btn);
  });
})();
