export interface Earnings {
  basic: number;
  hra: number;
  conveyance: number;
  medical: number;
  productionBonus: number;
  other: number;
  arrear: number;
  reimbursement: number;
}

export interface Deductions {
  providentFund: number;
  esic: number;
  lic: number;
  tds: number;
  loanAdvance: number;
  other: number;
}

export interface PayslipData {
  companyName: string;
  unit: string;
  regdOffice: string;
  headOffice: string;
  corporateOffice: string;
  monthYear: string;
  employeeCode: string;
  employeeName: string;
  fatherName: string;
  designation: string;
  totalDays: number;
  workedDays: number;
  arrearDays: number;
  bankAccountNo: string;
  earnings: Earnings;
  deductions: Deductions;
  generationDate: string;
}

export const INITIAL_DATA: PayslipData = {
  companyName: "XLEAP CARE PRIVATE LIMITED",
  unit: "HEAD OFFICE",
  regdOffice: "Plot No. 12, Sector 44, Gurugram, Haryana - 122003",
  headOffice: "Plot No. 12, Sector 44, Gurugram, Haryana - 122003",
  corporateOffice: "Plot No. 12, Sector 44, Gurugram, Haryana - 122003",
  monthYear: "MARCH-2024",
  employeeCode: "XCPL-001",
  employeeName: "AKASH SHARMA",
  fatherName: "MR. R.K. SHARMA",
  designation: "SENIOR EXECUTIVE",
  totalDays: 31,
  workedDays: 31,
  arrearDays: 0,
  bankAccountNo: "5010043219876",
  earnings: {
    basic: 45000,
    hra: 18000,
    conveyance: 1600,
    medical: 1250,
    productionBonus: 2500,
    other: 5000,
    arrear: 0,
    reimbursement: 0
  },
  deductions: {
    providentFund: 1800,
    esic: 0,
    lic: 0,
    tds: 1500,
    loanAdvance: 0,
    other: 0
  },
  generationDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true })
};
