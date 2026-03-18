import React from "react";

const Head = () => {
  return (
    <div className="bg-gray-100 py-16 px-10">
      
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
        
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
            Advancing Research <br />
            with <span className="text-blue-700">Smart Grant Management</span>
          </h1>

          <p className="text-gray-500 mt-6">
            A streamlined digital workflow for academic grant submission, peer
            review, and funding allocation at your university.
          </p>

          <div className="flex gap-4 mt-6">
            <button className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800">
              Submit Research Proposal →
            </button>

            <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300">
              Login to Portal
            </button>
          </div>
          <div className="flex gap-10 mt-8 text-sm text-gray-600">
            <div>
              <p className="font-bold text-lg text-gray-800">128</p>
              <p>Proposals funded</p>
            </div>

            <div>
              <p className="font-bold text-lg text-gray-800">₹9.1L</p>
              <p>Grants allocated</p>
            </div>

            <div>
              <p className="font-bold text-lg text-gray-800">3x</p>
              <p>Faster processing</p>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <img
            src="https://images.pexels.com/photos/1181216/pexels-photo-1181216.jpeg"
            alt="dashboard"
            className="rounded-2xl shadow-lg w-full"
          />
        </div>

      </div>
    </div>
  );
};

export default Head;