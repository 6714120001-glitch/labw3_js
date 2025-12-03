function convertTemperature(temp, scale) {
// แปลงจาก Celsius เป็น Fahrenheit (temp C -> temp F)
    if (scale === "C") {

        return (temp * 9 / 5) + 32;
    }
// แปลงจาก Fahrenheit เป็น Celsius (temp F -> temp C)
    else if (scale === "F") {

        return (temp - 32) * 5 / 9;
    }
    // กรณีที่ใส่ scale ไม่ถูกต้อง
    else {
        return "Invalid scale. Use 'C' or 'F'.";
    }
}

console.log(`25 C in F: ${convertTemperature(25, "C")}`);
console.log(`77 F in C: ${convertTemperature(77, "F")}`);