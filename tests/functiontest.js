function search(){
    console.log(`Hello search1`);
}

function search(){
    console.log(`hello search2`);
    setTimeout(()=>{
        console.log(`Next our time`);
    }, 1000)
}

search();
