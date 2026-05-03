import React from 'react';
import { PayslipData } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface Props {
  data: PayslipData;
  containerRef: React.RefObject<HTMLDivElement>;
}

const numberToWords = (num: number): string => {
  const a = ['', 'One ', 'Two ', 'Three ', 'Four ', 'Five ', 'Six ', 'Seven ', 'Eight ', 'Nine ', 'Ten ', 'Eleven ', 'Twelve ', 'Thirteen ', 'Fourteen ', 'Fifteen ', 'Sixteen ', 'Seventeen ', 'Eighteen ', 'Nineteen '];
  const b = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

  const numStr = Math.floor(num).toString();
  if (numStr.length > 9) return 'overflow';
  const n = ('000000000' + numStr).substr(-9).match(/^(\d{2})(\d{2})(\d{2})(\d{1})(\d{2})$/);
  if (!n) return '';
  let str = '';
  str += (Number(n[1]) !== 0) ? (a[Number(n[1])] || b[parseInt(n[1][0])] + ' ' + a[parseInt(n[1][1])]) + 'Crore ' : '';
  str += (Number(n[2]) !== 0) ? (a[Number(n[2])] || b[parseInt(n[2][0])] + ' ' + a[parseInt(n[2][1])]) + 'Lakh ' : '';
  str += (Number(n[3]) !== 0) ? (a[Number(n[3])] || b[parseInt(n[3][0])] + ' ' + a[parseInt(n[3][1])]) + 'Thousand ' : '';
  str += (Number(n[4]) !== 0) ? (a[Number(n[4])] || b[parseInt(n[4][0])] + ' ' + a[parseInt(n[4][1])]) + 'Hundred ' : '';
  str += (Number(n[5]) !== 0) ? ((str !== '') ? 'and ' : '') + (a[Number(n[5])] || b[parseInt(n[5][0])] + ' ' + a[parseInt(n[5][1])]) : '';
  return str.trim() + ' only';
};

const formatCurrency = (num: number) => {
  return new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(num);
};

