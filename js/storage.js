async function load(proj){
    
    let fs = await navigator.storage.getDirectory();
    let up = await fs.getDirectoryHandle("User Projects");
    let folder = await up.getDirectoryHandle(proj);
    let htmlg = await folder.getFileHandle("index.html");
    let cssg = await folder.getFileHandle("style.css");
    let jsg = await folder.getFileHandle("app.js");
    let html = await htmlg.getFile();
    let css = await cssg.getFile();
    let js = await jsg.getFile();
    let ht = await html.text();
    let ct = await css.text();
    let jt = await js.text();
    
    document.getElementById("html").value =  ht;
    document.getElementById("css").value =  ct;
    document.getElementById("js").value =  jt;
    localStorage.setItem("prevProj", proj);
    updatePreview();
    toast(`Loaded ${proj}`);
    /*if(isShown($("#projects-Container")) == true){
        $("#projects-Container").style.display="none";
    }*/
}


async function create(){
    let projName = prompt("Create new project... Enter project name").trim();

     let template = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
  
  </style>
  <title>${projName}</title>
</head>
<body>
    <h1>${projName}</h1>
  
  <script>
  </script>
</body>
</html>



`;
    let fs = await navigator.storage.getDirectory();
    let up = await fs.getDirectoryHandle("User Projects", {create: true});
    let newProj = await up.getDirectoryHandle(projName.trim(), {create: true});
    
    let html = await newProj.getFileHandle("index.html", {create: true});
    let css = await newProj.getFileHandle("style.css", {create: true});
    let js = await newProj.getFileHandle("app.js", {create: true});
    
    let hw = await html.createWritable();
    await hw.write(template);
    await hw.close();
    await listItems();
    await load(newProj.name);
}

/*async function save(proj, filename, data){
    let fs = await navigator.storage.getDirectory();
    let ts = await fs.getDirectoryHandle(proj);
    
    let file = await ts.getFileHandle(filename);
    let wr = await file.createWritable();
    await wr.write(data);
    await wr.close();
}*/


async function save(proj, filename, data) {
  let fs = await navigator.storage.getDirectory();
  let up = await fs.getDirectoryHandle("User Projects")  
  let ts = await up.getDirectoryHandle(proj);
  let file = await ts.getFileHandle(filename);
  
  let wr;
  try {
    wr = await file.createWritable();
    await wr.write(data);
  } finally {
    if (wr) {
      await wr.close(); // Guarantees the swap file closes securely
    }
  }
}


async function listItems(){
    $$(".proj").forEach((el)=>{el.remove()});
    let fs = await navigator.storage.getDirectory();
    let up = await fs.getDirectoryHandle("User Projects");
    for await (let [name, handle] of up.entries()){
        $("#projects-Container").innerHTML+=`
        <button class="proj" oncontextmenu="showM(event)" onclick="load(this.innerText)"><i class="fa fa-folder"></i>${name}</div>
   </button>
        
        `
    }
}

async function rm(proj){
  if(localStorage.getItem("prevProj")== proj){
    alert("❌Cannot delete current project while in use...");
    return;
  }
    if(confirm(`Delete ${proj}?`) == false)
    { return };
   let fs = await navigator.storage.getDirectory();
    let up = await fs.getDirectoryHandle("User Projects");
    await up.removeEntry(proj, {recursive: true});
    await listItems();
    toast(`Deleted project ${proj}`);
}



async function doExp(proj){
    let name = proj.trim();
    toast(`Exporting ${proj}...`);
    let fs = await navigator.storage.getDirectory();
    let up = await fs.getDirectoryHandle("User Projects");
    let folder = await up.getDirectoryHandle(proj);
    let htmlg = await folder.getFileHandle("index.html");
    let cssg = await folder.getFileHandle("style.css");
    let jsg = await folder.getFileHandle("app.js");
    let html = await htmlg.getFile();
    let css = await cssg.getFile();
    let js = await jsg.getFile();
    let ht = await html.text();
    let ct = await css.text();
    let jt = await js.text();
    let text = ht;
    let p = text.lastIndexOf("</body>");
    let sp = text.slice(0, p);
    let ss = text.slice(p);
    let is = "<script src='js/app.js'> </script> \n";
    let nt = sp+is+ss;
    text = nt;

    let c = text.lastIndexOf("</head>");
    let cs = text.slice(0, c);
    let cc = text.slice(c);
    let ic = "<link rel='stylesheet' href='css/style.css'> \n";
    let lt = cs+ic+cc;
    text = lt;
    ht = text;
    let hp = `${name}/index.html`;
    let cp = `${name}/css/style.css`;
    let jp = `${name}/js/app.js`;
    
    const zip = fflate.zipSync({
  [hp]: fflate.strToU8(ht),
  [cp]: fflate.strToU8(ct),
  [jp]: fflate.strToU8(jt)
});

const blob = new Blob([zip], {
  type: "application/zip"
});
    
    const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `[KingCode Export]--${name}.zip`;
  a.click();
    toast(`Exported ${proj}.zip`);
    URL.revokeObjectURL(blob);
};