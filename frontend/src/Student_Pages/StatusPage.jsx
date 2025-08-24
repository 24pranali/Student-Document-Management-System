

import React, { useEffect, useState } from "react";
import axios from "axios";
// import Sidebar from "../components/Sidebar";
import Sidebar from "../Student_Home/Sidebar.jsx";
import "../Student_Styles/StatusPage.css";

// import "../styles/StatusPage.css";

const StatusPage = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const prnNo = localStorage.getItem("prnNo");

    if (!prnNo) {
      alert("PRN not found. Please complete your profile first.");
      return;
    }

    axios
      .get(`http://localhost:8080/document-requests/${prnNo}`)
      .then((response) => setRequests(response.data))
      .catch((error) => console.error("Error fetching request status:", error));
  }, []);

  const getStatusText = (status) => {
    switch (status) {
      case 1: return { text: "Pending", color: "orange" };
      case 2: return { text: "Approved", color: "green" };
      case 3: return { text: "Rejected", color: "red" };
      default: return { text: "Pending", color: "orange" };
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
  };

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div className="status-content">
        <h3 className="status-title">Request Status</h3>

        <table className="status-table">
          <thead>
            <tr>
              <th>Document Type</th>
              
              <th>Status</th>
              <th>Document</th>
              {/* <th>Uploaded Date</th> */}
             
            </tr>
          </thead>
          <tbody>
  {requests.map((req) => {
    const statusInfo = getStatusText(req.status);
    const fileUrl = `http://localhost:8080/document-requests/${req.id}/download`;
    const viewUrl = `http://localhost:8080/document-requests/${req.id}/view`;
    // const uploadDate = req.pdfUploadDate ? formatDate(req.pdfUploadDate) : "Not Uploaded";


    return (
      <tr key={req.id}>
        <td>{req.documentType || "N/A"}</td>
        <td style={{ color: statusInfo.color, fontWeight: "bold" }}>
          {statusInfo.text}
        </td>
        <td>
          {req.status === 3 ? (
            <span style={{ color: "red", fontStyle: "italic" }}>
              Reason: {req.rejectionReason || "No reason provided"}
            </span>
          ) : req.documentName ? (
            <React.Fragment>
              <a href={viewUrl} target="_blank" rel="noreferrer" className="doc-link">
                👁 View
              </a>
              <span className="divider">|</span>
              <a href={fileUrl} download className="doc-link">
                ⬇ Download
              </a>
            </React.Fragment>
          ) : (
            "Not Uploaded"
          )}
        </td>
        {/* <td>{uploadDate}</td> */}
      </tr>
    );
  })}
</tbody>

        </table>
      </div>
    </div>
  );
};

export default StatusPage;
