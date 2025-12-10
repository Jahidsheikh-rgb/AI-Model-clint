import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Banknote, Smartphone, Check, ArrowRight, Calendar } from 'lucide-react';
import axios from 'axios';
import { getAuth } from 'firebase/auth';

const PAYMENT_METHODS = {
  MFS: 'Mobile Financial Services',
  CARD: 'Card Payment',
  BANK: 'Net Banking',
};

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

const MfsForm = ({ totalAmount, onPay }) => {
  const [selectedMFS, setSelectedMFS] = useState('bKash');
  const mfsOptions = ['bKash', 'Nagad', 'Rocket'];

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-700">Select Mobile Wallet</h3>
      <div className="grid grid-cols-3 gap-3">
        {mfsOptions.map((mfs) => (
          <div
            key={mfs}
            onClick={() => setSelectedMFS(mfs)}
            className={`flex flex-col items-center justify-center p-3 border-2 rounded-xl cursor-pointer transition duration-200 shadow-sm
              ${selectedMFS === mfs ? 'border-indigo-500 bg-indigo-50/70 shadow-indigo-200' : 'border-gray-200 hover:border-gray-300'}`}
          >
            <span className="text-sm font-medium text-gray-800">{mfs}</span>
          </div>
        ))}
      </div>

      <PaymentInput id="mfs-number" label={`${selectedMFS} Account Number`} placeholder="01XXXXXXXXX" type="tel" maxLength={11} icon={Smartphone} />

      <button
        type="button"
        onClick={() => onPay({ method: 'MFS', provider: selectedMFS })}
        className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50"
      >
        Pay BDT {totalAmount.toFixed(2)} <ArrowRight className="w-5 h-5 ml-2" />
      </button>
      <p className="text-xs text-center text-gray-500">You will be redirected to the {selectedMFS} payment gateway.</p>
    </div>
  );
};

// CardForm and NetBankingForm can be implemented similarly
const CardForm = ({ totalAmount, onPay }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    onPay({ method: 'CARD' });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <PaymentInput id="card-number" label="Card Number" placeholder="XXXX XXXX XXXX XXXX" maxLength={19} icon={CreditCard} />
      <PaymentInput id="card-name" label="Card Holder Name" placeholder="Name as it appears on card" />
      <div className="grid grid-cols-2 gap-4">
        <PaymentInput id="expiry-date" label="Expiry Date" placeholder="MM/YY" maxLength={5} icon={Calendar} />
        <PaymentInput id="cvv" label="CVV" placeholder="123" type="password" maxLength={4} icon={Check} />
      </div>
      <button type="submit" className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50">
        Pay BDT {totalAmount.toFixed(2)} <ArrowRight className="w-5 h-5 ml-2" />
      </button>
    </form>
  );
};

const NetBankingForm = ({ totalAmount, onPay }) => {
  const banks = ['City Bank', 'Brac Bank', 'Standard Chartered', 'DBBL', 'Islami Bank', 'Eastern Bank'];
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-700">Select Bank</h3>
      <div className="grid grid-cols-3 gap-3">
        {banks.map((bank) => (
          <div key={bank} className="flex flex-col items-center justify-center p-3 border border-gray-200 rounded-xl cursor-pointer hover:bg-gray-50 transition duration-200 shadow-sm">
            <Banknote className="w-6 h-6 text-indigo-500 mb-1" />
            <span className="text-xs font-medium text-gray-800 text-center">{bank}</span>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => onPay({ method: 'BANK' })}
        className="w-full flex items-center justify-center bg-indigo-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-indigo-700 transition duration-200 shadow-lg shadow-indigo-500/50"
      >
        Proceed to Bank <ArrowRight className="w-5 h-5 ml-2" />
      </button>
    </div>
  );
};

export default function PaymentModal({ totalAmount = 2450.75 }) {
  const location = useLocation();
  const navigate = useNavigate();
  const model = location.state?.model;

  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS.MFS);

  if (!model) return <p className="text-center text-red-600 mt-20">No model information available!</p>;

  const payable = model.price || totalAmount;

const handlePay = async (meta) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      alert("You must be logged in to make a payment!");
      return;
    }

    // Get Firebase ID token
    const token = await user.getIdToken();

    // Call backend API with correct URL and token
    const response = await axios.patch(
      `http://localhost:3000/api/models/${model._id}/purchase`,
      meta, // data to send if needed
      {
        headers: {
          Authorization: `Bearer ${token}`, // important for verifyToken
        },
      }
    );

    console.log("Payment success:", response.data);

    // Navigate to success page
    navigate('/ModelPurchase', {
      state: { model, totalAmount: payable, paymentInfo: meta }
    });

  } catch (err) {
    console.error("Payment failed:", err);
    alert("Payment failed. Try again.");
  }
};


  const renderForm = () => {
    const props = { totalAmount: payable, onPay: handlePay };
    switch (selectedMethod) {
      case PAYMENT_METHODS.MFS: return <MfsForm {...props} />;
      case PAYMENT_METHODS.CARD: return <CardForm {...props} />;
      case PAYMENT_METHODS.BANK: return <NetBankingForm {...props} />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans relative">
      {/* Model Info */}
      <div className="absolute top-4 w-full max-w-4xl bg-white shadow-lg rounded-xl p-4 border border-gray-300">
        <div className="flex gap-4">
          <img src={model.image || `https://placehold.co/80x80/111827/FFFFFF?text=${model.name?.slice(0, 2)}`} alt={model.name} className="w-20 h-20 rounded-lg object-cover" />
          <div>
            <h2 className="text-xl font-bold text-gray-900">{model.name}</h2>
            <p className="text-sm text-gray-500">{model.description}</p>
          </div>
        </div>
      </div>

      {/* Payment Box */}
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-200 mt-44">
        <div className="bg-indigo-600 p-6 sm:p-8 text-white relative">
          <h1 className="text-3xl font-extrabold mb-1">Payment Checkout</h1>
          <div className="mt-4 flex justify-between items-center bg-indigo-700/70 p-4 rounded-xl">
            <span>Total Payable Amount</span>
            <span className="text-3xl font-bold">BDT {payable.toFixed(2)}</span>
          </div>
        </div>

        {/* Payment Methods Tabs */}
        <div className="p-4 sm:p-8">
          <div className="flex overflow-x-auto border-b border-gray-200 -mt-2 mb-6">
            <button onClick={() => setSelectedMethod(PAYMENT_METHODS.MFS)} className="px-4 py-2 font-bold text-indigo-700">Mobile Wallet</button>
            <button onClick={() => setSelectedMethod(PAYMENT_METHODS.CARD)} className="px-4 py-2 font-bold text-indigo-700">Card Payment</button>
            <button onClick={() => setSelectedMethod(PAYMENT_METHODS.BANK)} className="px-4 py-2 font-bold text-indigo-700">Net Banking</button>
          </div>

          <div className="p-4 border border-gray-200 rounded-xl bg-white shadow-lg">
            {renderForm()}
          </div>
        </div>
      </div>
    </div>
  );
}
