import React from "react";

const FAQs = () => {
  return (
    <div className="max-w-3xl mx-auto p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-2xl font-bold text-green-700 mb-4 text-center">Frequently Asked Questions (FAQs)</h1>

      <div className="border-l-4 border-green-500 pl-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">1. How long does shipping take?</h2>
        <p className="text-gray-600">Orders are processed within <strong>[X] days</strong>.</p>
      </div>

      <div className="border-l-4 border-green-500 pl-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">2. Are your pickles preservative-free?</h2>
        <p className="text-gray-600">Yes, our pickles are made with natural ingredients.</p>
      </div>

      <div className="border-l-4 border-green-500 pl-4 mb-4">
        <h2 className="text-lg font-semibold text-gray-800">3. How should I store the pickles?</h2>
        <p className="text-gray-600">Store in a cool, dry place and keep the lid tightly closed.</p>
      </div>
    </div>
  );
};

export default FAQs;
