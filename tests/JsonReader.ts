import * as fs from 'fs';

export class JsonReader{

//    static readJson(){
//     const data = fs.readFileSync(`${__dirname}/testDatademo.json`, "utf-8");
//     return JSON.parse(data);
//    }

   static readJsonFile(file:string){
    return JSON.parse(fs.readFileSync(file, 'utf-8'))
   }
}

