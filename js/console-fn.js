output.contentWindow.console.log = (...args) => {
  let kCons = document.getElementById("log-container");

  const text = args.map(arg =>
    typeof arg === "object" ? JSON.stringify(arg) : arg
  ).join(" ");

  kCons.innerHTML += `
    <div class="c-log">
      <p class="c-time">${new Date().toLocaleTimeString()}</p>
      <div class="overtext">
        <p class="c-result log">
          <i class="fa-solid fa-angle-right"></i> ${text}
        </p>
      </div>
    </div>
  `;
};

output.contentWindow.onerror = function(msg) {
  output.contentWindow.console.error("Error:", msg);
};

output.contentWindow.console.error=(text)=>{
  let kCons = document.getElementById("log-container");
kCons.innerHTML += `
<div class="c-log">
     <p class="c-time">${new Date().toLocaleTimeString()}</p>
   <div class="overtext">
     <p class="c-result err"><i class="fa-solid fa-circle-xmark"></i> ${text}</p>
   </div>
   </div>
`
};

output.contentWindow.console.warn=(text)=>{
  let kCons = document.getElementById("log-container");
kCons.innerHTML +=
 `<div class="c-log">
     <p class="c-time">${new Date().toLocaleTimeString()}</p>
   <div class="overtext">
     <p class="c-result warn"><i class="fa-solid fa-triangle-exclamation"></i> ${text}</p>
   </div>
   </div>`
};

output.contentWindow.console.ptc=(text)=>{
  let kCons = document.getElementById("log-container");
kCons.innerHTML += `
<div class="c-log">
     <p class="c-time">${new Date().toLocaleTimeString()}</p>
   <div class="overtext">
     <p class="c-result"> <i class="fa-solid fa-angle-left"></i> ${text}</p>
   </div>
   </div>
`
};

output.contentWindow.console.clear=()=>{
  let kCons = document.getElementById("log-container");
  kCons.innerHTML = "";
};

