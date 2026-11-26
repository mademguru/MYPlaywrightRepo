

import { readExcelData } from './src/tests/ExcelReader';

interface ExcelData {
    username: string;
    password: string;
}
const data = readExcelData<ExcelData>('./ExcelData/MyData.xlsx', 'Sheet1');
console.log(data);