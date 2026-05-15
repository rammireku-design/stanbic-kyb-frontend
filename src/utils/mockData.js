export const generateMockScanResponse = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        extractedData: {
          companyName: "Global Tech Solutions Ltd",
          industry: "Technology Services & Consulting",
          location: "United Kingdom",
          regNumber: "11459820",
          taxId: "GB 982 1104 33",
          dateOfIssue: "12 August 2015",
          legalType: "Private Limited Company (Ltd)",
          registeredAddress: "Level 32, One Canada Square, Canary Wharf, London, E14 5AB, United Kingdom"
        },
        riskAnalysis: {
          score: 12,
          level: "LOW RISK",
          screening: {
            sanctions: { status: "CLEAR", detail: "Global Lists Checked" },
            aml: { status: "CLEAR", detail: "Adverse Media" },
            pep: { status: "MATCH", detail: "1 MATCH", subtitle: "Directors & UBOs" }
          }
        },
        ubos: [
          { name: "Sarah Jenkins", role: "Founder & CEO", nationality: "British", ownership: 65.0, status: "Verified" },
          { name: "Michael Chen", role: "CTO", nationality: "Canadian", ownership: 25.0, status: "Verified" },
          { name: "Venture Partners LLP", role: "Corporate Investor", nationality: "United Kingdom", ownership: 10.0, status: "In Review" }
        ]
      });
    }, 2500);
  });
};
