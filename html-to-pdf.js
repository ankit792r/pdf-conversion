import fs from "fs";
import Handlebars from "handlebars";
import { performance } from "perf_hooks";

const wkhtmltopdf = (await import("wkhtmltopdf")).default;

const templateHtml = fs.readFileSync("./template.html", "utf8");
const template = Handlebars.compile(templateHtml);

const html = template({
  country: "India",
  clientName: "Test user",
  signature: "test user",
  date: "12/21/2024",
});

const start = performance.now();

wkhtmltopdf(html, { pageSize: "A4" })
  .pipe(fs.createWriteStream("output.pdf"))
  .on("finish", () => {
    const end = performance.now();
    const duration = end - start;
    console.log(`PDF created in ${duration.toFixed(5)} ms`);
  });
