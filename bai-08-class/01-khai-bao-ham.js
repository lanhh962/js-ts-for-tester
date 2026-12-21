class HocSinh{
    diaChiTruong ="Hà Nội"

    constructor(name,age,address){ //dungf de truyen tham so tu ngoai vao cho cac bien trong class
        this.hoTen = name;
        this.tuoi = age;
        this.diaChi = address;
    }


    getInfor(){
        console.log("Họ tên: "+this.hoTen);
        console.log("Tuổi: "+this.tuoi);
        console.log("Địa chỉ: "+ this.diaChi);
        console.log("Địa chỉ trường: "+this.diaChiTruong);
    }
}

const hocSinh1 = new HocSinh("Lan Anh",25,"Hà Nam");
const hocSinh2 = new HocSinh("Lan Anh 2",26);

hocSinh1.getInfor();