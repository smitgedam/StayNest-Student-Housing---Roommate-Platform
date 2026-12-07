import React, { useState } from 'react';
import { Property } from '../types';
import { useAuth } from '../context/AuthContext';
import { ModalPortal } from './ModalPortal';
import {
  X,
  FileText,
  Printer,
  Copy,
  CheckCircle2,
  AlertTriangle,
  ClipboardCheck,
  Building,
  UserCheck,
  Calendar,
  Zap,
} from 'lucide-react';

interface RentAgreementModalProps {
  property: Property | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RentAgreementModal: React.FC<RentAgreementModalProps> = ({
  property,
  isOpen,
  onClose,
}) => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'agreement' | 'checklist'>('agreement');

  // Agreement Form State
  const [tenantName, setTenantName] = useState(user?.name || 'Rahul Sharma');
  const [ownerName, setOwnerName] = useState(property?.owner?.name || 'Vikram Malhotra');
  const [rentAmount, setRentAmount] = useState(property?.rentPerMonth || 11500);
  const [depositAmount, setDepositAmount] = useState(property?.depositAmount || 15000);
  const [noticePeriodMonths, setNoticePeriodMonths] = useState(1);
  const [lockInMonths, setLockInMonths] = useState(3);
  const [startDate, setStartDate] = useState('2026-11-01');
  const [electricityUnitRate, setElectricityUnitRate] = useState(9);
  const [copied, setCopied] = useState(false);

  // Move-In Checklist State
  const [checklist, setChecklist] = useState<Record<string, 'good' | 'repair' | 'missing'>>({
    bed_mattress: 'good',
    study_table_chair: 'good',
    ceiling_fan_lights: 'good',
    ac_cooling_remote: 'good',
    geyser_water_heater: 'good',
    washroom_taps_flush: 'good',
    door_wardrobe_keys: 'good',
    window_curtains_latches: 'good',
  });
  const [initialMeterReading, setInitialMeterReading] = useState('1428.5');
  const [checklistSaved, setChecklistSaved] = useState(false);

  if (!isOpen || !property) return null;

  const agreementText = `
STUDENT TENANCY & HOUSING OCCUPANCY AGREEMENT
=====================================================

This Student Living Agreement is entered on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })} between:

LANDLORD / ACCOMMODATION OWNER:
Name: ${ownerName}
Property Name: ${property.title}
Address: ${property.address}

AND

STUDENT TENANT:
Name: ${tenantName}
College / University: ${user?.college || property.nearestCollege || 'Campus Student'}

TERMS AND CONDITIONS:
1. TENANCY TERM & RENT:
   - The tenancy begins on ${startDate} for an initial duration of ${lockInMonths} months lock-in period.
   - Monthly Rent: ₹${rentAmount.toLocaleString()} per month, payable on or before the 5th of every calendar month.
   - Security Deposit: ₹${depositAmount.toLocaleString()} (Refundable at move-out, subject to clearance of utility bills and inventory inspection).

2. ELECTRICITY & UTILITIES:
   - Electricity charges shall be calculated based on individual/sub-meter reading at ₹${electricityUnitRate} per unit consumed.
   - High-speed Wi-Fi and water supply are included as standard hostel amenities.

3. NOTICE PERIOD & REFUND:
   - A standard written notice of ${noticePeriodMonths} month(s) is required prior to vacating the accommodation.
   - Security deposit shall be returned within 7 working days following room handover and keys return.

4. HOUSE RULES & PEACEFUL STUDY ATMOSPHERE:
   - The Tenant agrees to maintain a quiet, student-friendly atmosphere during study hours (10:00 PM to 7:00 AM).
   - Smoking, illegal substances, and hazardous items are strictly prohibited on premises.
   - Visitors and study groups permitted in common areas until 9:00 PM.

5. SIGNATURES & VERIFICATION:
   Digital Agreement Draft generated via StayNest Verified Campus Portal.

   _____________________________             _____________________________
   Landlord Signature: ${ownerName}           Tenant Signature: ${tenantName}
   Date: ${new Date().toLocaleDateString('en-IN')}                     Date: ${new Date().toLocaleDateString('en-IN')}
`.trim();

