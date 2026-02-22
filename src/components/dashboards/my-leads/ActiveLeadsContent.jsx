import React, { useEffect, useState } from "react";
import { Button } from "../../ui/button";
import api from "../../../lib/api";

const ActiveLeadsContent = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedLead, setSelectedLead] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const [message, setMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");


  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      let endpoint = "";

      if (role === "vendor") endpoint = "/vendor/leads";
      else if (role === "customer") endpoint = "/customer/leads";
      else return;

      const res = await api.get(endpoint);

      if (res.data.status === 1) {
        setLeads(res.data.leads);
      }
    } catch (error) {
      console.error("Error fetching leads", error);
    } finally {
      setLoading(false);
    }
  };
const openReviewModal = (lead) => {
  setSelectedLead(lead);
  setRating(5);
  setReviewText("");
  setShowReviewModal(true);
};

const submitReview = async () => {
  if (!reviewText.trim()) return;

  try {
    const res = await api.post("/customer/submit-review", {
      quote_id: selectedLead.id,
      rating: rating,
      review: reviewText,
    });

    if (res.data.status === 1) {
      setShowReviewModal(false);
      fetchLeads();
    } else {
      alert(res.data.message);
    }
  } catch (error) {
    console.error(error);
  }
};


  /* ===============================
     VENDOR SIDE
  =============================== */

  const openContactModal = async (lead) => {
    setSelectedLead(lead);
    setShowContact(true);

    try {
      const res = await api.get(`/vendor/message-history/${lead.id}`);
      if (res.data.status === 1) {
        setHistory(res.data.messages);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const sendMessage = async () => {
    if (!message.trim()) return;

    try {
      const res = await api.post("/vendor/send-message", {
        quote_id: selectedLead.id,
        message,
      });

      if (res.data.status === 1) {
        setHistory([...history, res.data.messageData]);
        setMessage("");
      }
    } catch (error) {
      console.error(error);
    }
  };

  /* ===============================
     CUSTOMER SIDE
  =============================== */

 const lockDeal = async (quoteId, vendorId) => {
   try {
     const res = await api.post("/customer/lock-deal", {
       quote_id: quoteId,
       vendor_id: vendorId,
     });

     if (res.data.status === 1) {
       fetchLeads();
     }
   } catch (error) {
     console.error(error);
   }
 };
const sendCustomerMessage = async (quoteId) => {
  if (!message.trim()) return;

  try {
    const res = await api.post("/send-message", {
      quote_id: quoteId,
      message: message,
    });

    if (res.data.status === 1) {
      fetchLeads(); // reload updated messages
      setMessage("");
    } else {
      alert(res.data.message);
    }
  } catch (error) {
    console.error(error.response?.data || error);
  }
};

const markComplete = async (quoteId) => {
  try {
    const res = await api.post("/customer/mark-complete", {
      quote_id: quoteId,
    });

    if (res.data.status === 1) {
      fetchLeads();
    } else {
      alert(res.data.message);
    }
  } catch (error) {
    console.error(error);
  }
};


  if (loading) return <p className="mt-6">Loading leads...</p>;

  return (
    <div className="h-full">
      <p className="mt-3 text-lg font-semibold">
        {role === "vendor" ? "Available Leads" : "My Requests"} ({leads.length})
      </p>

      {leads.length === 0 ? (
        <div className="h-full flex items-center justify-center mt-12">
          <p className="text-2xl font-semibold">
            No data available at the moment
          </p>
        </div>
      ) : (
        <>
          {/* ===============================
             VENDOR TABLE VIEW
          =============================== */}
          {role === "vendor" && (
            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Customer</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Project</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {leads?.length > 0 &&
                    leads.map((lead) => (
                      <tr key={lead.id} className="border-b">
                        <td>{lead.customer_name}</td>
                        <td>{lead.email}</td>
                        <td>{lead.phone}</td>
                        <td>{lead.projectDetails}</td>
                        <td>
                          {new Date(lead.created_at).toLocaleDateString()}
                        </td>
                        <td>
                          <span
                            className={`px-2 py-1 rounded text-sm ${
                              lead.status === "locked"
                                ? "bg-green-100 text-green-700"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            {lead.status}
                          </span>
                        </td>
                        <td>
                          <Button
                            size="sm"
                            disabled={
                              lead.status === "locked" &&
                              lead.hired_vendor_id !==
                                parseInt(localStorage.getItem("user_id"))
                            }
                            onClick={() => openContactModal(lead)}
                          >
                            Contact
                          </Button>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ===============================
             CUSTOMER CARD VIEW
          =============================== */}
          {role === "customer" && (
            <div className="mt-6 space-y-6">
              {leads.map((lead) => {
                // Group messages by vendor
                const vendorGroups = {};

                (lead.messages || []).forEach((msg) => {
                  if (!vendorGroups[msg.sender_id]) {
                    vendorGroups[msg.sender_id] = {
                      vendor: msg.sender,
                      messages: [],
                    };
                  }
                  vendorGroups[msg.sender_id].messages.push(msg);
                });

                return (
                  <div className="bg-white rounded-xl shadow border p-6 mb-8">
                    {/* Header */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold">
                          {lead.category_relation?.name}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {new Date(lead.created_at).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={`px-3 py-1 text-xs rounded-full ${
                            lead.status === "completed"
                              ? "bg-green-100 text-green-700"
                              : lead.status === "locked"
                                ? "bg-orange-100 text-orange-700"
                                : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {lead.status}
                        </span>
                        {lead.status === "completed" && !lead.review && (
                          <Button
                            size="sm"
                            onClick={() => openReviewModal(lead)}
                          >
                            Leave Review
                          </Button>
                        )}

                        {lead.status === "completed" && lead.review && (
                          <span className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                            Review Submitted
                          </span>
                        )}

                        {lead.status === "locked" && (
                          <Button
                            size="sm"
                            className="bg-green-600 hover:bg-green-700"
                            onClick={() => markComplete(lead.id)}
                          >
                            Mark Complete
                          </Button>
                        )}
                      </div>
                    </div>

                    {/* Project */}
                    <div className="mt-4 text-gray-700">
                      {lead.projectDetails}
                    </div>

                    {/* Vendor Section */}
                    <div className="mt-6 border-t pt-6">
                      {lead.messages.length > 0 ? (
                        <div className="bg-gray-50 p-5 rounded-lg border">
                          {/* Vendor Info */}
                          <div className="flex justify-between items-center">
                            <div>
                              <h4 className="font-semibold text-lg">
                                {lead.messages[0]?.sender?.first_name}{" "}
                                {lead.messages[0]?.sender?.last_name}
                              </h4>

                              <p className="text-sm text-gray-500">
                                {lead.messages[0]?.sender?.email}
                              </p>
                            </div>

                            {lead.status === "new" && (
                              <Button
                                size="sm"
                                className="bg-orange-500 hover:bg-orange-600"
                                onClick={() =>
                                  lockDeal(lead.id, lead.messages[0]?.sender_id)
                                }
                              >
                                Lock Deal
                              </Button>
                            )}
                          </div>

                          {/* Messages */}
                          <div className="mt-5 space-y-3">
                            {lead.messages.map((msg) => {
                              const currentUserId = parseInt(
                                localStorage.getItem("user_id"),
                              );
                              const isMine = msg.sender_id === currentUserId;

                              return (
                                <div
                                  key={msg.id}
                                  className={`flex ${isMine ? "justify-end" : "justify-start"}`}
                                >
                                  <div
                                    className={`max-w-[65%] p-3 rounded-lg text-sm shadow ${
                                      isMine
                                        ? "bg-black text-white rounded-br-none"
                                        : "bg-gray-200 text-black rounded-bl-none"
                                    }`}
                                  >
                                    <p>{msg.message}</p>
                                    <p className="text-[10px] mt-1 opacity-70">
                                      {new Date(
                                        msg.created_at,
                                      ).toLocaleString()}
                                    </p>
                                  </div>
                                </div>
                              );
                            })}
                          </div>

                          {/* Customer Reply */}
                          {lead.status !== "locked" && (
                            <div className="mt-4 flex gap-2">
                              <input
                                type="text"
                                className="flex-1 border rounded p-2"
                                placeholder="Reply to vendor..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                              />
                              <Button
                                size="sm"
                                onClick={() => sendCustomerMessage(lead.id)}
                              >
                                Send
                              </Button>
                            </div>
                          )}
                        </div>
                      ) : (
                        <p className="text-gray-400 text-sm">
                          Waiting for vendor response...
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ===============================
         CONTACT MODAL (Vendor Only)
      =============================== */}
      {showContact && selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[700px] max-h-[85vh] flex flex-col">
            <div className="p-4 border-b flex justify-between">
              <h3 className="text-lg font-bold">Conversation</h3>
              <button
                onClick={() => setShowContact(false)}
                className="text-gray-500"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {history.length === 0 ? (
                <p className="text-gray-400">No messages yet.</p>
              ) : (
                history.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3 rounded max-w-[70%] ${
                      msg.sender_role === "vendor"
                        ? "bg-black text-white ml-auto"
                        : "bg-gray-200"
                    }`}
                  >
                    {msg.message}
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t flex gap-2">
              <input
                type="text"
                className="flex-1 border rounded p-2"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <Button onClick={sendMessage}>Send</Button>
            </div>
          </div>
        </div>
      )}
      {/* ===============================
   REVIEW MODAL (Customer Only)
=============================== */}
      {showReviewModal && selectedLead && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-[500px] p-6 space-y-4">
            <h3 className="text-xl font-bold">Leave a Review</h3>

            {/* STAR SELECTOR */}
            <div className="flex gap-2 text-2xl cursor-pointer">
              {[1, 2, 3, 4, 5].map((star) => (
                <span
                  key={star}
                  className={
                    star <= rating ? "text-yellow-500" : "text-gray-300"
                  }
                  onClick={() => setRating(star)}
                >
                  ★
                </span>
              ))}
            </div>

            {/* TEXT AREA */}
            <textarea
              rows={4}
              className="w-full border rounded p-3"
              placeholder="Write your experience..."
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
            />

            {/* ACTION BUTTONS */}
            <div className="flex justify-end gap-3">
              <Button
                variant="outline"
                onClick={() => setShowReviewModal(false)}
              >
                Cancel
              </Button>

              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={submitReview}
              >
                Submit Review
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveLeadsContent;

// import React from 'react'
// import { Button } from '../../ui/button';

// const ActiveLeadsContent = () => {
//   return (
//     <div className="h-full">
//       <p className="mt-3">Active Leads (0)</p>
//       <div className="h-full flex flex-col gap-8 items-center justify-center">
//         <p className="text-2xl font-semibold">
//           You have no Active leads at this moment
//         </p>
//         <p className="opacity-70 text-sm w-[60%] text-center">
//           98% of homeowners said they read reviews before going ahead with the
//           hiringprocess. Your next potential job could be just a review away!
//         </p>
//         <Button className="w-[250px]">Request a Review</Button>
//       </div>
//     </div>
//   );
// }

// export default ActiveLeadsContent
