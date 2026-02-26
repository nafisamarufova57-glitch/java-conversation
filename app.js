// 1-masala: Yoshni hisoblash

// let yil = prompt("ENter your year of birth");
// yil = Number(yil);
// let current = 2026;

// alert(current - yil);

//=================================================
// 2-masala: Doira yuzasi
// S = ПЂ * rВІ
// Math.PI ishlating
// Math.pow() yoki r * r ishlating
// Natijani 2 xonagacha yaxlitlang (toFixed(2))

// let r = +prompt("Enter radius");
// let res = Math.PI * r * r;

// alert(res.toFixed(2));

//===========================================================
// 3-masala: 4-darajali ildiz
// Math.pow(son, 1/4) ishlating

// let a = +prompt("Number: ");
// alert(Math.pow(a, 1 / 4));

//==========================================================
// 4-masala: Valyuta konvertatsiyasi

// let dollar = prompt("Enter amount of $");
// dollar = Number(dollar);

// alert(`${dollar * 12500} so'm`);

//==============================================
// 5-masala: Tasodifiy son
// 22dan 99 gacha random son chiqaring.

// alert(Math.trunc(Math.random() * (99 - 22) + 22));

//===========================================
// Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.
// S = a * b
// P = 2 * (a + b)

// let a = 10;
// let b = 8;

// alert(`S ${a * b}  Perimetr ${2 * (a + b)}`);
//============================================
// Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.
// L = ПЂ * d
// ПЂ = 3.14
// r = d / 2;
// S = ПЂ * r^2

// let d = 5;

// console.log(
//   `L - uzunligi ${(Math.PI * d).toFixed(2)}, S - yuzasi ${(
//     Math.PI *
//     (d / 2)
//   ).toFixed(2)}`
// );

//============================================
// Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.
// V = a^3
// S = 6 * a^2

// let a = 3;
// let v = a ** 3;
// let s = 6 * a ** 2;

// alert(`V - ${v}, S - ${s}`);

//============================================
// Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.
// V = a * b * c
// S = 2 * (a * b + b * c + a * c)

// let a = 2;
// let b = 3;
// let c = 4;

// let v = a * b * c;
// let s = 2 * (a * b + b * c + a * c);

// alert(`V - ${v}, S - ${s}`);

//============================================
// Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin.
// M = (a + b) / 2

// let a = 10;
// let b = 15;
// let m = (a + b) / 2;

// alert(m);

//============================================

// Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.
// c = a2+b2
// P = a + b + c

// let a = 3;
// let b = 4;
// let c = a ** 2 + b ** 2;
// alert(a + b + c);

//============================================
// Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.
// S1 = ПЂ * r1
// S2 = ПЂ * r2
// S = ПЂ * (r1^2 в€’ r2^2).

// let r1 = 16;
// let r2 = 8;
// let s1 = Math.PI * r1;
// let s2 = Math.PI * r2;
// alert(`s1 - ${s1.toFixed(2)} s2 - ${s2.toFixed(2)}
//     S - ${(Math.PI * (r1 ** 2 - r2 ** 2)).toFixed(2)}`);

//============================================
// Begin8. Aylananing uzunligi L berilgan. Uning radiusi R va yuzasi S aniqlansin.
// L = 2 * ПЂ * R
// S = ПЂ * R^2
// ПЂ = 3.14

// let l = 30;
// let r = (l / 2) * Math.PI;
// let s = Math.PI * r ** 2;
// alert(`S - ${s.toFixed(2)}`);

//============================================
// Begin9. Tekislikdagi berilgan ikki nuqta (x1, y1) va (x2, y2) orasidagi L masofa topilsin.
// L = (x1-x2)2 + (y1 - y2)2

// let x1 = 3;
// let y1 = 6;
// let x2 = 2;
// let y2 = 4;
// let l = (x1 - x2) ** 2 + (y1 - y2) ** 2;

// alert(l);

//============================================
// Begin10. A, B va C sonlari berilgan. A ni qiymati B ga, B ni qiymati C ga va C ni qiymati A ga almashtirilsin.
//  A, B va C ning yangi qiymatilari ekranga chiqarilsin.

// let a = 1;
// let a1 = a;
// let b = 2;
// let c = 3;

// a = b;
// b = c;
// c = a1;

// console.log(a, b, c);

//============================================
// Begin11. x ning qiymati berilganda y funksiyaning qiymati aniqlansin.
// y = 4 * (x - 3)^6 - 7 * (x - 3)^3 + 2

// let x = 2;
// let y = 4 * (x - 3) ** 6 - 7 * (x - 3) ** 3 + 2;

// alert(y);

//============================================
// Begin12. A soni berilgan. A ning darajalarini aniqlovchi programma tuzilsin.
// A^3вЂљ A^6вЂљ A^9, A^15

// let a = 4;
// console.log(a ** 3, a ** 6, a ** 9, a ** 15);

//============================================
// Begin13. Temperatura Tf (farengeyt) da berilgan. Temperatura qiymatini Tc (gradus selsiy) ga o`tkazuvchi programma tuzilsin.
// Tc = (Tf - 32) * 5/9

// let fr = 12.8;
// let gr = ((fr - 32) * 5) / 9;

// alert(gr.toFixed(2));

//============================================
// Begin14. X kg shokolad A so`m turadi va Y kg konfet B so`m turadi. 1 kg shokolad 1 kg konfetdan qancha qimmat turishini
//  aniqlovchi programma tuzilsin.

// let choc = 4;
// let price1 = 300;
// let sweets = 6;
// let price2 = 300;
// alert(price1 / choc.toFixed(2) - price2 / sweets.toFixed(2));

//========================================================
// Begin15. Abdulaziz X kg olmani A soвЂ™mdan, Y kg olmani B soвЂ™mdan sotib oldi. Abdulaziz jami qancha savdo qilgan?

// let first = 10;
// let price1 = 10;

// let second = 22;
// let price2 = 8;

// alert(`Jami - ${first * 10 + second * price2} so'm`);

// ========================================================================
