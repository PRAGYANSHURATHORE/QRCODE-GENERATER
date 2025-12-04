import React from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function SimpleQR() {
  const personData = `
  Name: Pragyanshu Rathore,      
  Email: pragyanshurathore2000@gmail.com,
  Phone: +91 7355245809
  `;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2> Personal Data QR Code</h2>

      <QRCodeCanvas 
        value={personData}
        size={200}
        bgColor="#ffffff"
        fgColor="#000000"
        level="M"
      />

      <pre style={{ marginTop: "20px", textAlign: "left" }}>
{personData}
      </pre>
    </div>
  );
}