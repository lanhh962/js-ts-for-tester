// let tuoi = 16;
// const diNghiaVu = tuoi >= 18 ? 'Đi nghĩa vụ qsu':'Chưa đủ tuổi';
// console.log(diNghiaVu)


const gioiTinh ='Nữ';
const tuoi = 18;

if(gioiTinh === 'Nam' || tuoi >= 18)
{
    console.log('Đủ tuổi đi NVQS');
}
else
{
    console.log('Chưa đủ tuổi đi NVQS');
}

if(gioiTinh !== 'Nam'){
    console.log('==> Đi nghĩa vụ');
}
else{
    console.log('k đi')
}

let lanhxg = 'true'
if(!lanhxg){
    console.log('Lanh hơi xinh');
}
else{
    console.log('Lanh xinh gái')
}