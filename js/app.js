(() => {
  const copy = {
    success: {title:"Success", message:"Everything went smoothly!", icon:"✓"},
    info: {title:"Info", message:"This is some information for you.", icon:"i"},
    warning: {title:"Warning", message:"Be careful with this next step.", icon:"!"},
    error: {title:"Error", message:"Something went wrong.", icon:"×"}
  };
  const timers = new WeakMap();

  function dismissToast(toast) {
    if (!toast || toast.classList.contains("removing")) return;
    clearTimeout(timers.get(toast));
    toast.classList.add("removing");
    toast.addEventListener("animationend", () => toast.remove(), {once:true});
    // Fallback for reduced-motion / animation-disabled environments.
    setTimeout(() => toast.remove(), 350);
  }

  function showToast(kind, variant) {
    const area = document.getElementById(`${variant}-area`);
    const data = copy[kind];
    if (!area || !data) return;

    const toast = document.createElement("div");
    toast.className = `toast ${kind}`;
    toast.setAttribute("role", kind === "error" ? "alert" : "status");

    const icon = document.createElement("span");
    icon.className = "toast-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = data.icon;

    const content = document.createElement("div");
    content.className = "toast-copy";
    const title = document.createElement("strong");
    title.textContent = data.title;
    const message = document.createElement("small");
    message.textContent = data.message;
    content.append(title, message);

    const close = document.createElement("button");
    close.className = "toast-close";
    close.type = "button";
    close.textContent = "×";
    close.setAttribute("aria-label", `Dismiss ${data.title.toLowerCase()} notification`);
    close.addEventListener("click", () => dismissToast(toast));

    toast.append(icon, content, close);
    area.prepend(toast);

    // Keep the demo tidy if a user clicks rapidly.
    while (area.children.length > 4) dismissToast(area.lastElementChild);

    timers.set(toast, setTimeout(() => dismissToast(toast), 5000));
  }

  document.querySelectorAll("[data-kind][data-target]").forEach(button => {
    button.addEventListener("click", () => {
      showToast(button.dataset.kind, button.dataset.target);
    });
  });
})();