  const handleCopyAgreement = () => {
    navigator.clipboard.writeText(agreementText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Dedicated clean A4 PDF / Print isolation generator
  const handlePrint = () => {
    const isAgreement = activeTab === 'agreement';
    const title = isAgreement
      ? `StayNest_Rent_Agreement_${property.title.replace(/[^a-zA-Z0-9]/g, '_')}`
      : `StayNest_MoveIn_Checklist_${property.title.replace(/[^a-zA-Z0-9]/g, '_')}`;

    const printFrame = document.createElement('iframe');
    printFrame.style.position = 'fixed';
    printFrame.style.right = '0';
    printFrame.style.bottom = '0';
    printFrame.style.width = '0';
    printFrame.style.height = '0';
    printFrame.style.border = '0';
    document.body.appendChild(printFrame);

    const doc = printFrame.contentWindow?.document;
    if (!doc) return;

    const printableHtml = isAgreement ? `
      <div class="doc-container">
        <div class="doc-header">
          <div class="brand">
            <h2>STAYNEST STUDENT HOUSING</h2>
            <p>Verified Residential Tenancy & Occupancy Agreement</p>
          </div>
          <div class="ref-block">
            <div><strong>Document Ref:</strong> SN-${Date.now().toString().slice(-6)}</div>
            <div><strong>Issue Date:</strong> ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
            <div><strong>Status:</strong> Digital Verified Record</div>
          </div>
        </div>

        <div class="summary-section">
          <table>
            <tr>
              <th style="width: 20%;">Property</th>
              <td style="width: 30%;"><strong>${property.title}</strong><br/>${property.address}</td>
              <th style="width: 20%;">Tenancy Term</th>
              <td style="width: 30%;">Commencing <strong>${startDate}</strong><br/>Lock-in: <strong>${lockInMonths} Months</strong></td>
            </tr>
            <tr>
              <th>Accommodation Owner</th>
              <td>${ownerName}</td>
              <th>Student Resident</th>
              <td>${tenantName}<br/><span style="color:#64748b;">${user?.college || property.nearestCollege || 'Campus Resident'}</span></td>
            </tr>
            <tr>
              <th>Monthly Rent</th>
              <td><strong>₹${rentAmount.toLocaleString('en-IN')}</strong> / month (Due by 5th)</td>
              <th>Refundable Deposit</th>
              <td><strong>₹${depositAmount.toLocaleString('en-IN')}</strong></td>
            </tr>
            <tr>
              <th>Notice Period</th>
              <td>${noticePeriodMonths} Month(s) written notice</td>
              <th>Electricity Sub-Meter</th>
              <td>₹${electricityUnitRate} / kWh unit consumed</td>
            </tr>
          </table>
        </div>

        <div class="section-heading">TERMS, COVENANTS & STUDENT RESIDENCE CODES</div>

        <ol class="terms-list">
          <li><strong>Tenancy & Occupancy:</strong> The Accommodation Owner agrees to grant and the Student Resident agrees to occupy room accommodation at <strong>${property.title}</strong> beginning on <strong>${startDate}</strong> for a minimum agreed lock-in term of <strong>${lockInMonths} months</strong>.</li>
          <li><strong>Rent & Advance Security Deposit:</strong> Monthly rent of <strong>₹${rentAmount.toLocaleString('en-IN')}</strong> is payable via UPI/bank transfer on or before the 5th of each calendar month. The refundable security deposit of <strong>₹${depositAmount.toLocaleString('en-IN')}</strong> shall be refunded within seven (7) banking days after room handover, subject to inventory verification and deduction of unpaid utility dues.</li>
          <li><strong>Utilities & Digital Connectivity:</strong> Standard room inclusions cover high-speed Wi-Fi, municipal water supply, and common upkeep. Sub-metered room power (air conditioner / geyser) is billed monthly at <strong>₹${electricityUnitRate} per unit</strong> based on verifiable meter readings.</li>
          <li><strong>Notice Period & Departure:</strong> Post expiry of the initial lock-in period, either party may terminate the tenancy with <strong>${noticePeriodMonths} month(s)</strong> advance written notification. Early departure during lock-in incurs forfeiture of the deposit amount equal to remaining lock-in tenure.</li>
          <li><strong>Academic Environment & House Rules:</strong> Quiet study hours are strictly observed from 10:00 PM to 7:00 AM daily. Smoking, hazardous appliances, and illegal substances are strictly barred on the entire property premises. Visitors are restricted to communal zones until 9:00 PM.</li>
        </ol>

        <div class="signature-section">
          <div class="sig-box">
            <div class="sig-line"></div>
            <p><strong>Accommodation Owner / Landlord</strong></p>
            <p>${ownerName}</p>
            <p style="color:#64748b; font-size:8pt;">Authorized Property Partner</p>
          </div>
          <div class="sig-box">
            <div class="sig-line"></div>
            <p><strong>Student Tenant / Resident</strong></p>
            <p>${tenantName}</p>
            <p style="color:#64748b; font-size:8pt;">Acknowledged & Accepted</p>
          </div>
        </div>

        <div class="doc-footer">
          <p>Digitally Generated via StayNest Campus Housing Platform · Verified Student Tenancy Record · Page 1 of 1</p>
        </div>
      </div>
    ` : `
      <div class="doc-container">
        <div class="doc-header">
          <div class="brand">
            <h2>STAYNEST STUDENT HOUSING</h2>
            <p>Room Inventory & Move-In Inspection Report</p>
          </div>
          <div class="ref-block">
            <div><strong>Inspection Date:</strong> ${new Date().toLocaleDateString('en-IN')}</div>
            <div><strong>Property:</strong> ${property.title}</div>
            <div><strong>Room No:</strong> Flat / Room 204</div>
          </div>
        </div>

        <div class="summary-section">
          <table>
            <tr>
              <th style="width: 20%;">Property</th>
              <td style="width: 30%;">${property.title} (${property.address})</td>
              <th style="width: 20%;">Student Resident</th>
              <td style="width: 30%;">${tenantName}</td>
            </tr>
            <tr>
              <th>Initial Sub-Meter Reading</th>
              <td><strong>${initialMeterReading} Units (kWh)</strong></td>
              <th>Verification Mode</th>
              <td>Joint Move-In Inspection</td>
            </tr>
          </table>
        </div>

        <div class="section-heading">ROOM INVENTORY & FIXTURE STATUS SUMMARY</div>

        <table class="inventory-table">
          <thead>
            <tr>
              <th>Item / Fixture</th>
              <th>Status at Handover</th>
              <th>Condition Notes</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(checklist).map(([key, status]) => `
              <tr>
                <td><strong>${key.replace(/_/g, ' ').toUpperCase()}</strong></td>
                <td class="status-${status}"><strong>${status.toUpperCase()}</strong></td>
                <td>Verified operational and clean on move-in date</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="signature-section">
          <div class="sig-box">
            <div class="sig-line"></div>
            <p><strong>Landlord / Property Manager</strong></p>
            <p>${ownerName}</p>
          </div>
          <div class="sig-box">
            <div class="sig-line"></div>
            <p><strong>Student Resident</strong></p>
            <p>${tenantName}</p>
          </div>
        </div>

        <div class="doc-footer">
          <p>Retained by Landlord and Student Resident for end-of-tenancy deposit settlement.</p>
        </div>
      </div>
    `;

    doc.open();
    doc.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8" />
        <title>${title}</title>
        <style>
          @page {
            size: A4 portrait;
            margin: 15mm 16mm;
          }
          * { box-sizing: border-box; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            color: #0f172a;
            background: #ffffff;
            margin: 0;
            padding: 0;
            line-height: 1.45;
            font-size: 10pt;
          }
          .doc-container {
            width: 100%;
            max-width: 100%;
          }
          .doc-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            border-bottom: 2px solid #2563eb;
            padding-bottom: 8px;
            margin-bottom: 12px;
          }
          .brand h2 {
            margin: 0;
            color: #1e3a8a;
            font-size: 15pt;
            font-weight: 900;
            letter-spacing: -0.5px;
          }
          .brand p {
            margin: 2px 0 0 0;
            color: #64748b;
            font-size: 8.5pt;
            font-weight: 700;
            text-transform: uppercase;
          }
          .ref-block {
            text-align: right;
            font-size: 8pt;
            color: #475569;
            line-height: 1.4;
          }
          .summary-section table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 12px;
            font-size: 8.5pt;
          }
          .summary-section th, .summary-section td {
            border: 1px solid #cbd5e1;
            padding: 5px 8px;
            text-align: left;
            vertical-align: middle;
          }
          .summary-section th {
            background-color: #f8fafc;
            color: #334155;
            font-weight: 700;
          }
          .section-heading {
            font-size: 9.5pt;
            font-weight: 800;
            color: #1e293b;
            text-transform: uppercase;
            border-left: 3px solid #2563eb;
            padding-left: 7px;
            margin: 10px 0 6px 0;
          }
          .terms-list {
            margin: 0 0 14px 0;
            padding-left: 16px;
            font-size: 9pt;
            color: #334155;
          }
          .terms-list li {
            margin-bottom: 5px;
            text-align: justify;
          }
          .inventory-table {
            width: 100%;
            border-collapse: collapse;
            font-size: 8.5pt;
            margin-bottom: 14px;
          }
          .inventory-table th, .inventory-table td {
            border: 1px solid #cbd5e1;
            padding: 5px 8px;
            text-align: left;
          }
          .inventory-table th {
            background-color: #f1f5f9;
            color: #1e293b;
            font-weight: 700;
          }
          .status-good { color: #166534; }
          .status-repair { color: #b45309; }
          .status-missing { color: #991b1b; }
          .signature-section {
            display: flex;
            justify-content: space-between;
            margin-top: 22px;
            page-break-inside: avoid;
          }
          .sig-box {
            width: 42%;
            text-align: center;
            font-size: 8.5pt;
          }
          .sig-line {
            border-top: 1px solid #475569;
            margin-bottom: 6px;
          }
          .sig-box p {
            margin: 2px 0;
          }
          .doc-footer {
            margin-top: 16px;
            padding-top: 6px;
            border-top: 1px solid #e2e8f0;
            text-align: center;
            font-size: 7.5pt;
            color: #94a3b8;
          }
        </style>
      </head>
      <body>
        ${printableHtml}
      </body>
      </html>
    `);
    doc.close();

    setTimeout(() => {
      printFrame.contentWindow?.focus();
      printFrame.contentWindow?.print();
      setTimeout(() => {
        if (document.body.contains(printFrame)) {
          document.body.removeChild(printFrame);
        }
      }, 1200);
    }, 250);
  };

  const handleSaveChecklist = (e: React.FormEvent) => {
    e.preventDefault();
    setChecklistSaved(true);
    setTimeout(() => setChecklistSaved(false), 3000);
  };

  return (
    <ModalPortal isOpen={isOpen} onClose={onClose}>
      <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 dark:bg-black/85 p-3 sm:p-5 backdrop-blur-xs overflow-y-auto">
        <div
          role="dialog"
          aria-modal="true"
          className="relative my-auto bg-white dark:bg-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl border border-gray-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[88vh] animate-in fade-in zoom-in-95 duration-150"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/80 dark:bg-slate-950/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold shadow-2xs">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-black text-gray-900 dark:text-white tracking-tight">
                  Student Rent Agreement & Move-In Checklist
                </h2>
                <p className="text-xs text-gray-500 dark:text-slate-400">
                  Official student lease generator & room inventory inspection
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-slate-200 rounded-xl hover:bg-gray-100 dark:hover:bg-slate-800 transition cursor-pointer"
              title="Close modal (Esc)"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div className="px-5 pt-3 border-b border-gray-200 dark:border-slate-800 flex gap-4 text-xs font-bold shrink-0 bg-white dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setActiveTab('agreement')}
              className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'agreement'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold'
                  : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white'
              }`}
            >
              <FileText className="w-4 h-4" />
              Virtual Rent Agreement Draft
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('checklist')}
              className={`pb-2.5 border-b-2 transition flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'checklist'
                  ? 'border-blue-600 text-blue-600 dark:text-blue-400 font-extrabold'
                  : 'border-transparent text-gray-500 dark:text-slate-400 hover:text-gray-800 dark:hover:text-white'
              }`}
            >
              <ClipboardCheck className="w-4 h-4" />
              Move-In Inventory Checklist
            </button>
          </div>

          {/* Content Body (Scrollable inside modal) */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-5 text-xs sm:text-sm flex-1">
            {activeTab === 'agreement' ? (
              <div className="space-y-4">
                {/* Form Parameters */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-gray-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-gray-200 dark:border-slate-700/80">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 dark:text-slate-400 uppercase mb-1">
                      Student Name
                    </label>
                    <input
                      type="text"
                      value={tenantName}
                      onChange={(e) => setTenantName(e.target.value)}
                      className="w-full text-xs rounded-xl border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 dark:text-slate-400 uppercase mb-1">
                      Monthly Rent (₹)
                    </label>
                    <input
                      type="number"
                      value={rentAmount}
                      onChange={(e) => setRentAmount(Number(e.target.value))}
                      className="w-full text-xs rounded-xl border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 dark:text-slate-400 uppercase mb-1">
                      Deposit (₹)
                    </label>
                    <input
                      type="number"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(Number(e.target.value))}
                      className="w-full text-xs rounded-xl border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-gray-600 dark:text-slate-400 uppercase mb-1">
                      Lock-In (Months)
                    </label>
                    <select
                      value={lockInMonths}
                      onChange={(e) => setLockInMonths(Number(e.target.value))}
                      className="w-full text-xs rounded-xl border border-gray-300 dark:border-slate-700 p-2 bg-white dark:bg-slate-800 text-gray-900 dark:text-white focus:outline-blue-500"
                    >
                      <option value={1}>1 Month</option>
                      <option value={3}>3 Months (Semester)</option>
                      <option value={6}>6 Months</option>
                      <option value={11}>11 Months (Standard)</option>
                    </select>
                  </div>
                </div>

                {/* Action Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                  <span className="text-xs font-bold text-gray-700 dark:text-slate-300">
                    Standard Legal Student Draft Preview:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleCopyAgreement}
                      className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-2xs"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      {copied ? 'Copied to Clipboard!' : 'Copy Agreement Text'}
                    </button>

                    <button
                      type="button"
                      onClick={handlePrint}
                      className="px-3.5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Print / Save as PDF
                    </button>
                  </div>
                </div>

                {/* Rendered Agreement Document */}
                <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-gray-300 dark:border-slate-800 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-gray-800 dark:text-slate-200 shadow-inner max-h-72 overflow-y-auto">
                  {agreementText}
                </div>
              </div>
            ) : (
              /* Tab 2: Move-In Checklist */
              <form onSubmit={handleSaveChecklist} className="space-y-4">
                <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-900/50 text-xs text-amber-800 dark:text-amber-300 font-medium">
                  Inspect every item on move-in day with your landlord to ensure your security deposit is protected when you graduate or shift!
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {Object.entries(checklist).map(([key, val]) => (
                    <div
                      key={key}
                      className="flex items-center justify-between p-3 bg-gray-50 dark:bg-slate-800/60 rounded-xl border border-gray-200 dark:border-slate-700/80"
                    >
                      <span className="text-xs font-bold capitalize text-gray-800 dark:text-slate-200">
                        {key.replace(/_/g, ' ')}
                      </span>
                      <div className="flex items-center gap-1.5">
                        {(['good', 'repair', 'missing'] as const).map((status) => (
                          <button
                            key={status}
                            type="button"
                            onClick={() => setChecklist({ ...checklist, [key]: status })}
                            className={`px-2 py-0.5 rounded-lg text-[10px] font-bold capitalize transition cursor-pointer ${
                              val === status
                                ? status === 'good'
                                  ? 'bg-emerald-600 text-white'
                                  : status === 'repair'
                                  ? 'bg-amber-600 text-white'
                                  : 'bg-red-600 text-white'
                                : 'bg-gray-200 dark:bg-slate-700 text-gray-600 dark:text-slate-300'
                            }`}
                          >
                            {status}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-3 bg-gray-50 dark:bg-slate-800/60 rounded-2xl border border-gray-200 dark:border-slate-700/80 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span className="text-xs font-bold text-gray-700 dark:text-slate-200">
                      Initial Electricity Meter Reading (kWh)
                    </span>
                  </div>
                  <input
                    type="text"
                    value={initialMeterReading}
                    onChange={(e) => setInitialMeterReading(e.target.value)}
                    className="w-28 text-xs font-mono font-bold rounded-xl border border-gray-300 dark:border-slate-700 p-1.5 text-center bg-white dark:bg-slate-800 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="px-3.5 py-2 bg-gray-100 hover:bg-gray-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-gray-700 dark:text-slate-200 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Print Checklist
                  </button>

                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {checklistSaved ? 'Checklist Verified & Saved!' : 'Save Move-In Inspection'}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200 dark:border-slate-800 bg-gray-50/80 dark:bg-slate-950/60 flex justify-end shrink-0">
            <button
              onClick={onClose}
              className="px-6 py-2.5 bg-slate-900 dark:bg-blue-600 text-white rounded-xl font-bold text-xs hover:bg-slate-800 dark:hover:bg-blue-500 transition shadow-xs cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
};
