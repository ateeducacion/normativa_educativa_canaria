// Comportamiento del portal. Todo es mejora progresiva: sin JavaScript se
// ve el texto para pegar, los ejemplos y todos los métodos de instalación.
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var PLACEHOLDER = "[ESCRIBA AQUÍ SU DUDA]";
  var API_COMMITS =
    "https://api.github.com/repos/ateeducacion/normativa_educativa_canaria/commits?per_page=1";

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(fallback);
    }
    fallback();
    return Promise.resolve();
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "absolute";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch (e) {
        /* sin portapapeles */
      }
      document.body.removeChild(ta);
    }
  }

  // Cambia la etiqueta de un botón durante unos segundos.
  function flashLabel(btn, text, ms) {
    var label = btn.querySelector("[data-label]") || btn;
    if (!label.hasAttribute("data-original")) {
      label.setAttribute("data-original", label.textContent);
    }
    label.textContent = text;
    clearTimeout(btn._flash);
    btn._flash = setTimeout(function () {
      label.textContent = label.getAttribute("data-original");
    }, ms || 2500);
  }

  document.addEventListener("DOMContentLoaded", function () {
    // ── pregunta ↔ texto para pegar ─────────────────────
    var ask = document.getElementById("pregunta");
    var question = document.getElementById("prompt-question");
    var promptBody = document.getElementById("prompt-body");
    var caret = document.getElementById("prompt-caret");
    var status = document.getElementById("prompt-status");
    var aiMsg = document.getElementById("ai-msg");

    function promptText() {
      return promptBody ? promptBody.textContent.replace(/\n+$/, "") : "";
    }

    function sync() {
      if (!ask || !question) return;
      var q = ask.value.trim();
      question.textContent = q || PLACEHOLDER;
      if (caret) caret.hidden = !!q;
      if (status) status.textContent = q ? "Actualizado" : "Esperando su pregunta";
    }

    if (ask) {
      ask.addEventListener("input", sync);
      sync();
    }

    var copyPrompt = document.getElementById("copy-prompt");
    if (copyPrompt) {
      copyPrompt.addEventListener("click", function () {
        copyText(promptText());
        flashLabel(copyPrompt, "Copiado", 2500);
      });
    }

    // ── asistentes de IA ───────────────────────────────
    // El texto se copia siempre: si el asistente ignora el parámetro de la
    // URL, basta con pegarlo. La ventana se abre dentro del clic para que el
    // bloqueador de ventanas emergentes no la cancele.
    document.querySelectorAll(".ai-btn[data-launch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-name") || "el asistente";
        var text = promptText();
        copyText(text);
        window.open(btn.getAttribute("data-launch") + encodeURIComponent(text), "_blank", "noopener");
        if (aiMsg) aiMsg.textContent = "Abriendo " + name + " con su pregunta. El texto también está copiado.";
      });
    });

    // Asistentes que no reciben el texto por la URL (hoy Copilot y Kimi).
    // Un mensaje discreto no basta: hay que avisar de que toca pegarlo antes
    // de abrir la pestaña. showModal() atrapa el foco y se cierra con Escape.
    var dialog = document.getElementById("manual-ai-dialog");
    var dialogText = document.getElementById("manual-ai-text");
    var dialogOpen = document.getElementById("manual-ai-open");
    var pendingUrl = "";
    var pendingName = "";

    document.querySelectorAll(".ai-btn[data-manual-launch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        pendingName = btn.getAttribute("data-name") || "el asistente";
        pendingUrl = btn.getAttribute("data-manual-launch");
        copyText(promptText());
        if (!dialog || typeof dialog.showModal !== "function") {
          // Sin <dialog>: se abre directamente y se avisa en la línea de estado.
          window.open(pendingUrl, "_blank", "noopener");
          if (aiMsg) aiMsg.textContent = "Texto copiado. Péguelo en " + pendingName + " con Ctrl+V o Cmd+V.";
          return;
        }
        dialogText.textContent =
          pendingName + " no permite recibir el texto por la dirección web. Ya lo hemos copiado: abra " +
          pendingName + " y péguelo en el chat con Ctrl+V (Cmd+V en Mac).";
        dialogOpen.textContent = "Abrir " + pendingName;
        dialog.showModal();
      });
    });

    if (dialog && dialogOpen) {
      dialog.addEventListener("close", function () {
        pendingUrl = "";
        pendingName = "";
      });
      dialogOpen.addEventListener("click", function () {
        // window.open dentro del propio clic para conservar el gesto del usuario.
        if (pendingUrl) {
          window.open(pendingUrl, "_blank", "noopener");
          if (aiMsg) aiMsg.textContent = "Abriendo " + pendingName + ". Pegue el texto en el chat.";
        }
        dialog.close();
      });
      // Safari aún no admite closedby: cierre al pulsar fuera del cuadro.
      if (!("closedBy" in HTMLDialogElement.prototype)) {
        dialog.addEventListener("click", function (e) {
          if (e.target !== dialog) return;
          var r = dialog.getBoundingClientRect();
          var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
          if (!inside) dialog.close();
        });
      }
    }

    // ── ejemplos ───────────────────────────────────────
    var list = document.getElementById("examples-list");
    var toggle = document.getElementById("toggle-examples");
    var ALT = [
      "¿Qué documentos forman el Proyecto Educativo de Centro?",
      "Resume las funciones del tutor según la normativa canaria.",
      "¿Cómo se acredita la formación en empresa en FP de Grado Medio?",
      "¿Qué establece el Decreto 25/2018 sobre atención a la diversidad?",
      "Criterios de evaluación de Lengua en 6.º de Primaria.",
      "Diferencias entre PMAR y diversificación curricular en Canarias."
    ];
    var initial = list
      ? Array.prototype.map.call(list.querySelectorAll(".example"), function (b) {
          return b.getAttribute("data-q") || "";
        })
      : [];
    var arrow = list ? list.querySelector(".example svg") : null;
    var showingAlt = false;

    function renderExamples() {
      var items = showingAlt ? ALT : initial;
      var frag = document.createDocumentFragment();
      items.forEach(function (q) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "example";
        b.setAttribute("data-q", q);
        var s = document.createElement("span");
        s.textContent = q;
        b.appendChild(s);
        if (arrow) b.appendChild(arrow.cloneNode(true));
        frag.appendChild(b);
      });
      list.replaceChildren(frag);
    }

    if (toggle && list) {
      toggle.hidden = false;
      toggle.addEventListener("click", function () {
        showingAlt = !showingAlt;
        renderExamples();
        toggle.querySelector("[data-label]").textContent = showingAlt
          ? "Ver los ejemplos iniciales"
          : "Ver otros ejemplos";
      });
    }

    if (list && ask) {
      list.addEventListener("click", function (e) {
        var b = e.target.closest(".example");
        if (!b) return;
        ask.value = b.getAttribute("data-q") || "";
        sync();
        ask.focus({ preventScroll: true });
        ask.scrollIntoView({ block: "center", behavior: "smooth" });
      });
    }

    // ── pestañas de instalación ─────────────────────────
    document.querySelectorAll("[data-tabs]").forEach(function (box) {
      var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
      function select(tab, focus) {
        tabs.forEach(function (t) {
          var on = t === tab;
          t.setAttribute("aria-selected", on ? "true" : "false");
          t.tabIndex = on ? 0 : -1;
          var panel = document.getElementById(t.getAttribute("aria-controls"));
          if (panel) panel.hidden = !on;
        });
        if (focus) tab.focus();
      }
      // Cada pestaña tiene enlace propio: …/#tab-gemini abre la de Gemini.
      function remember(tab) {
        try {
          history.replaceState(null, "", "#" + tab.id);
        } catch (e) {}
      }
      tabs.forEach(function (t, i) {
        t.addEventListener("click", function () {
          select(t, false);
          remember(t);
        });
        t.addEventListener("keydown", function (e) {
          var next = null;
          if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
          if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
          if (e.key === "Home") next = tabs[0];
          if (e.key === "End") next = tabs[tabs.length - 1];
          if (next) {
            e.preventDefault();
            select(next, true);
            remember(next);
          }
        });
      });
      var wanted = tabs.filter(function (t) {
        return "#" + t.id === location.hash;
      })[0];
      if (wanted) {
        select(wanted, false);
        box.scrollIntoView({ block: "start" });
      } else if (tabs.length) {
        select(tabs[0], false);
      }
    });

    // ── botones de copiar genéricos ─────────────────────
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-copy-target");
        var text = target
          ? (document.getElementById(target) || {}).textContent || ""
          : btn.getAttribute("data-copy");
        copyText(text.trim());
        flashLabel(btn, btn.getAttribute("data-copied") || "Copiado", 2500);
      });
    });

    // ── fecha de actualización (silenciosa si falla) ────
    var updated = document.getElementById("updated");
    if (updated && window.fetch) {
      fetch(API_COMMITS)
        .then(function (r) {
          return r.ok ? r.json() : null;
        })
        .then(function (d) {
          var c = d && d[0] && d[0].commit && d[0].commit.committer;
          if (!c || !c.date) return;
          updated.textContent = new Date(c.date).toLocaleDateString("es-ES", {
            day: "numeric",
            month: "long",
            year: "numeric"
          });
          updated.setAttribute("datetime", c.date.slice(0, 10));
          var wrap = document.getElementById("updated-wrap");
          if (wrap) wrap.hidden = false;
        })
        .catch(function () {
          /* sin conexión o límite de la API */
        });
    }
  });
})();
