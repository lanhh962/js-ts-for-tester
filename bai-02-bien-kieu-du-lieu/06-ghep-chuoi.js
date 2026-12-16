/*
//ghép chuỗi dùng dấu + hoặc tempalte string
let firstName = 'LAN';
let lastName ='anh';
let fullName = firstName + ' ' + lastName;
console.log (fullName);
console.log('HỌ tên: ' + fullName);


let number = 120;
let numberString = '333';
console.log (number + numberString);

//Tách chuỗi dùng split
const pageTitle= "Lan anh | xinh gai -  dang iu";
const pageTitlesau = pageTitle.split('|');
console.log(pageTitlesau);
console.log(pageTitlesau[1]);

const s1=pageTitlesau[1]; //GÁN giá trị sau khi tách thành 1 biến
console.log(s1==='LA');
*/

const text = "Khoi 10 co 20 lop va tong la 3,000 hoc sinh";
const text1 = text.split(' ')[8];
console.log(text1);
const text1sua =parseInt(text1.replace(',',''));
console.log(text1sua);
console.log(text1sua===3000);
console.log(text1sua + 10);
console.log(text1sua + '10');