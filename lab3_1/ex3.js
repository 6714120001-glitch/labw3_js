/*
  ฟังก์ชัน: countCharacter
  หน้าที่: นับจำนวนครั้งที่ตัวอักษร 'char' ปรากฏในสตริง 'str'
  แนวคิด: วนลูปและใช้คำสั่ง 'if'
*/
function countCharacter(str, char) {
    let count = 0; // ตัวแปรสำหรับเก็บจำนวนที่นับได้

    // 1. ทำให้ตัวอักษรที่ต้องการนับเป็นตัวพิมพ์เล็ก (หรือใหญ่) เพื่อให้การนับไม่คำนึงถึงขนาดตัวอักษร
    //    (ถ้าโจทย์ต้องการให้คำนึงถึงขนาดตัวอักษร ให้ลบ 2 บรรทัดนี้ออก)
    const lowerStr = str.toLowerCase();
    const lowerChar = char.toLowerCase();

    // 2. วนลูปผ่านทุกตัวอักษรในสตริง
    for (let i = 0; i < lowerStr.length; i++) {
        // 3. ตรวจสอบเงื่อนไขว่าตัวอักษรปัจจุบันตรงกับตัวอักษรที่ต้องการนับหรือไม่
        if (lowerStr[i] === lowerChar) {
            count++; // ถ้าตรงกัน ให้เพิ่มค่าตัวนับ
        }
    }

    return count;
}



// ตัวอย่างการใช้งาน
console.log(`ตัวอย่าง 1: ${countCharacter("javascript", "a")}`); // ผลลัพธ์: 2
console.log(`ตัวอย่าง 2: ${countCharacter("Hello World", "l")}`); // ผลลัพธ์: 3
console.log(`ตัวอย่าง 3: ${countCharacter("Programming", "m")}`); // ผลลัพธ์: 2