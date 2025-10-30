class Employee {
    constructor() {
        this.basePermanentEmployee = 8000000;
        this.baseContractEmployee =  6000000;
    }
}

class PermanentEmployee extends Employee {
    salary(bonusSalary) {
        let totalSalary = this.basePermanentEmployee + (bonusSalary * this.basePermanentEmployee);
        let totalBonus = this.basePermanentEmployee * bonusSalary;
        return console.log(`Budi memiliki gaji ${this.basePermanentEmployee} dengan bonus 10% = ${totalBonus},
            Total gaji yang diterima ${this.basePermanentEmployee} + ${totalBonus} = ${totalSalary}`);
    }
}

class ContractEmployee extends Employee {
    salary(bonusSalary) {
        let totalSalary = this.baseContractEmployee + (bonusSalary * this.baseContractEmployee);
        let totalBonus = this.baseContractEmployee * bonusSalary;
        return console.log(`Sita memiliki gaji ${this.baseContractEmployee} dengan bonus 5% = ${totalBonus},
            Total gaji yang diterima ${this.baseContractEmployee} + ${totalBonus} = ${totalSalary}`);
    }
}

const permanentEmployee = new PermanentEmployee();
permanentEmployee.salary(10/100);

const contractEmployee = new ContractEmployee();
contractEmployee.salary(5/100);