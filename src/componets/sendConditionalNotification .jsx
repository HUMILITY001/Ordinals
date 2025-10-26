function showPopup(message) {
  const popup = document.createElement("div");
  popup.textContent = message;

  Object.assign(popup.style, {
    position: "fixed",
    top: "20px",
    left: "50%",
    transform: "translateX(-50%)",
    backgroundColor: "#333",
    color: "#fff",
    padding: "10px 20px",
    borderRadius: "8px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
    zIndex: 9999,
    fontSize: "16px",
    opacity: "0",
    transition: "opacity 0.3s ease",
  });

  document.body.appendChild(popup);

  requestAnimationFrame(() => {
    popup.style.opacity = "1";
  });

  setTimeout(() => {
    popup.style.opacity = "0";
    setTimeout(() => popup.remove(), 300);
  }, 3000);
}

// Prevent duplicates
let notifiedIds = new Set();

export async function sendConditionalNotification(notif) {
  const { id, currentPrice, targetFP, collectionName } = notif;

  // Wait for async data if necessary
  const latestPrice = await Promise.resolve(currentPrice);

  if (Notification.permission !== "granted") {
    console.log("Notifications are not allowed.");
    return;
  }
  showPopup("Notification updated✅");
  // Only send once per ID
  if (latestPrice == targetFP) {
    notifiedIds.add(id);

    const notification = new Notification("Ordinals Alert", {
      body: `${collectionName} just hit ${targetFP}`,
      tag: "Ordinals-alert",
    });
    showPopup("Notification sent ✅");
    console.log("notification sent immediately ✅");

    // setTimeout(() => notification.close(), 5000);
  } else {
    console.log(
      `Current price is ${latestPrice}, target price is ${targetFP}. Notification not sent yet.`
    );
  }

  // Reset flag if price moves away again
  if (latestPrice !== targetFP && notifiedIds.has(id)) {
    notifiedIds.delete(id);
  }
}
