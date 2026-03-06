function calcular(){

let valorHora = 168;
let valorDependente = 80;

let horas = Math.floor(Math.random()*251);
let dependentes = Math.floor(Math.random()*7);

let salarioBruto = (horas * valorHora) + (dependentes * valorDependente);

let inss = salarioBruto * 0.085;
let ir = salarioBruto * 0.05;

let salarioFinal = salarioBruto - inss - ir;

document.getElementById("res").innerHTML =
"Horas trabalhadas: " + horas + "<br>" +
"Dependentes: " + dependentes + "<br><br>" +
"Salário bruto: R$ " + salarioBruto.toFixed(2) + "<br>" +
"Desconto INSS: R$ " + inss.toFixed(2) + "<br>" +
"Desconto IR: R$ " + ir.toFixed(2) + "<br>" +
"Salário final: R$ " + salarioFinal.toFixed(2);

}