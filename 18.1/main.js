const person = {
  name: "Nguyễn Văn Huy",
  age: 24,
  address: "Cầu Giấy, Hà Nội",
  phone: "0987654321",
};

const outputBai1 = document.getElementById("output-bai1");
outputBai1.innerHTML = `
    <p><strong>Họ và tên:</strong> ${person.name}</p>
    <p><strong>Tuổi:</strong> ${person.age}</p>
    <p><strong>Địa chỉ:</strong> ${person.address}</p>
    <p><strong>Số điện thoại:</strong> ${person.phone}</p>
`;

const student = {
  id: 1,
  name: "Nguyễn Văn A",
  gender: "nam",
  age: 20,
  mark: 8,
};

const newStudent = {
  id: 2,
  name: "Trần Thị B",
  gender: "nữ",
  age: 21,
  mark: 9.5,
};

const students = [];
students.push(student);
students.push(newStudent);

const studentFromArr = students[1];

const outputBai2 = document.getElementById("output-bai2");
outputBai2.innerHTML = `
    <p><em>👉 Đã thêm các học sinh vào mảng "students" (Độ dài mảng: ${students.length}).</em></p>
    <p><strong>Thông tin của "newStudent" truy xuất từ mảng:</strong></p>
    <p>- Mã số (ID): ${studentFromArr.id}</p>
    <p>- Tên học sinh: ${studentFromArr.name}</p>
    <p>- Giới tính: ${studentFromArr.gender}</p>
    <p>- Tuổi: ${studentFromArr.age}</p>
    <p>- Điểm số: ${studentFromArr.mark}</p>
`;

let topStudent = students[0];

for (let i = 1; i < students.length; i++) {
  if (students[i].mark > topStudent.mark) {
    topStudent = students[i];
  }
}

const outputBai3 = document.getElementById("output-bai3");
outputBai3.innerHTML = `
    <p>🏆 <strong>Học sinh đạt điểm cao nhất:</strong></p>
    <p>• ID: ${topStudent.id}</p>
    <p>• Họ và tên: ${topStudent.name}</p>
    <p>• Giới tính: ${topStudent.gender}</p>
    <p>• Tuổi: ${topStudent.age}</p>
    <p>• Điểm số: <strong>${topStudent.mark}</strong></p>
`;
