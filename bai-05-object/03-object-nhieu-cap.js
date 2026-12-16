// Tài khoản test có 3 cấp: adminUser -> profile -> address
const adminUser = {
  email: 'admin@example.com',
  role: 'admin',
  profile: {
    displayName: 'Admin Anh Tester',
    language: 'en',
    address: { city: 'Hà Nội', country: 'Việt Nam' },
  },
};

//Truy xuất giá trị thuộc tính trong object nhiều cấp
console.log(adminUser.profile.displayName);

//Cập nhật giá trị thuộc tính trong object
adminUser.profile.language="vi";

//xóa thuộc tính
delete adminUser.profile.address.country;
console.log(adminUser);