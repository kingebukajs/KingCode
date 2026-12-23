/*KingCode v6.5*/
console.log(
  "%c## KingCode v6.5 ##",
  "color:#09d89e;font-size:18px;font-weight:bold;font-family:monospace;"
);

console.log(
  "%c👑 King Ebuka 👑",
  "color:#ffd700;font-size:14px;font-weight:bold;"
);

console.log(
  "%c(() => {[`</>`]})();",
  `
    color:#09d89e;
    background:#111;
    font-weight:bold;
    font-size:14px;
    font-family:monospace;
    padding:4px 8px;
    border-radius:4px;
  `
);
//sessionStorage.setItem("isLoaded", "stuff");



/*welcome page*/
function verif() {
  if ("isLoaded" in sessionStorage){
    let welcomePage = $("#welcome");
    let main = $("#main");
    welcomePage.style.display = 'none';
    main.style.display = 'block';
    setTimeout(() => {load(localStorage.getItem("prevProj"))}, 500);
  } else {
    showName();
  }
}

function enableButton() {
  document.getElementById("open-button").disabled = false; 
}

/**Show and save user name**/
function showName() {
  let welcuser = document.getElementById('user-name');
  if ("userName" in localStorage) {
  welcuser.innerText = localStorage.getItem("userName")
  display1();
  } else {
    (async () => {
        let userName = await pro("Welcome to KingCode, please enter your name to continue...");
        localStorage.setItem("userName", userName);
        welcuser.innerText = userName;
        display1();
    })();
}
}

/**Fake typing logs**/
   
    let log1 = document.getElementById('log1');
    let log2 = document.getElementById('log2');
    let log3 = document.getElementById('log3');
    let log4 = document.getElementById('log4');
    let log5 = document.getElementById('log5');
    let log6 = document.getElementById('log6');
    let message1 = ">_Booting_KingCode_Editor...";
    let message2 = ">_Checking_system_environment...";
    let message3 = ">_Loading_editor_engine...";
    let message4 = ">_Loading_developer_console...";
    let message5 = ">_Initializing_autocomplete...";
    let message6 = ">_Editor_ready._Open_KingCode!";
    let i1 = 0;
    let i2 = 0;
    let i3 = 0;
    let i4 = 0;
    let i5 = 0;
    let i6 = 0;
    function display1() {
  log1.innerText += message1.charAt(i1);
 i1++;
setTimeout(display1, 30);

if(i1 == message1.length){
  display2();
}
}

    function display2() {
  log2.innerText += message2.charAt(i2);
 i2++;
setTimeout(display2, 30);
if(i2 == message2.length){
  display3();
}
}

    function display3() {
  log3.innerText += message3.charAt(i3);
 i3++;
setTimeout(display3, 30);
if(i3 == message3.length){
  display4();
}
};

    function display4() {
  log4.innerText += message4.charAt(i4);
 i4++;
setTimeout(display4, 30)
if(i4 == message4.length){
  display5();
}
}

    function display5() {
  log5.innerText += message5.charAt(i5);
 i5++;
setTimeout(display5, 30)
if(i5 == message5.length){
  display6();
}
}

    function display6() {
  log6.innerText += message6.charAt(i6);
 i6++;
setTimeout(display6, 30)
if(i6 == message6.length){
  enableButton();
}
}

  
  
async function openEditor() {
  let welcomePage = $("#welcome");
  let main = $("#main");
  welcomePage.style.display = 'none';
  main.style.display = 'block';
  sessionStorage.setItem("isLoaded", true);
  if(!("prevProj" in localStorage)){
    await create();
  }else{setTimeout(() => {load(localStorage.getItem("prevProj"))}, 500);
  }
}

//do b t n

function doBTN(){
  let tdisp = $("#welctime");
  let net = $("#net");
  let bdisp = $("#battery-display");
  let pdisp = $("#percent-dis");
  
  setInterval(()=>{tdisp.innerText=new Date().toLocaleTimeString()}, 500);
  
 let connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;

setInterval(() => {
  if (!connection) return;

  if (connection.type == "cellular") {

    if (connection.effectiveType == "slow-2g") {
      net.className = "fa-solid fa-signal"; // weak
    } else if (connection.effectiveType == "2g") {
      net.className = "fa-solid fa-signal";
    } else if (connection.effectiveType == "3g") {
      net.className = "fa-solid fa-signal";
    } else if (connection.effectiveType == "4g") {
      net.className = "fa-solid fa-signal"; // strong
    }

  } else if (connection.type == "wifi") {
    net.className = "fa-solid fa-wifi";
  }

  // offline
  if (!navigator.onLine) {
    net.className = "fa-solid fa-ban";
  }

}, 1000);
  
  setInterval(()=>{navigator.getBattery().then((battery) => {
  bdisp.value = battery.level * 100;
  pdisp.innerText = `${Math.round(battery.level*100)}%`;
});}, 1000);
  
}


