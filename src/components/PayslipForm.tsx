import React from 'react';
import { PayslipData } from '../types';
import { User, Building, Calculator, CreditCard, Landmark, FileDown, RefreshCw } from 'lucide-react';

interface Props {
  data: PayslipData;
  onChange: (data: PayslipData) => void;
  onDownload: () => void;
  onReset: () => void;
}

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="mb-8 last:mb-0">
    <div className="flex items-center justify-between mb-4">
      <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#999]">{title}</h2>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </div>
);

const Input = ({ 
  label, 
  name, 
  data, 
  onChange, 
  type = "text", 
  placeholder = "" 
}: { 
  label: string, 
  name: string, 
  data: PayslipData, 
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
  type?: string, 
  placeholder?: string 
}) => {
  const getValue = () => {
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      return (data[parent as keyof PayslipData] as any)[child];
    }
    return (data as any)[name];
  };

  return (
    <label className="block">
      <span className="text-[10px] font-semibold text-[#1a1a1a] uppercase tracking-tight mb-1 inline-block">{label}</span>
      <input
        type={type}
        name={name}
        value={getValue()}
        onChange={onChange}
        placeholder={placeholder}
        className="block w-full px-3 py-2.5 bg-[#f9f9f9] border border-[#eee] rounded text-sm placeholder-[#ccc] focus:bg-white focus:border-[#1a1a1a] focus:outline-none transition-all"
      />
    </label>
  );
};

export const PayslipForm: React.FC<Props> = ({ data, onChange }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      const parentData = data[parent as keyof PayslipData] as any;
      
      onChange({
        ...data,
        [parent]: {
          ...parentData,
          [child]: e.target.type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value
        }
      });
    } else {
      onChange({
        ...data,
        [name]: e.target.type === 'number' ? (value === '' ? 0 : parseFloat(value)) : value
      });
    }
  };

  return (
    <div className="p-6">
      <Section title="Document Reference">
        <Input label="Month & Year" name="monthYear" data={data} onChange={handleChange} placeholder="e.g. APRIL-2023" />
      </Section>

      <Section title="Company Details">
        <Input label="Company Name" name="companyName" data={data} onChange={handleChange} />
        <Input label="Unit / Branch" name="unit" data={data} onChange={handleChange} />
        <Input label="Registered Office" name="regdOffice" data={data} onChange={handleChange} />
        <Input label="Head Office" name="headOffice" data={data} onChange={handleChange} />
        <Input label="Corporate Address" name="corporateOffice" data={data} onChange={handleChange} />
      </Section>

      <Section title="Employee Profile">
        <Input label="Employee Code" name="employeeCode" data={data} onChange={handleChange} />
        <Input label="Full Name" name="employeeName" data={data} onChange={handleChange} />
        <Input label="Father's Name" name="fatherName" data={data} onChange={handleChange} />
        <Input label="Designation" name="designation" data={data} onChange={handleChange} />
      </Section>

      <Section title="Payroll Metrics">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Total Days" name="totalDays" data={data} onChange={handleChange} type="number" />
          <Input label="Worked Days" name="workedDays" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Arrear Days" name="arrearDays" data={data} onChange={handleChange} type="number" />
          <Input label="Bank Account No" name="bankAccountNo" data={data} onChange={handleChange} />
        </div>
      </Section>

      <Section title="Earnings Breakdown">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Basic Salary" name="earnings.basic" data={data} onChange={handleChange} type="number" />
          <Input label="HRA" name="earnings.hra" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Conveyance" name="earnings.conveyance" data={data} onChange={handleChange} type="number" />
          <Input label="Medical" name="earnings.medical" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Production Bonus" name="earnings.productionBonus" data={data} onChange={handleChange} type="number" />
          <Input label="Other Allowance" name="earnings.other" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Arrear Amount" name="earnings.arrear" data={data} onChange={handleChange} type="number" />
          <Input label="Reimbursement" name="earnings.reimbursement" data={data} onChange={handleChange} type="number" />
        </div>
      </Section>

      <Section title="Deductions">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Provident Fund" name="deductions.providentFund" data={data} onChange={handleChange} type="number" />
          <Input label="ESIC" name="deductions.esic" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="LIC" name="deductions.lic" data={data} onChange={handleChange} type="number" />
          <Input label="TDS" name="deductions.tds" data={data} onChange={handleChange} type="number" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Loan / Advance" name="deductions.loanAdvance" data={data} onChange={handleChange} type="number" />
          <Input label="Other Deductions" name="deductions.other" data={data} onChange={handleChange} type="number" />
        </div>
      </Section>
    </div>
  );
};
