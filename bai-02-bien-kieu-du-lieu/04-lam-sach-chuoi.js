// Chuỗi thật lấy từ thẻ <h1> của trang đăng nhập Admin CRM (\n là ký tự xuống dòng)
const rawHeading = '\n            Login        ';

console.log(rawHeading.length); //lenght là lấy độ dài của biến
console.log(rawHeading === 'Login'); //=== so sánh bằng trả true false

const heading = rawHeading.trim(); //trim loại bỏ khoảng trắng đầu cuối

console.log(heading);
console.log(heading.length);
console.log(heading === 'Login');