/**assign variables**/
    let html = document.getElementById("html");
    let css = document.getElementById("css");
    let js = document.getElementById("js");
    let output = document.getElementById("output");
    let buttons = document.querySelectorAll(".buttons");
    let inputs = document.querySelectorAll(".inputsection");
    let its = document.querySelectorAll(".inputsection");
    const doc = output.contentDocument || output.contentWindow.document;
    let menu = $("#co-menu");
    let csnippets = document.getElementById("cselect");
    let inputarea = document.getElementById("inputarea");
    let fsp = document.getElementById('toggle1');
    let fse = document.getElementById('toggle2');
    let lsls = "layout" in localStorage;
    //swaped layout
    let slot = "0px";
    let slit = "80px";
    
    //normal layout
    let nlot = "82px";
    let nlit = "0px";
    

/**update preview**/
async function updatePreview() {
  
        
    let kCons = document.getElementById("log-container");
  kCons.innerHTML = "";

    // Update HTML
    doc.open();
   output.contentWindow.onerror = function(msg) {
  msg = String(msg)
    .replace(/^Uncaught SyntaxError: Failed to execute 'write' on 'Document':\s*/i, "");

  output.contentWindow.console.error(msg);
};
    doc.write(html.value);
    doc.close();
    
    // Update CSS
    let opstyle = document.createElement("style");
    output.contentDocument.head.appendChild(opstyle);
    opstyle.textContent = css.value;
    //run js
    
    try {
      output.contentWindow.eval(js.value)
    } catch (error) {
      output.contentWindow.console.error(error)
    }
    
    /*------save to storage------*/
     
  
     
    await save(localStorage.getItem("prevProj"), "index.html", html.value);
  
    await save(localStorage.getItem("prevProj"), "style.css", css.value);
  
    await save(localStorage.getItem("prevProj"), "app.js", js.value);
};

const debouncedUpdate = debounce(updatePreview, 2000);

inputs.forEach(input => {
  input.addEventListener('input', debouncedUpdate);
});



  
$("#html").addEventListener("keydown", function(e){
  let input =$("#html");
   if(e.key == "Enter"){
     autoCompDat.forEach(data=>{
       let cPos = input.selectionStart;
       let tbc = input.value.slice(0, cPos);
       let tac = input.value.slice(cPos);
      if(tbc.trimEnd().toLowerCase().endsWith(data.id) == true){
        e.preventDefault();
        let changed = tbc.slice(0, tbc.lastIndexOf(data.id));
        let toInput = changed + data.fullCode + tac;
        input.value = toInput;
        input.selectionStart = cPos + 2;
        input.selectionEnd = cPos+ 2;
        input.focus();
         debouncedUpdate();
        
      } else {debouncedUpdate()};
       
     })
     
   }else{debouncedUpdate()};
  
});
$("#css").addEventListener("keydown", function (e) { const input = $("#css");

if (e.key !== "Enter") { debouncedUpdate(); return; }

const cPos = input.selectionStart; const tbc = input.value.slice(0, cPos); const tac = input.value.slice(cPos); const text = tbc.trimEnd().toLowerCase();

for (const data of autoCompCss) { if (!text.endsWith(data.id)) continue;

e.preventDefault(); const pos = tbc.lastIndexOf(data.id); const changed = tbc.slice(0, pos); input.value = changed + data.fullCode + tac; const cursorPos = pos + data.fullCode.length - 1; input.selectionStart = cursorPos; input.selectionEnd = cursorPos; input.focus(); break; 

}

debouncedUpdate(); });


/**fsp ||fse**/
function enableFsp(e){  
  if(e.checked == true){  
    fse.checked = false;  
    inputarea.style.display = "none";  
    output.style.display = "block";
    output.style.height = "94vh";  
    output.style.marginTop = nlot;  
    $("#slb").hidden = true;
  }else{  
    inputarea.style.display = "block";  
    output.style.height = "47vh";  
    output.style.marginTop = lsls == true? slot : nlot;
      inputarea.style.height = "47vh";  
      inputarea.style.marginTop = lsls == true? slit : nlit;  
      $("#slb").hidden = false;
  }  
};  
  
