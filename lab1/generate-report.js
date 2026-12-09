const fs = require('fs');
const path = require('path');
const PDFDocument = require('pdfkit');

const root = __dirname;
const outputDir = path.join(root, 'report');
const outputFile = path.join(outputDir, 'lab1-report.pdf');
const font = 'C:\\Windows\\Fonts\\arial.ttf';
const boldFont = 'C:\\Windows\\Fonts\\arialbd.ttf';

fs.mkdirSync(outputDir, { recursive: true });

const doc = new PDFDocument({ size: 'A4', margins: { top: 48, bottom: 48, left: 50, right: 50 } });
doc.pipe(fs.createWriteStream(outputFile));
doc.registerFont('Arial', font);
doc.registerFont('Arial-Bold', boldFont);
doc.font('Arial');

function heading(text) {
  doc.moveDown(0.25).font('Arial-Bold').fontSize(13).fillColor('#1f2937').text(text);
  doc.moveDown(0.15).font('Arial').fontSize(10).fillColor('#111827');
}

function paragraph(text) {
  doc.font('Arial').fontSize(10).fillColor('#111827').text(text, { lineGap: 3, align: 'justify' });
  doc.moveDown(0.5);
}

function bullet(text) {
  doc.font('Arial').fontSize(10).fillColor('#111827').text(`• ${text}`, { indent: 10, lineGap: 2 });
}

doc.font('Arial-Bold').fontSize(20).fillColor('#1f2937').text('Лабораторна робота №1', { align: 'center' });
doc.moveDown(0.25);
doc.font('Arial-Bold').fontSize(15).text('Домен і модель даних', { align: 'center' });
doc.moveDown(0.8);

doc.font('Arial').fontSize(10).text('Предметна область: майстерня реставрації та ремонту музичних інструментів', { align: 'center' });
doc.moveDown(1);

heading('1. Опис предметної області');
paragraph('Майстерня приймає музичні інструменти від клієнтів. Для кожного інструмента створюється замовлення на діагностику, ремонт або реставрацію. Замовлення проходить декілька етапів і може включати роботи різних майстрів. Система також враховує комплектуючі, які витрачено під час ремонту.');

heading('2. Сутності системи');
bullet('Client описує клієнта майстерні.');
bullet('Instrument описує конкретний інструмент і його власника.');
bullet('RepairOrder описує замовлення і поточний стан ремонту.');
bullet('Technician описує майстра.');
bullet('WorkRecord описує окрему виконану роботу.');
bullet('Part описує наявну комплектуючу.');
bullet('RepairPartUsage описує факт витрати комплектуючої в замовленні.');

doc.moveDown(0.5);
heading('3. Основні зв’язки');
bullet('Один клієнт може мати багато інструментів.');
bullet('Один інструмент може проходити багато ремонтів.');
bullet('Одне замовлення містить багато записів роботи.');
bullet('Один майстер може виконувати багато записів роботи.');
bullet('Одне замовлення може використовувати багато комплектуючих.');

doc.moveDown(0.5);
heading('4. Ключі та цілісність');
paragraph('Для кожної сутності визначено первинний ключ. Зв’язки з’єднані через зовнішні ключі. Телефон клієнта і серійний номер інструмента мають бути унікальними. Замовлення не може посилатися на неіснуючий інструмент, а запис роботи — на неіснуючі замовлення або майстра.');

heading('5. Нормалізація');
paragraph('Клієнт винесений окремо від інструмента. Замовлення окремо від самого інструмента, тому один інструмент може проходити кілька ремонтів у різні роки. Зв’язок замовлення і комплектуючої реалізовано асоціативною сутністю RepairPartUsage, бо він має власні дані: кількість і ціну на момент витрати.');

heading('6. Реалізація типів у JavaScript');
paragraph('Для наступних лабораторних типи сутностей можна використовувати як класи JavaScript. У файлі model.js створено Client, Instrument, RepairOrder, Technician, WorkRecord, Part і RepairPartUsage. Клас RepairPartUsage перевіряє, що кількість комплектуючих є додатним цілим числом.');

heading('7. ER-модель');
const image = path.join(root, 'er-model.png');
if (fs.existsSync(image)) {
  doc.moveDown(0.25);
  doc.image(image, { fit: [500, 410], align: 'center' });
}

doc.addPage();
heading('Короткі висновки');
paragraph('Модель охоплює повний життєвий цикл ремонту: прийняття інструмента, створення замовлення, призначення майстра, виконання роботи, витрата комплектуючих і видача інструмента клієнту. Усі зв’язки мають явні кардинальності, а асоціативна сутність не приховує атрибути зв’язку «багато до багатьох».');

doc.end();
console.log(outputFile);
