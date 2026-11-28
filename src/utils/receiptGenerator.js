/**
 * Utility functions to generate and download clean, printable HTML documents
 * for Section 80G Donation Receipts and NDMA-format Public Audit Proofs.
 */

function downloadHtmlDocument(filename, htmlContent) {
  try {
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (err) {
    console.error("Failed to download document:", err);
  }
}

/**
 * Generates and downloads an official-style Section 80G Tax Exemption Bill.
 */
export function download80GReceipt(donation) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>80G Donation Receipt - ${donation.id}</title>
  <style>
    body { font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif; background: #f8fafc; color: #0f172a; padding: 32px; margin: 0; }
    .card { max-width: 680px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 36px; box-shadow: 0 12px 32px rgba(15,23,42,0.06); }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #f1f5f9; padding-bottom: 20px; margin-bottom: 24px; }
    .brand { font-size: 22px; font-weight: 700; color: #ea580c; }
    .sub { font-size: 12px; color: #059669; font-weight: 600; margin-top: 4px; }
    .badge { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
    .label { font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; color: #64748b; font-weight: 600; }
    .val { font-size: 15px; font-weight: 600; color: #0f172a; margin-top: 4px; }
    .amount-box { background: #fff7ed; border: 1px solid #fed7aa; border-radius: 14px; padding: 20px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px; }
    .amount { font-size: 28px; font-weight: 800; color: #c2410c; }
    .note { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; font-size: 12px; color: #475569; line-height: 1.6; }
    .footer { margin-top: 28px; display: flex; justify-content: space-between; font-size: 11px; color: #64748b; border-top: 1px dashed #cbd5e1; padding-top: 16px; }
    @media print { body { background: #fff; padding: 0; } .card { box-shadow: none; border: none; } }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <div>
        <div class="brand">Annapurna Connect India</div>
        <div class="sub">Pure Veg Food Rescue &amp; Disaster Relief Grid</div>
      </div>
      <div class="badge">SECTION 80G TAX RECEIPT</div>
    </div>

    <div class="grid">
      <div>
        <div class="label">Receipt No.</div>
        <div class="val" style="font-family: monospace;">REC-${donation.id}</div>
      </div>
      <div>
        <div class="label">Track ID</div>
        <div class="val" style="font-family: monospace;">${donation.id}</div>
      </div>
      <div>
        <div class="label">Date &amp; Time</div>
        <div class="val">${donation.date}</div>
      </div>
      <div>
        <div class="label">Donor Name</div>
        <div class="val">${donation.donorName}</div>
      </div>
      <div>
        <div class="label">Payment Method</div>
        <div class="val">${donation.paymentMethod}</div>
      </div>
      ${
        donation.donorPan
          ? `<div><div class="label">Donor PAN / Email</div><div class="val">${donation.donorPan}</div></div>`
          : ""
      }
      <div style="grid-column: span 2;">
        <div class="label">Designated Relief Cause / Campaign</div>
        <div class="val">${donation.campaignTitle}</div>
      </div>
    </div>

    <div class="amount-box">
      <div>
        <div class="label" style="color:#9a3412;">Total Contribution Received (INR)</div>
        <div style="font-size:12px; color:#9a3412; margin-top:2px;">100% Escrow Verified • Zero Platform Fee</div>
      </div>
      <div class="amount">₹${Number(donation.amountInr).toLocaleString("en-IN")}</div>
    </div>

    <div class="note">
      <strong>Section 80G Tax Exemption Declaration:</strong> This receipt acknowledges the voluntary contribution received by Annapurna Connect Relief Escrow in partnership with NITI Aayog NGO Darpan verified executing authorities. Contributions are eligible for deduction under Section 80G(5)(vi) of the Income Tax Act, 1961 (India).
    </div>

    <div class="footer">
      <span>Verified Digital Receipt • No Physical Signature Required</span>
      <span>annapurnaconnect.in • Helpline: 1800-112-408</span>
    </div>
  </div>
</body>
</html>`;

  downloadHtmlDocument(`Annapurna-80G-Receipt-${donation.id}.html`, html);
}

/**
 * Generates and downloads an NDMA-format Public Audit Proof document.
 */
export function downloadProofDocument(feedItem) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${feedItem.proofType} - ${feedItem.trackId}</title>
  <style>
    body { font-family: 'Plus Jakarta Sans', -apple-system, sans-serif; background: #f8fafc; color: #0f172a; padding: 32px; }
    .doc { max-width: 640px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 18px; padding: 32px; }
    .top { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #f1f5f9; padding-bottom: 16px; margin-bottom: 20px; }
    .title { font-size: 20px; font-weight: 700; color: #0f172a; }
    .tag { background: #ecfdf5; color: #047857; padding: 5px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; }
    .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
    .k { color: #64748b; }
    .v { font-weight: 600; color: #0f172a; text-align: right; }
  </style>
</head>
<body>
  <div class="doc">
    <div class="top">
      <div>
        <div class="title">NDMA Format Public Audit ${feedItem.proofType}</div>
        <div style="font-size:12px; color:#64748b; margin-top:4px;">Annapurna Connect Public Transparency Ledger</div>
      </div>
      <span class="tag">VERIFIED</span>
    </div>
    <div class="row"><span class="k">Track Reference ID</span><span class="v">${feedItem.trackId}</span></div>
    <div class="row"><span class="k">Cause / Operation</span><span class="v">${feedItem.cause}</span></div>
    <div class="row"><span class="k">Target Executing Authority</span><span class="v">${feedItem.authority}</span></div>
    <div class="row"><span class="k">Disbursed Amount (INR)</span><span class="v">₹${feedItem.amountInr.toLocaleString("en-IN")}</span></div>
    <div class="row"><span class="k">Current Disbursal Stage</span><span class="v">${feedItem.stage}</span></div>
    <div class="row"><span class="k">Audit Remarks</span><span class="v">${feedItem.auditNote}</span></div>
    <p style="font-size:12px; color:#64748b; margin-top:24px;">Synchronized with Annapurna Connect National Relief Transparency Ledger (India).</p>
  </div>
</body>
</html>`;

  downloadHtmlDocument(`Annapurna-${feedItem.proofType}-${feedItem.trackId}.html`, html);
}