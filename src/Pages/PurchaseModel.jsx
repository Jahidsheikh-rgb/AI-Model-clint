import React, { useState } from 'react';
import { CreditCard, Banknote, Smartphone, Check, ArrowRight, Calendar, X, ShoppingCart } from 'lucide-react';

// Payment method constants
const PAYMENT_METHODS = {
  MFS: 'Mobile Financial Services',
  CARD: 'Card Payment',
  BANK: 'Net Banking',
};

// Helper component for input fields
const PaymentInput = ({ id, label, placeholder, type = 'text', maxLength, icon: Icon }) => (
  <div className="space-y-1">
    <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ${Icon ? 'pl-10' : ''}`}
      />
    </div>
  </div>
);

// Mobile Financial Services Form
const MfsForm = ({ totalAmount }) => {
  const [selectedMFS, setSelectedMFS] = useState('bKash');
  const mfsOptions = [
    { name: 'bKash'  },
    { name: 'Nagad'  },
    { name: 'Rocket' },
  ];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-700">Select Mobile Wallet</h3>
      <div className="grid grid-cols-3 gap-3">
        {mfsOptions.map((mfs) => (
          <div
            key={mfs.name}
            onClick={() => setSelectedMFS(mfs.name)}
            className={`flex flex-col items-center justify-center p-3 border-2 rounded-xl cursor-pointer transition duration-200 shadow-sm
              ${selectedMFS === mfs.name ? 'border-indigo-500 bg-indigo-50/70 shadow-indigo-200' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <img 
              src={mfs.logo} 
              alt={mfs.name} 
              className="w-10 h-10 rounded-full mb-1"
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/808080/FFFFFF?text=MFS' }}
            />
            <span className="text-sm font-medium text-gray-800">{mfs.name}</span>
          </div>
        ))}
      </div>
      <PaymentInput 
        id="mfs-number" 
        label={`${selectedMFS} Account Number`} 
        placeholder="01XXXXXXXXX" 
        type="tel" 
        maxLength={11}
        icon={Smartphone}
      />
      <button className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50">
        Pay BDT {totalAmount.toFixed(2)} <ArrowRight className="w-5 h-5 ml-2" />
      </button>
      <p className="text-xs text-center text-gray-500">You will be redirected to the {selectedMFS} payment gateway.</p>
    </div>
  );
};

// Card Payment Form
const CardForm = ({ totalAmount }) => (
  <form className="space-y-6">
    <PaymentInput id="card-number" label="Card Number" placeholder="XXXX XXXX XXXX XXXX" maxLength={19} icon={CreditCard} />
    <PaymentInput id="card-name" label="Card Holder Name" placeholder="Name as it appears on card" />
    <div className="grid grid-cols-2 gap-4">
      <PaymentInput id="expiry-date" label="Expiry Date" placeholder="MM/YY" maxLength={5} icon={Calendar} />
      <PaymentInput id="cvv" label="CVV" placeholder="123" type="password" maxLength={4} icon={Check} />
    </div>
    <button className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50">
      Pay BDT {totalAmount.toFixed(2)} <ArrowRight className="w-5 h-5 ml-2" />
    </button>
  </form>
);

// Net Banking Form
const NetBankingForm = ({ totalAmount }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-semibold text-gray-700">Select Bank</h3>
    <div className="grid grid-cols-3 gap-3">
      {['City Bank', 'Brac Bank', 'Standard Chartered', 'DBBL', 'Islami Bank', 'Eastern Bank'].map((bank) => (
        <div key={bank} className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition duration-200 shadow-sm">
          <Banknote className="w-6 h-6 text-indigo-500 mb-1" />
          <span className="text-xs font-medium text-gray-800 text-center">{bank}</span>
        </div>
      ))}
    </div>
    <p className="text-sm text-gray-600 border-t pt-4">
      You will be redirected securely to your bank's portal to complete the payment of BDT {totalAmount.toFixed(2)}.
    </p>
    <button className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50">
      Proceed to Bank <ArrowRight className="w-5 h-5 ml-2" />
    </button>
  </div>
);

// Main Payment Modal (Always Visible)
export default function PaymentModal({ totalAmount = 2450.75 }) {
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS.MFS);

  const renderForm = () => {
    switch (selectedMethod) {
      case PAYMENT_METHODS.MFS: return <MfsForm totalAmount={totalAmount} />;
      case PAYMENT_METHODS.CARD: return <CardForm totalAmount={totalAmount} />;
      case PAYMENT_METHODS.BANK: return <NetBankingForm totalAmount={totalAmount} />;
      default: return null;
    }
  };

  const MethodButton = ({ method, icon: Icon }) => (
    <button
      onClick={() => setSelectedMethod(method)}
      className={`flex items-center space-x-2 px-4 py-3 font-semibold rounded-t-xl transition duration-200 whitespace-nowrap
        ${selectedMethod === method
          ? 'text-indigo-600 border-b-4 border-indigo-600 bg-white shadow-inner-t'
          : 'text-gray-500 hover:text-gray-700 border-b-4 border-gray-100 bg-gray-50/70 hover:bg-gray-100'
        }`}
    >
      <Icon className="w-5 h-5" />
      <span>{method}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans relative">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-indigo-600 p-6 sm:p-8 text-white relative">
          <h1 className="text-3xl font-extrabold mb-1">Payment Checkout</h1>
          <p className="text-indigo-200 text-sm">Secured by SSL Certificate.</p>
          <div className="mt-4 flex justify-between items-center bg-indigo-700/70 p-4 rounded-xl">
            <span className="text-indigo-100 font-medium">Total Payable Amount</span>
            <span className="text-3xl font-bold">BDT {totalAmount.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="p-4 sm:p-8">
          <div className="flex overflow-x-auto border-b border-gray-200 -mt-2 mb-6">
            <MethodButton method={PAYMENT_METHODS.MFS} icon={Smartphone} />
            <MethodButton method={PAYMENT_METHODS.CARD} icon={CreditCard} />
            <MethodButton method={PAYMENT_METHODS.BANK} icon={Banknote} />
          </div>

          {/* Active Form */}
          <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-lg">
            {renderForm()}
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 text-center text-xs text-gray-500 border-t border-gray-200">
          <p>By proceeding, you agree to the Terms & Conditions. All transactions are securely processed.</p>
        </div>
      </div>
    </div>
  );
}
