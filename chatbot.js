const chatBtn = document.createElement("button");
chatBtn.innerText = "💬";
chatBtn.style.position = "fixed";
chatBtn.style.bottom = "20px";
chatBtn.style.right = "20px";
chatBtn.style.padding = "15px";
chatBtn.style.borderRadius = "50%";
chatBtn.style.border = "none";
chatBtn.style.background = "#0b5ed7";
chatBtn.style.color = "white";
chatBtn.style.fontSize = "18px";
document.body.appendChild(chatBtn);

chatBtn.onclick = () => {
  window.open("https://wa.me/917575917700?text=Hello%20I%20want%20details", "_blank");
};
