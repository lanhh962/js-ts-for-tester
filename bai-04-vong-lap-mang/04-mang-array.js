// // Giỏ đi chợ: nhiều món nằm trong một biến
// const basket = ['rau cải', 'cà chua', 'trứng'];

// console.log(basket.length);              // số món trong giỏ
// console.log(basket[0]);                  // món đầu tiên: chỉ số 0
// console.log(basket[basket.length - 1]);  // món cuối cùng
// console.log(basket[3]);                  // chỉ số không tồn tại

// basket.push('hành lá');                  // push đẩy 1 phần tử vào cuối giỏ
// console.log(basket);

// const removed = basket.pop();            // pop xóa cái cUỐI
// console.log(removed);
// console.log(basket);

// basket.splice(1,1);  //xóa 1 món , xóa phần tử thứ 2 và số lượng là 1, splice là chọn cái cần xóa
// console.log(basket)




let listMenu = ['Lanh', 'Trà', 'Nga', 'Hà', 'Dương'];
let timKiem =listMenu.includes('Q');

listMenu[5] ='ABC' //tHÊM or thay thế vị trí thứ 5 = tên abc
console.log(listMenu)

console.log(listMenu[0]==='Nga')
console.log(timKiem)