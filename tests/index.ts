let a:number= 123;
let b:string= 'guru';
console.log(a);

type User = {
    name: string;
    age: number;        
};

interface Employee{
    name: string;
    age: number;
    email: string;
}

enum Role{
    Admin='Guru',
    User='Sham',
    Guest='Peter'
}

console.log(Role.Admin);

//Interface vs Type examples
type User1 = {
    name: string;
    age: number;        
};      



    