function enableFse(e){  
  if(e.checked == true){  
    fsp.checked = false;  
    output.style.display = "none";  
    inputarea.style.display = "block";
      inputarea.style.height = "94vh";  
      inputarea.style.marginTop = "82px";  
      $("#slb").hidden = true;
  }else{  
    output.style.display = "block";  
    output.style.height = "47vh";
    output.style.marginTop = lsls == true? slot : nlot;
      inputarea.style.height = "47vh";  
      inputarea.style.marginTop = lsls == true? slit : nlit;  
      $("#slb").hidden = false;
  }  
};

function checkLayout() {
  if(lsls == true){
  output.before(inputarea);
    output.style.marginTop = slot;
      inputarea.style.marginTop = slit;
  }else{
output.after(inputarea);
    output.style.marginTop = nlot;
      inputarea.style.marginTop = nlit;
  }
};

function swapLayout(){
  if(lsls == false){
    lsls = true;
    localStorage.setItem("layout", "shii");
    checkLayout();
  }else if(lsls == true){
    lsls = false;
    localStorage.removeItem("layout");
    checkLayout();
  }
};

/**show or hide inputs**/
function show(inp) {
  king = inp;
  if (king == 'htmlinp') {
    inputs.forEach(input => {
  input.style.display = "none"
});
   buttons.forEach(button => {
     button.style.color = "#fff"
     button.style.borderTopColor = "#2e2e2e"
   });
    html.style.display = "block";
    $('#hbtn').style.color = '#09D89E';
    $('#hbtn').style.borderTopColor = 'yellow';
    html.focus();
  }
  
  else if (king == 'cssinp') {
    inputs.forEach(input => {
  input.style.display = "none"
});

   buttons.forEach(button => {
     button.style.color = "#fff"
     button.style.borderTopColor = "#2e2e2e"
   });
    css.style.display = "block";
    $('#cbtn').style.color = '#09D89E';
    $('#cbtn').style.borderTopColor = 'yellow';
    css.focus();
  }
  
  else {
    inputs.forEach(input => {
  input.style.display = "none"
});

   buttons.forEach(button => {
     button.style.color = "#fff"
     button.style.borderTopColor = "#2e2e2e"
   });
    js.style.display = "block";
    $('#jbtn').style.color = '#09D89E';
    $('#jbtn').style.borderTopColor = 'yellow';
    js.focus();
  }
};


function showM(e){
  e.preventDefault();
  menu.style.top = `${e.clientY}px`;
  menu.style.left = `${e.clientX}px`;
  menu.style.display = "flex";
  window._ctarg = e.target.closest(".proj");
  // remove old listener first
  document.removeEventListener("click", hideMenu);
  // add new one
  setTimeout(() => document.addEventListener("click", hideMenu), 0); 
}

function hideMenu(e){
  if(!e.target.closest("#co-menu")){
    $("#co-menu").style.display = "none";
    document.removeEventListener("click", hideMenu);
  }
}
/**move caret**/
/*function moveCaret(destination) {
  let kingEdit = window.currentInput;
  let currentPos = kingEdit.selectionStart;
  let prevChar = currentPos - 1;
  let nextChar = currentPos + 1;
  let going = destination;
  if (going == 'left') {
    let pos = Math.max(0, prevChar);
    kingEdit.selectionStart = pos;
    kingEdit.selectionEnd = pos;
    kingEdit.focus();
  } 
  else if (going == 'right') {
    let pos = Math.min(kingEdit.value.length, nextChar);
    kingEdit.selectionStart = pos;
    kingEdit.selectionEnd = pos;
    kingEdit.focus();
  }
}
*/

function scrollBottom() {
  let kCons = document.getElementById("log-container");
  kCons.scrollTop = kCons.scrollHeight;
};


/*let clickCount = 0;
const versionEl = document.getElementById("version");
versionEl.addEventListener("click", () => {
  clickCount++;

  if (clickCount === 3) {
    triggerPreeks();
    clickCount = 0;
  }

  setTimeout(() => {
    clickCount = 0;
  }, 1500);
});*/


async function showProjects(e) {
  e.stopPropagation();
    await listItems();
    const p = $("#projects-Container");
    p.style.display = isShown(p) ? "none" : "flex";
}


document.addEventListener("click", (e)=>{
  if(e.target !== $("#projects-Container")){
    $("#projects-Container").style.display = "none";
  }
})

/*async function checkForUpdates() {
  if (!("serviceWorker" in navigator)) return;

  const reg = await navigator.serviceWorker.ready;
  reg.active?.postMessage("CHECK_FOR_UPDATES");
}

checkForUpdates();

window.addEventListener("online", checkForUpdates);

setInterval(checkForUpdates, 60 * 60 * 1000);*/
