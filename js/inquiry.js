/* JadeFixes inquiry form.
   - CTAs linking to #inquiry preselect a service (data-service="" resets to "I'm not sure";
     data-keep-service leaves the current choice alone, used by the header "Contact Jade" button).
     Nothing else the visitor typed is touched.
   - Accessible validation: inline messages tied to fields, focus moves to the first problem.
   - Sends to Web3Forms with fetch; shows sending / success / error; blocks duplicate submits;
     keeps everything typed if sending fails.
   Without JavaScript the form still posts straight to Web3Forms with native validation. */
(() => {
  "use strict";

  const form = document.getElementById("inquiry-form");
  if (!form) return;

  const NOT_SURE = "I’m not sure";
  const DIRECT_EMAIL = "jade@jadefixes.com";
  const select = form.elements.service;
  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.getElementById("inq-status");
  const submitLabel = submitBtn.textContent;
  const websitePattern = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;

  form.noValidate = true; // we show our own accessible messages instead of browser bubbles
  let pending = false;
  let attempted = false;

  /* ---------- Service preselect from CTAs ---------- */
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href="#inquiry"]');
    if (!link || link.hasAttribute("data-keep-service")) return; // e.g. header button: leave the choice alone
    const wanted = link.dataset.service || NOT_SURE;
    const exists = Array.from(select.options).some((o) => o.value === wanted);
    select.value = exists ? wanted : NOT_SURE;
  });

  /* ---------- Validation ---------- */
  const checks = [
    {
      field: form.elements.website,
      test: (v) => websitePattern.test(v),
      empty: "Enter your website address, like yourbusiness.com.",
      invalid: "That doesn’t look like a website address. Try something like yourbusiness.com.",
    },
    {
      field: form.elements.email,
      test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
      empty: "Enter your email so I can reply.",
      invalid: "Check your email address. It should look like you@yourbusiness.com.",
    },
    {
      field: form.elements.message,
      test: (v) => v.length >= 3,
      empty: "Tell me briefly what’s wrong.",
      invalid: "Tell me a little more about what’s wrong.",
    },
  ];

  function errorEl(field) {
    return document.getElementById(field.id + "-error");
  }

  function checkField(check) {
    const value = check.field.value.trim();
    const message = !value ? check.empty : check.test(value) ? "" : check.invalid;
    const err = errorEl(check.field);
    if (message) {
      err.textContent = message;
      err.hidden = false;
      check.field.setAttribute("aria-invalid", "true");
    } else {
      err.textContent = "";
      err.hidden = true;
      check.field.removeAttribute("aria-invalid");
    }
    return !message;
  }

  function validateAll() {
    let firstBad = null;
    for (const check of checks) {
      if (!checkField(check) && !firstBad) firstBad = check.field;
    }
    if (firstBad) firstBad.focus();
    return !firstBad;
  }

  // After the first submit attempt, re-check fields as they're corrected.
  for (const check of checks) {
    check.field.addEventListener("input", () => {
      if (attempted || check.field.getAttribute("aria-invalid") === "true") checkField(check);
    });
    check.field.addEventListener("blur", () => {
      if (attempted) checkField(check);
    });
  }

  /* ---------- Status messages ---------- */
  function setStatus(kind, parts) {
    statusEl.className = "inq__status inq__status--" + kind;
    statusEl.replaceChildren(...parts);
    statusEl.hidden = false;
  }

  function el(tag, text, attrs) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (attrs) for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
    return node;
  }

  function emailLink() {
    return el("a", DIRECT_EMAIL, { href: "mailto:" + DIRECT_EMAIL + "?subject=JadeFixes%20inquiry" });
  }

  function setPending(on) {
    pending = on;
    submitBtn.disabled = on;
    submitBtn.textContent = on ? "Sending…" : submitLabel;
    form.setAttribute("aria-busy", on ? "true" : "false");
  }

  function normalizeWebsite(value) {
    const v = value.trim();
    return /^https?:\/\//i.test(v) ? v : "https://" + v;
  }

  /* ---------- Submit ---------- */
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (pending) return; // a request is already on its way
    attempted = true;
    if (!validateAll()) {
      statusEl.hidden = true;
      return;
    }

    const service = select.value || NOT_SURE;
    const data = new FormData(form);
    data.set("website", normalizeWebsite(data.get("website")));
    data.set("service", service);
    data.set("subject", "JadeFixes inquiry: " + service);
    data.delete("redirect"); // the no-JS thank-you redirect; here we show our own success message

    setPending(true);
    setStatus("sending", [el("p", "Sending your inquiry…")]);

    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      let result = {};
      try {
        result = await response.json();
      } catch (_) {
        /* non-JSON reply: treat by status code below */
      }

      if (response.ok && result.success !== false) {
        const reply = form.elements.email.value.trim();
        form.reset();
        select.value = NOT_SURE;
        attempted = false;
        setStatus("success", [
          el("p", "Thanks, your inquiry is in.", { class: "inq__status-title" }),
          el("p", "I’ll reply to " + reply + " with the scope and price before anything happens."),
        ]);
        statusEl.focus();
      } else {
        throw new Error(result.message || "The form service returned an error (" + response.status + ").");
      }
    } catch (error) {
      const detail = el("p", "", {});
      detail.append("Everything you typed is still here, so you can try again, or email ", emailLink(), " instead.");
      const parts = [el("p", "Your inquiry didn’t send.", { class: "inq__status-title" }), detail];
      if (error && error.message && !/fetch|network/i.test(error.message)) {
        parts.push(el("p", "Details: " + error.message, { class: "inq__status-detail" }));
      }
      setStatus("error", parts);
      statusEl.focus();
    } finally {
      setPending(false);
    }
  });
})();
