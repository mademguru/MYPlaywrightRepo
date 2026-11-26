
import * as path from 'path';
import * as xlsx from 'xlsx';


import { fileURLToPath, FileUrlToPathOptions } from 'url';

const __filename=fileURLToPath(import.meta.url);
const __dirname=path.dirname(__filename);


const filepath = path.join(process.cwd(), __dirname, './ExcelData/MyData.xlsx');

const XLSX = (xlsx as any).default ?? xlsx;
console.log('__filename', __filename);
console.log('__dirname', __dirname);
const workbook = XLSX.readFile(filepath);
const worksheet= workbook.Sheets['Sheet1'];

const data= xlsx.utils.sheet_to_json<{
    username: string;
    password: string;
}> (worksheet);

for (const row of data) {
    console.log(`Username: ${row.username}, Password: ${row.password}`);
}

