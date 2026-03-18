import React from 'react'

const Path = () => {
  return (

    <div className="bg-gray-100 py-16">
      <div className="text-center mb-12">
        <p className="text-xs bg-blue-200 text-blue-700 px-3 py-1 inline-block rounded-full">
          HOW IT WORKS
        </p>

        <h1 className="text-4xl font-bold mt-4 text-gray-800">
          A Clear Path from Proposal to Funding
        </h1>

        <p className="text-gray-500 mt-3">
          Every submission follows a transparent, structured process with clear
          accountability at each stage.
        </p>
      </div>

      <div className="flex justify-center items-start gap-10 text-center">
        <div className="w-40">
          <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto">
            📄
          </div>

          <p className="text-xs text-gray-400 mt-3">FACULTY</p>

          <h3 className="font-semibold mt-1">Submit Proposal</h3>

          <p className="text-sm text-gray-500 mt-2">
            Faculty members submit research proposals with all required
            documentation through a guided form.
          </p>
        </div>

        <div className="text-blue-500 text-xl mt-6">→</div>

        <div className="w-40">
          <div className="bg-orange-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto">
            🛡️
          </div>

          <p className="text-xs text-gray-400 mt-3">SUPERADMIN</p>

          <h3 className="font-semibold mt-1">Initial Screening</h3>

          <p className="text-sm text-gray-500 mt-2">
            Superadmin reviews submissions for eligibility, completeness,
            and quality requirements.
          </p>
        </div>

        <div className="text-blue-500 text-xl mt-6">→</div>

        <div className="w-40">
          <div className="bg-purple-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto">
            👤
          </div>

          <p className="text-xs text-gray-400 mt-3">REVIEWER</p>

          <h3 className="font-semibold mt-1">Expert Peer Review</h3>

          <p className="text-sm text-gray-500 mt-2">
            Assigned subject experts evaluate the research and provide
            marks, remarks, and recommendations.
          </p>
        </div>

        <div className="text-blue-500 text-xl mt-6">→</div>

        <div className="w-40">
          <div className="bg-green-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto">
            ✅
          </div>

          <p className="text-xs text-gray-400 mt-3">SUPERADMIN</p>

          <h3 className="font-semibold mt-1">Final Decision</h3>

          <p className="text-sm text-gray-500 mt-2">
            Superadmin reviews evaluation, marks, and comments before
            approving or rejecting.
          </p>
        </div>

        <div className="text-blue-500 text-xl mt-6">→</div>

        <div className="w-40">
          <div className="bg-blue-100 w-14 h-14 rounded-xl flex items-center justify-center mx-auto">
            💰
          </div>

          <p className="text-xs text-gray-400 mt-3">SYSTEM</p>

          <h3 className="font-semibold mt-1">Grant Allocation</h3>

          <p className="text-sm text-gray-500 mt-2">
            Approved proposals receive funding automatically allocated to
            the faculty member.
          </p>
        </div>

      </div>

    </div>
 
  );
}
export default Path