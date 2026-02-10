import fs from 'fs';
const writefileSync = (path, data) =>{
    try{
        fs.writeFileSync(path,data);
        console.log("file has been created sucessfully");

    }catch(error){
        console.log("Some Error occured...");
    }
}
const readFileSync = (path) =>{
    try{
        const data = fs.readFileSync(path,"utf-8");
        console.log(data);
    }catch(error){
        console.log("Some Error occured...")
    }
}
const appendFileSync = (path,data) =>{
    try{
        fs.appendFileSync(path, data);
        console.log("File has been appaende sucessfully");
    }catch(error){
        console.log("Some Error Occured...");
    }
}
writefileSync("test.txt", "Hello World\n");
appendFileSync("test.txt", "This is appended text\n");
readFileSync("test.txt");