## Project Overview
Utilities for turning HTML or existing PDFs into signed PDF documents.

- `html-to-pdf.js`: render `template.html` into `output.pdf`.
- `pdf-to-pdf.js`: clone `template.pdf` to `output.pdf`.
- `pdf-sign.js`: add a digital signature to `output.pdf` using a PKCS#12 certificate.

## Prerequisites
- Node.js 18+ and npm.
- `wkhtmltopdf` for HTML → PDF conversion.

```bash
sudo apt install wkhtmltopdf
```

## Install Dependencies
```bash
npm i
```

## PDF Generation
### HTML → PDF
```bash
node html-to-pdf.js
```
Produces `output.pdf` from `template.html` (roughly 200–250 ms on the sample file).

### PDF → PDF
```bash
node pdf-to-pdf.js
```
Copies `template.pdf` to `output.pdf` (roughly 40–60 ms on the sample file).

## Digital Signing Workflow
1. Generate a self-signed certificate bundle:

```bash
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout mykey.key -out mycert.crt \
  -subj "/C=US/ST=State/L=City/O=Organization/OU=OrgUnit/CN=example.com"

openssl pkcs12 -export -out mycert.p12 \
  -inkey mykey.key -in mycert.crt -passout pass:1234
```

2. Ensure `pdf-sign.js` references:
   - `output.pdf` (input PDF containing a `DigitalSignature` form field)
   - `mycert.p12` with passphrase `1234`
   - `@signpdf/signpdf`, `@signpdf/signer-p12`, `@signpdf/placeholder-plain`

3. Sign the PDF:

```bash
node pdf-sign.js
```

This injects a signature placeholder (if needed), signs using the PKCS#12, and writes `my-new-signed.pdf`.

## Troubleshooting
- `PKCS#12 MAC could not be verified`: passphrase mismatch when creating `mycert.p12`.
- `No ByteRangeStrings found`: the PDF lacks a signature placeholder; ensure `plainAddPlaceholder` runs or the form field contains the required `ByteRange`.
- `signpdf.sign is not a function`: use `import { SignPdf } from "@signpdf/signpdf"; const signpdf = new SignPdf();`.
- Module warning: add `"type": "module"` to `package.json` when using ES module syntax.