import { useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

function GenerateQR() {
  const [qrData, setQrData] = useState("");

  const generateQR = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/qr/generate");
      setQrData(res.data);
    } catch (error) {
      alert("Error generating QR");
    }
  };

  return (
    <div>
      <h3 style={{ color: "white" }}>Generate Attendance QR</h3>

      <button onClick={generateQR}>Generate QR</button>

      <br /><br />

      {qrData && (
        <div
          style={{
            backgroundColor: "#ffffff",   // ✅ PURE WHITE
            padding: "25px",
            borderRadius: "15px",
            width: "300px",
            margin: "20px auto",
            boxShadow: "0 0 20px rgba(0,0,0,0.2)"
          }}
        >
          <QRCodeCanvas
            value={qrData}
            size={200}
            bgColor="#ffffff"   // ✅ white background
            fgColor="#000000"   // ✅ black QR
            includeMargin={true} // ✅ important for scanner
          />
        </div>
      )}

      {qrData && (
        <p style={{ color: "white", wordBreak: "break-all" }}>
          {qrData}
        </p>
      )}
    </div>
  );
}

export default GenerateQR;