/*let db;
let tx;

request.onsuccess = () =>{
  console.log("Success");
  db = request.result;
  console.log(db);
  let p = db.createObjectStore("preek");
  console.log(p)
  tx = db.transaction()
};










//console.log(request)



function createDB(name, version) {
  if(!name || !version){
    console.error("name and version are required");
    return;
  }
  let request = indexedDB.open(name, version);

  request.onsuccess = () =>{
  console.log(`Successfully created ${name} with version ${version}`);
};
}
*/



console.log(indexedDB);
console.log("KingCode" in indexedDB.databases());
console.log(indexedDB.databases());

let __dba;

window.idb = {
  createDatabase: async function(name){
    if(!name){
      console.error("Name is required");
      return
    };
    if (this.databases.includes(name)) {
      console.error(`${name} already exists`);
      return
    };
    
    let request = indexedDB.open(name, version = 1);
    request.onsuccess = () =>{
  console.log(`Successfully created ${name} with version ${version}`);
    request.result.close()
    }
    await __listdb();
  },

  listDatabases: function(){
    return this.databases;
  },

  databases: [],

  createStore: async function(dbname, name){
    if (!dbname || !name) {
      console.error("Database name and store name is required");
      return
    };
    
   let dbs = await indexedDB.databases();
    
   let test = await dbs.find(db => db.name == dbname);
    
    if (!test) {
      console.warn(`The database ${dbname} does not exists, create it using createDatabase(databaseName)`)
    return
    };
    let v = test.version;
    let nv = v+1;
    console.log(v);
    console.log(nv);
    
    
      let req1 = indexedDB.open(test.name, test.version);
    
       req1.onsuccess = () => {
      //  let result = req1.result;
        // console.log(req1);
         //console.log(result);
         console.log(req1);
        if (req1.result.objectStoreNames.contains(name)){
          console.warn(`${name} already exists in ${dbname}`);
         req1.result.close();
          return
        }else{
         req1.result.close();
          let req2 = indexedDB.open(test.name, nv);  
    req2.onerror = (e) => {console.log(e)}
        
      req2.onupgradeneeded = () => {
        let result = req2.result;
       let pe = result.createObjectStore(name, {keyPath: "id"});
        result.close();
      }
        }}
    
          
        },

};



  
async function __listdb(){
  let dbs = await indexedDB.databases();
   //let test = await dbs.find(db => db.name == "KingCode");
   //q await console.log(test);
 // await console.log(dbs);
  __dba = dbs;
  idb.databases = [];
  __dba.forEach((d) => {
    //console.log(d);
    idb.databases.push(d.name)
  })
}

__listdb()



console.clear()
