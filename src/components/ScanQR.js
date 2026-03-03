import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from "html5-qrcode";
import { useEffect, useRef } from "react";
import axios from "axios";

function ScanQR({ onAttendanceMarked }) {

  const hasScanned = useRef(false); // prevent multiple scans

  useEffect(() => {

    const scanner = new Html5QrcodeScanner(
      "reader",
      {
        fps: 5, // lower fps = better detection
        qrbox: { width: 250, height: 250 },
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE]
      },
      false
    );

    scanner.render(
      async (decodedText) => {

        if (hasScanned.current) return; // prevent double trigger
        hasScanned.current = true;

        try {
          const res = await axios.post(
            "http://localhost:8080/api/attendance/mark",
            {
              qrToken: decodedText,
              studentId: "S101"
            }
          );

          alert(res.data);

          if (onAttendanceMarked) {
            onAttendanceMarked();
          }

          await scanner.clear();

        } catch (error) {
          alert(error.response?.data || "Server error");
          hasScanned.current = false; // allow retry
        }
      },
      () => {}
    );

    // ✅ CLEANUP (Fix double camera issue)
    return () => {
      scanner.clear().catch(() => {});
    };

  }, []);

  return (
    <div>
      <h3>Scan QR to Mark Attendance</h3>
      <div id="reader" style={{ width: "350px", margin: "auto" }}></div>
    </div>
  );
}

export default ScanQR;