export const PayslipPreview: React.FC<Props> = ({ data, containerRef }) => {
  const earningsValues = Object.values(data.earnings) as number[];
  const deductionsValues = Object.values(data.deductions) as number[];
  
  const grossEarnings = earningsValues.reduce((a, b) => a + b, 0);
  const grossDeductions = deductionsValues.reduce((a, b) => a + b, 0);
  const netSalary = grossEarnings - grossDeductions;

  return (
    <div className="flex justify-center">
      <div 
        ref={containerRef}
        id="payslip-preview"
        className="bg-white w-[210mm] min-h-[297mm] p-[12mm] shadow-none text-black leading-tight border border-gray-300"
        style={{ fontFamily: "'Inter', Arial, sans-serif", boxSizing: 'border-box' }}
      >
        <div className="border border-black p-6 h-full relative flex flex-col">
          {/* Header Logo Section */}
          <div className="flex flex-col items-center mb-6">
            <div className="w-32 mb-4">
               <img 
                src="https://i.postimg.cc/zB2YXDSZ/flawsome-xleap-care-logo.jpg" 
                alt="XLEAP CARE" 
                className="w-full object-contain"
                referrerPolicy="no-referrer"
               />
            </div>
            <h1 className="text-[18px] font-bold uppercase tracking-tight mb-1">
              {data.companyName}
            </h1>
            <p className="text-[12px] font-bold mb-2">({data.unit})</p>
            <div className="text-[10px] text-center space-y-0.5">
              <p>Regd. Office : {data.regdOffice}</p>
              <p>Head Office : {data.headOffice}</p>
              <p>Corporate Office : {data.corporateOffice}</p>
            </div>
          </div>

          <div className="text-center font-bold border-y border-black py-2 uppercase tracking-widest text-[12px] mb-0">
            PAYSLIP FOR THE MONTH OF {data.monthYear}
          </div>

          {/* Employee Info Grid */}
          <div className="grid grid-cols-2 border-x border-b border-black text-[11px]">
            <div className="border-r border-black divide-y divide-black">
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Employee Code:</span>
                <span>{data.employeeCode}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Employee Name:</span>
                <span className="uppercase">{data.employeeName}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Father's Name:</span>
                <span className="uppercase">{data.fatherName}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Designation:</span>
                <span className="uppercase">{data.designation}</span>
              </div>
            </div>
            <div className="divide-y divide-black">
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Total Days:</span>
                <span>{data.totalDays}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Worked Days:</span>
                <span>{data.workedDays}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Arrear Days:</span>
                <span>{data.arrearDays}</span>
              </div>
              <div className="grid grid-cols-2 p-1.5 px-3">
                <span className="font-bold">Bank Account No:</span>
                <span>{data.bankAccountNo}</span>
              </div>
            </div>
          </div>

          {/* Earnings & Deductions Table */}
          <table className="w-full border-collapse border-x border-b border-black text-[11px] table-fixed">
            <thead>
              <tr className="border-b border-black font-bold text-center bg-gray-50/50">
                <th className="border-r border-black py-2 w-[35%]">Earnings</th>
                <th className="border-r border-black py-2 w-[15%]">Amount (In Rs.)</th>
                <th className="border-r border-black py-2 w-[35%]">Deductions</th>
                <th className="py-2 w-[15%]">Amount (In Rs.)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black">
              {[
                { e: 'Basic', ev: data.earnings.basic, d: 'Provident Fund', dv: data.deductions.providentFund },
                { e: 'House Rent Allowance', ev: data.earnings.hra, d: 'E.S.I.C.', dv: data.deductions.esic },
                { e: 'Convenyance Allowance', ev: data.earnings.conveyance, d: 'L.I.C.', dv: data.deductions.lic },
                { e: 'Medical Reimbursement', ev: data.earnings.medical, d: 'TDS', dv: data.deductions.tds },
                { e: 'Production Bonus', ev: data.earnings.productionBonus, d: 'Loan/Advance', dv: data.deductions.loanAdvance },
                { e: 'Other Allowance', ev: data.earnings.other, d: 'Other', dv: data.deductions.other },
                { e: 'Arrear Amount', ev: data.earnings.arrear, d: '', dv: null },
                { e: 'Convenyance Reimbursement', ev: data.earnings.reimbursement, d: '', dv: null },
              ].map((row, idx) => (
                <tr key={idx}>
                  <td className="border-r border-black px-3 py-1.5">{row.e}</td>
                  <td className="border-r border-black px-3 py-1.5 text-right font-medium">{row.ev ? formatCurrency(row.ev) : '-'}</td>
                  <td className="border-r border-black px-3 py-1.5">{row.d}</td>
                  <td className="px-3 py-1.5 text-right font-medium">{row.dv !== null ? (row.dv ? formatCurrency(row.dv) : '-') : ''}</td>
                </tr>
              ))}
              {/* Gross Row */}
              <tr className="font-bold border-t border-black bg-gray-50/30">
                <td className="border-r border-black px-3 py-2 text-right uppercase">Gross Earnings:</td>
                <td className="border-r border-black px-3 py-2 text-right">{formatCurrency(grossEarnings)}</td>
                <td className="border-r border-black px-3 py-2 text-right uppercase">Gross Deductions:</td>
                <td className="px-3 py-2 text-right">{formatCurrency(grossDeductions)}</td>
              </tr>
              {/* Net Pay Row */}
              <tr className="font-bold border-t border-black">
                <td colSpan={2} className="border-r border-black"></td>
                <td className="border-r border-black px-3 py-2 text-right uppercase bg-gray-50/50">Net Salary Payable:</td>
                <td className="px-3 py-2 text-right bg-gray-50/50">{formatCurrency(netSalary)}</td>
              </tr>
            </tbody>
          </table>

          {/* Net in Words */}
          <div className="border-x border-b border-black p-3 text-right bg-white">
            <span className="font-bold italic text-[11px]">Net Salary Payable (In Words) : Rupees {numberToWords(netSalary)}</span>
          </div>

          <div className="mt-8 text-[10px] text-gray-700 italic">
            This is a computer generated payslip & does not require any signature / company seal.
          </div>

          <div className="mt-auto flex justify-between text-[10px] font-medium text-gray-500 pt-10">
            <span>{data.generationDate}</span>
            <span>Page 1 of 1</span>
          </div>
        </div>
      </div>
    </div>
  );
};
