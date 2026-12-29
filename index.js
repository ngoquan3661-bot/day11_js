
console.log("Cau1"); // undefined
let fullName = " Nguyễn Văn A ";
let birthYear = 2005;
let averageScore = 8.5;
let isGraduated = "false";

// Tính tuỏi dựa vào nămm hiện tại
let age = 2026 - birthYear;

// In dữ liệu
console.log("Kiểu dữ liệu fullName:", typeof fullName);
console.log("Kiểu dữ liệu fullName:", typeof birthYear);
console.log("Kiểu dữ liệu fullName:", typeof averageScore);
console.log("Kiểu dữ liệu fullName:", typeof isGraduated);
console.log("Kiểu dữ liệu fullName:", typeof age);

//In thông tin học viên
console.log("Họ tên", fullName);
console.log("Tuổi", age);
console.log("Điểm trung bình ", averageScore);
console.log("Đã tốt nghiệp:", isGraduated);

//cau2
console.log("Cau2");
let a = "15";
let b = "4";
console.log("a + b trước khi ép dữ liệu", a + b); // vì a và b trong "" nên khi cộng sẽ nối chuỗi lại với nhau

let numA = Number(a);
let numB = Number(b);

console.log("Tổng :", numA + numB); // 19
console.log("Hiệu :", numA - numB);
console.log("Tích :", numA * numB);
console.log("Thương :", numA / numB);
console.log("Phần dư :", numA % numB);
console.log("a > b :", numA > numB);
console.log("a < b :", numA < numB);
console.log("a == b :", numA == numB);
console.log("a != b :", numA != numB);

// cau 3
console.log("Cau3");
let score = 10;
let absentDay = 2;

if (score < 0 || score > 10) {
  console.log("Điểm không hợp lệ");
}else if ( score >= 9){
    console.log("Giỏi");
}else if (score >= 8 && score < 9){
console.log("Khá");
}else if (score >= 6.5 && score < 8){
    console.log(" khá");
}else if (score >= 5 && score < 6.5){
    console.log("Trung bình");
}else if (score < 5){
    console.log("Yếu");
}

if ( score >=8 && absentDay <= 2){
    console.log("Được nhận học bổng");
}else{
    console.log("Không được nhận học bổng");
}

