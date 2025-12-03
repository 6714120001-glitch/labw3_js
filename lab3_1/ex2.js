/*
  ฟังก์ชัน: isEvenOrOdd
  หน้าที่: ตรวจสอบว่าตัวเลข 'num' เป็นเลขคู่ (Even) หรือเลขคี่ (Odd)
  แนวคิด: ใช้ตัวดำเนินการ % (Modulus)
*/
function isEvenOrOdd(num) {
    // ตัวเลขคู่คือตัวเลขที่หารด้วย 2 แล้วเหลือเศษ 0
    if (num % 2 === 0) {
        return "Even"; // เลขคู่
    } else {
        return "Odd";  // เลขคี่
    }
}

// ตัวอย่างการใช้งาน
console.log(`ตัวอย่าง 1 (7): ${isEvenOrOdd(7)}`); // ผลลัพธ์: Odd
console.log(`ตัวอย่าง 2 (4): ${isEvenOrOdd(4)}`); // ผลลัพธ์: Even
console.log(`ตัวอย่าง 3 (0): ${isEvenOrOdd(0)}`); // ผลลัพธ์: Even