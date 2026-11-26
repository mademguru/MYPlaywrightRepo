

import * as XLSX from 'xlsx';

import * as path from 'path';


export function readExcelData<T>(filepath:string, sheename:string="sheet1"){
    const resolvedFilepath= path.resolve(filepath);

    const workbook = XLSX.readFile(resolvedFilepath);
    const worksheet = workbook.Sheets[sheename];
    const data= XLSX.utils.sheet_to_json<T>(worksheet);
    return data;
}