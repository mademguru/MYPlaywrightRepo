
class empDetails{
    public name: string;
    public age: number;
    public city: string;

    constructor(name: string, age: number, city: string){
        this.name = name;
        this.age = age;
        this.city = city;
    }

    public getDetails(){
        return `Name: ${this.name}, Age: ${this.age}, City: ${this.city}`;
    }
}

let re= new empDetails("Guru", 22, "New York");
console.log(re.getDetails());

export class Employee extends empDetails{
    public employerlocation:string;
    public branch:string;
    constructor(name: string, age: number, city: string, employerlocation: string, branch: string){
        super(name, age, city);
        this.employerlocation = employerlocation;
        this.branch = branch;
    }

    public getEmployeeDetails(){
        return `Employer Location: ${this.employerlocation}, Branch: ${this.branch}`;
    }
}