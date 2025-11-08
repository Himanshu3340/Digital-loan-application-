import { useNavigate } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';

export default function WithdrawalSummaryPage() {
  const navigate = useNavigate();

  const loanData = localStorage.getItem('loanApplicationData');
  const bankData = localStorage.getItem('bankDetails');
  const emiData = localStorage.getItem('selectedEMIScheme');

  const parsedLoan = loanData ? JSON.parse(loanData) : {};
  const parsedBank = bankData ? JSON.parse(bankData) : {};
  const parsedEMI = emiData ? JSON.parse(emiData) : {};

  const loanAmount = 500000;
  const processingFee = loanAmount * 0.025;
  const disbursalAmount = loanAmount - processingFee;

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-IN');
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="w-8 h-8" />
            <h1 className="text-2xl font-bold">Withdrawal Summary</h1>
          </div>
          <p className="text-blue-100">Review your loan details before proceeding</p>
        </div>

        <div className="p-6 space-y-6">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border border-green-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Loan Amount Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Sanctioned Amount</span>
                <span className="font-semibold text-gray-900">₹{formatCurrency(loanAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Processing Fee (2.5%)</span>
                <span className="font-semibold text-red-600">- ₹{formatCurrency(processingFee)}</span>
              </div>
              <div className="border-t border-green-200 pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Disbursal Amount</span>
                  <span className="text-lg font-bold text-green-600">
                    ₹{formatCurrency(disbursalAmount)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">EMI Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly EMI</span>
                <span className="font-semibold text-gray-900">
                  ₹{formatCurrency(parsedEMI?.plan?.emiAmount || 0)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Tenure</span>
                <span className="font-semibold text-gray-900">{parsedEMI?.tenure || 0} months</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Interest Rate</span>
                <span className="font-semibold text-gray-900">1.5% per month</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Interest</span>
                <span className="font-semibold text-gray-900">
                  ₹{formatCurrency(Math.round(parsedEMI?.plan?.totalInterest || 0))}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold text-gray-900">Total Payable</span>
                  <span className="text-lg font-bold text-gray-900">
                    ₹{formatCurrency(Math.round(parsedEMI?.plan?.totalAmount || 0))}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Bank Account Details</h2>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Account Holder</span>
                <span className="font-semibold text-gray-900">
                  {parsedBank?.account_holder_name || 'N/A'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Account Number</span>
                <span className="font-semibold text-gray-900">
                  XXXX{parsedBank?.account_number?.slice(-4) || '****'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">IFSC Code</span>
                <span className="font-semibold text-gray-900">{parsedBank?.ifsc_code || 'N/A'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Bank Name</span>
                <span className="font-semibold text-gray-900">{parsedBank?.bank_name || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
            <p className="text-sm text-gray-700">
              <strong>Important:</strong> The disbursal amount will be credited to your registered bank account within 2-4 business hours after agreement signing.
            </p>
          </div>

          <button
            onClick={() => navigate('/agreement')}
            className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2 group"
          >
            Proceed to Agreement
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
