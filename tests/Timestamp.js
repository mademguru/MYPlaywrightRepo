

function timeStamp(basePath) {
    const timestamp = new Date().toISOString()
        .replace(/[:.]/g, '-')
        .replace('T', '_')
        .slice(0, -5); // Removes milliseconds and Z
    
    const parts = basePath.split('.');
    const extension = parts.pop();
    return `${parts.join('.')}_${timestamp}.${extension}`;
}

function testTime(){
    const basePath = 'testfile.txt';
    const result = timeStamp(basePath);
    console.log(result); // Example output: testfile_2024-06-01_12-00-00.txt    
}

function jj(test){
    const bas= test.split('.');
    console.log(bas);
}
jj('guru');