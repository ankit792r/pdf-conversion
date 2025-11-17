import { PDFDocument } from "pdf-lib";
import fs from "fs";
import { performance } from "perf_hooks";

const templateBytes = fs.readFileSync("template.pdf");
const pdfDoc = await PDFDocument.load(templateBytes);

const form = pdfDoc.getForm();

const fields = form.getFields();

// Print field names and types
fields.forEach((f) => {
  console.log("Name:", f.getName(), "Type:", f.constructor.name);
});

// Example JSON
const data = {
  cityName: "Mumbai, India",
  delivererName: "Test user",
  delivererSignature: "test user",
  dateTime: "12/21/2024",
};

// Flatten the form (this makes fields non-editable)

const start = performance.now();
// Fill fields
form.getTextField("cityName").setText(data.cityName);
form.getTextField("delivererName").setText(data.delivererName);
form.getTextField("delivererSignature").setText(data.delivererSignature);
form.getTextField("dateTime").setText(data.dateTime);

form.flatten();
const pdfBytes = await pdfDoc.save();

const end = performance.now();
const duration = end - start;
console.log(`PDF created in ${duration.toFixed(5)} ms`);

fs.writeFileSync("output.pdf", pdfBytes);
