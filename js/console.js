let cosInp = document.getElementById("console-input");

cosInp.onkeydown = function (e) {
  if (e.key === "Enter") {
    e.preventDefault();

    let value = cosInp.value;

    output.contentWindow.console.ptc(value);

    try {
      let result = output.contentWindow.eval(value);
      output.contentWindow.console.log(result);
      scrollBottom();
    } catch (error) {
      output.contentWindow.console.error(error);
      scrollBottom();
    }

    cosInp.value = "";
    scrollBottom();
  }
};

var kConsBtn = document.createElement("button");
kConsBtn.innerHTML = "⌨";
kConsBtn.id = "cbtn";

kConsBtn.style.cssText = `
  height: 40px;
  width: 40px;
  border-radius: 12px;
  border: none;
  background-color: rgba(180,180,180,0.8);
  position: fixed;
  bottom: 100px;
  right: 14px;
  font-size: 20px;
  color: white;
  z-index: 99999;
  cursor: grab;
  user-select: none;
  touch-action: none;
`;

document.body.appendChild(kConsBtn);

//  console toggle logic
function toggleConsole(){
  const cons = document.getElementById("king-ebuka-console");

  if (sessionStorage.getItem("consoleShown") === "true") {
    cons.style.display = "none";
    sessionStorage.setItem("consoleShown", "false");
  } else {
    cons.style.display = "block";
    scrollBottom();
    document.getElementById("console-input").focus();
    sessionStorage.setItem("consoleShown", "true");
  }
}

// ---------------- DRAG SYSTEM ----------------
let offsetX = 0;
let offsetY = 0;
let startX = 0;
let startY = 0;
let isDragging = false;
let hasMoved = false;

kConsBtn.addEventListener("pointerdown", (e) => {
  e.preventDefault();

  isDragging = true;
  hasMoved = false;

  startX = e.clientX;
  startY = e.clientY;

  const rect = kConsBtn.getBoundingClientRect();
  offsetX = e.clientX - rect.left;
  offsetY = e.clientY - rect.top;

  kConsBtn.style.cursor = "grabbing";
});

document.addEventListener("pointermove", (e) => {
  if (!isDragging) return;

  const dx = Math.abs(e.clientX - startX);
  const dy = Math.abs(e.clientY - startY);

  // only start drag if movement is enough
  if (dx > 5 || dy > 5) {
    hasMoved = true;
  }

  if (!hasMoved) return;

  kConsBtn.style.left = (e.clientX - offsetX) + "px";
  kConsBtn.style.top = (e.clientY - offsetY) + "px";

  kConsBtn.style.right = "auto";
  kConsBtn.style.bottom = "auto";
});

document.addEventListener("pointerup", () => {
  if (!isDragging) return;

  isDragging = false;
  kConsBtn.style.cursor = "grab";

  // treat as click if no drag happened
  if (!hasMoved) {
    toggleConsole();
  }
});

output.contentWindow.console.log("KingConsole");
