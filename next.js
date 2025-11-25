import { useState } from "react";
import { PDFDocument, StandardFonts } from "pdf-lib";

export default function Home() {
  const [formData, setFormData] = useState({
    fullName: "",
    executor: "",
    beneficiaries: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generatePDF = async () => {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 750]);
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

    const { fullName, executor, beneficiaries } = formData;

    const text = `
      LAST WILL AND TESTAMENT

      I, ${fullName}, declare this to be my Last Will and Testament.

      Executor:
      I appoint ${executor} as the executor of my estate.

      Beneficiaries:
      ${beneficiaries}

      Signed on this day.
    `;

    page.drawText(text, {
      x: 50,
      y: 700,
      size: 12,
      font,
      lineHeight: 18,
    });

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "will.pdf";
    link.click();
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Create Your Will</h1>
      <form>
        <label>
          Full Name:
          <input name="fullName" onChange={handleChange} />
        </label>
        <br />
        <label>
          Executor:
          <input name="executor" onChange={handleChange} />
        </label>
        <br />
        <label>
          Beneficiaries:
          <textarea name="beneficiaries" onChange={handleChange} />
        </label>
      </form>
      <button onClick={generatePDF}>Generate PDF</button>
    </div>
  );
}
