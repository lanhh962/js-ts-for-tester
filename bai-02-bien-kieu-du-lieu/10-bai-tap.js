const url ='/admin/authentication/forgot_password';
const baseUrl ='https://anhtester.com/';
console.log(baseUrl + url);

const pageTitle ='Perfex CRM | Anh Tester Demo - Login';
const title ='\n            Forgot Password        ';
const btn ='\n                    Confirm                ';

const titleNew =title.trim();
const btnNew = btn.trim();

console.log(title.length);
console.log(btn.length);
console.log(titleNew);
console.log(btnNew);
console.log(titleNew==='Forgot Password');
console.log(pageTitle.includes('Forgot'));

