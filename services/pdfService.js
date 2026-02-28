const PDFDocument = require("pdfkit");
const fs = require("fs");
const cloudinary = require("../config/cloudinary");

// Generate PDF and upload to Cloudinary
const generatePrescriptionPDF = async (prescription) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const tempFilePath = `./temp_${Date.now()}.pdf`;
      const stream = fs.createWriteStream(tempFilePath);
      doc.pipe(stream);

      doc.fontSize(20).text("Prescription", { align: "center" });
      doc.moveDown();
      doc.fontSize(14).text(`Patient ID: ${prescription.patient}`);
      doc.text(`Doctor ID: ${prescription.doctor}`);
      doc.text(`Date: ${new Date().toLocaleDateString()}`);
      doc.moveDown();

      doc.text("Medicines:");
      prescription.medicines.forEach((med, idx) => {
        doc.text(`${idx + 1}. ${med.name} - ${med.dosage}, ${med.duration}, ${med.instructions}`);
      });

      doc.moveDown();
      doc.text(`Additional Notes: ${prescription.additionalNotes || "N/A"}`);

      doc.end();

      stream.on("finish", async () => {
        const result = await cloudinary.uploader.upload(tempFilePath, { resource_type: "auto" });
        fs.unlinkSync(tempFilePath); // remove temp file
        resolve(result.secure_url);
      });
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generatePrescriptionPDF };