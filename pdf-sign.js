import fs from "fs";
import { SignPdf } from "@signpdf/signpdf";
import { P12Signer } from "@signpdf/signer-p12";
import { plainAddPlaceholder } from "@signpdf/placeholder-plain";

const p12Path = "mycert.p12";
const pdfPath = "output.pdf";
const signedPdfPath = "my-new-signed.pdf";
const passphrase = "1234";
const signatureFieldName = "DigitalSignature";

async function signPdf() {
  try {
    const p12Buffer = fs.readFileSync(p12Path);
    const pdfBuffer = fs.readFileSync(pdfPath);

    const pdfWithPlaceholder = plainAddPlaceholder({
      pdfBuffer,
      reason: "Document approval",
      contactInfo: "admin@example.com",
      location: "IN",
      fieldName: signatureFieldName,
    });

    const signer = new P12Signer(p12Buffer, { passphrase });
    const signpdf = new SignPdf();
    const signedPdf = await signpdf.sign(pdfWithPlaceholder, signer);

    fs.writeFileSync(signedPdfPath, signedPdf);
    console.log("PDF signed successfully!");
  } catch (err) {
    console.error("Error signing PDF:", err.message);
  }
}

signPdf();