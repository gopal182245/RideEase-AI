import { jsPDF } from "jspdf";

export function downloadBookingReceipt(booking, user) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const w = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(6, 177, 237);
  doc.rect(0, 0, w, 90, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text("RideEase AI", 40, 50);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("Premium Smart Bike & E-Bike Rentals", 40, 70);

  // Receipt title
  doc.setTextColor(20, 20, 20);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Booking Receipt", 40, 130);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100);
  doc.text(`Booking #${booking.id}`, 40, 148);
  doc.text(`Issued: ${new Date().toLocaleString()}`, 40, 162);

  // Customer
  let y = 200;
  doc.setTextColor(20);
  doc.setFont("helvetica", "bold");
  doc.text("Customer", 40, y);
  doc.setFont("helvetica", "normal");
  doc.text(`${user?.name || "—"}`, 40, y + 16);
  doc.text(`${user?.email || ""}`, 40, y + 30);

  // Bike
  doc.setFont("helvetica", "bold");
  doc.text("Bike", 320, y);
  doc.setFont("helvetica", "normal");
  doc.text(`${booking.bike_name}`, 320, y + 16);
  doc.text(`${booking.bike_brand || ""}`, 320, y + 30);

  // Booking details table
  y = 280;
  doc.setFillColor(241, 245, 249);
  doc.rect(40, y, w - 80, 30, "F");
  doc.setFont("helvetica", "bold");
  doc.text("Item", 50, y + 20);
  doc.text("Details", 250, y + 20);
  doc.text("Amount", w - 110, y + 20);

  y += 50;
  doc.setFont("helvetica", "normal");
  const rows = [
    ["Start",    new Date(booking.start_date).toLocaleString(), ""],
    ["End",      new Date(booking.end_date).toLocaleString(),   ""],
    ["Duration", `${booking.hours} hour(s)`,                    ""],
    ["Status",   String(booking.status).toUpperCase(),          ""],
    ["Total",    "Mock card payment",                           `Rs. ${Number(booking.total_cost).toFixed(2)}`],
  ];
  rows.forEach(([a, b, c]) => {
    doc.text(a, 50, y);
    doc.text(b, 250, y);
    doc.text(c, w - 110, y);
    y += 22;
  });

  // Total
  y += 20;
  doc.setDrawColor(220);
  doc.line(40, y, w - 40, y);
  y += 24;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("Total Paid", 50, y);
  doc.text(`Rs. ${Number(booking.total_cost).toFixed(2)}`, w - 130, y);

  // Footer
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(140);
  doc.text("Thank you for riding with RideEase AI. Stay safe & enjoy the ride.", 40, 780);

  doc.save(`RideEase-Booking-${booking.id}.pdf`);
}
