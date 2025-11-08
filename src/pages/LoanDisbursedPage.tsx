import { CheckCircle, Home, Download, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function LoanDisbursedPage() {
  const navigate = useNavigate();

  const loanAmount = 500000;
  const processingFee = loanAmount * 0.025;
  const disbursalAmount = loanAmount - processingFee;
  const bankData = localStorage.getItem('bankDetails');
  const parsedBank = bankData ? JSON.parse(bankData) : {};

  const formatCurrency = (amount: number) => {
    return amount.toLocaleString('en-IN');
  };

  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const handleDownloadAgreement = () => {
    alert('Agreement document will be downloaded');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 md:px-10 py-12 text-center text-white">
            <div className="flex justify-center mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-white/20 rounded-full animate-pulse" />
                <CheckCircle className="w-24 h-24 relative" />
              </div>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold mb-2">
              Loan Disbursed Successfully!
            </h1>
            <p className="text-green-100 text-lg">
              Your loan has been credited to your account
            </p>
          </div>

          <div className="p-6 md:p-10">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 mb-6 border border-green-200">
              <div className="text-center mb-6">
                <p className="text-gray-600 text-sm mb-2">Amount Credited</p>
                <div className="text-5xl md:text-6xl font-bold text-green-600 mb-2">
                  ₹{formatCurrency(disbursalAmount)}
                </div>
                <p className="text-gray-500 text-sm">Disbursed on {currentDate}</p>
              </div>

              <div className="bg-white rounded-xl p-4">
                <div className="flex items-center gap-3 mb-3">
                  <CreditCard className="w-5 h-5 text-gray-600" />
                  <span className="font-semibold text-gray-900">Bank Account Details</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Holder</span>
                    <span className="font-medium text-gray-900">
                      {parsedBank?.account_holder_name || 'N/A'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Account Number</span>
                    <span className="font-medium text-gray-900">
                      XXXX{parsedBank?.account_number?.slice(-4) || '****'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bank Name</span>
                    <span className="font-medium text-gray-900">
                      {parsedBank?.bank_name || 'N/A'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6 mb-6 border border-blue-200">
              <h3 className="font-semibold text-gray-900 mb-4">What's Next?</h3>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  Your first EMI will be auto-debited on the due date
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  Keep your bank account funded to avoid penalties
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  Track your repayment schedule from your dashboard
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  Contact support for any queries or assistance
                </li>
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <button
                onClick={handleDownloadAgreement}
                className="bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download Agreement
              </button>
              <button
                onClick={() => navigate('/')}
                className="bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
              >
                <Home className="w-5 h-5" />
                Go to Home
              </button>
            </div>

            <div className="bg-amber-50 rounded-lg p-4 border border-amber-200 text-center">
              <p className="text-sm text-gray-700">
                <strong>Thank you for choosing LoanApp!</strong> We appreciate your trust and look forward to serving you.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
