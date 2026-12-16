const pageTitle = 'Perfex CRM | Anh Tester Demo - Login';

console.log(pageTitle.length);
console.log(pageTitle.toLowerCase());
console.log(pageTitle.toUpperCase());
console.log(pageTitle.includes('Login'));
console.log(pageTitle.includes('login'));
console.log(pageTitle.toLowerCase().includes('login'));
console.log(pageTitle.startsWith('Perfex CRM')); //ktra ở đầu có k
console.log(pageTitle.endsWith('Login')); //ktra ở cuối có k
console.log(pageTitle.replace('Login', 'Dashboard'));
console.log(pageTitle.split(' - '));
console.log(pageTitle.split(' - ')[1]);
console.log(pageTitle);

//ghép chuỗi dùng dấu + hoặc tempalte string
let firstName = 'LAN';
let lastName ='anh';
let fullName = firstName + ' ' + lastName;
console.log (fullName);
console.log('HỌ tên: ' + fullName);