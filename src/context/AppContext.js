"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export const INDIAN_STATES = [
  "Odisha",
  "Tamil Nadu",
  "Kerala",
  "Andhra Pradesh",
  "Maharashtra",
  "Karnataka",
  "Delhi",
  "West Bengal",
  "Assam",
  "Chhattisgarh",
  "Gujarat",
  "Uttar Pradesh",
];

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [foodListings, setFoodListings] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [fundDonations, setFundDonations] = useState([]);
  const [publicFeed, setPublicFeed] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [users, setUsers] = useState([]);

  const [dbConnected, setDbConnected] = useState(false);
  const [dbError, setDbError] = useState("");
  const [loadingDb, setLoadingDb] = useState(true);

  // Global UI & Auth state
  const [currentUser, setCurrentUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [activeDonationCampaign, setActiveDonationCampaign] = useState(null);

  // Load all collections from MongoDB via /api/bootstrap
  const refreshAllData = useCallback(async () => {
    try {
      const res = await fetch("/api/bootstrap", { cache: "no-store" });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.connected) {
        setDbConnected(false);
        setDbError(data.error || "Database API unavailable");
        return;
      }
      setFoodListings(data.foodListings || []);
      setCampaigns(data.campaigns || []);
      setNgos(data.ngos || []);
      setFundDonations(data.fundDonations || []);
      setPublicFeed(data.publicFeed || []);
      setContactMessages(data.contactMessages || []);
      setUsers(data.users || []);
      setDbConnected(true);
      setDbError("");
    } catch (err) {
      setDbConnected(false);
      setDbError(err?.message || "Unable to reach /api/bootstrap");
    } finally {
      setLoadingDb(false);
    }
  }, []);

  useEffect(() => {
    refreshAllData();
    try {
      const savedUser = localStorage.getItem("ac_user_session_v1");
      if (savedUser) setCurrentUser(JSON.parse(savedUser));
    } catch {
      // Safe fallback
    }
  }, [refreshAllData]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem("ac_user_session_v1", JSON.stringify(currentUser));
      } else {
        localStorage.removeItem("ac_user_session_v1");
      }
    } catch {
      // Safe fallback
    }
  }, [currentUser]);

  // 1. Add Pure Veg Food Listing (POST /api/food)
  const addFoodListing = async (newItem) => {
    const res = await fetch("/api/food", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newItem),
    });
    const created = await res.json();
    if (res.ok) {
      setFoodListings((prev) => [created, ...prev]);
      return created.id;
    }
    throw new Error(created.error || "Failed to create food listing");
  };

  // 2. Add Monetary Relief Donation (POST /api/donations)
  const addFundDonation = async ({
    donorName,
    donorPan,
    campaignId,
    amountInr,
    paymentMethod,
    tax80G,
  }) => {
    const res = await fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        donorName,
        donorPan,
        campaignId,
        amountInr,
        paymentMethod,
        tax80G,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setFundDonations((prev) => [data.donation, ...prev]);
      if (data.feedEntry) {
        setPublicFeed((prev) => [data.feedEntry, ...prev]);
      }
      if (data.campaign) {
        setCampaigns((prev) =>
          prev.map((c) => (c.id === data.campaign.id ? data.campaign : c))
        );
      }
      return data.donation;
    }
    throw new Error(data.error || "Failed to record donation");
  };

  // Advance Monetary Donation Lifecycle: "disburse" or "proof" (PATCH /api/donations)
  const updateFundDonationStage = async (donationId, action, proofNote = "") => {
    const res = await fetch("/api/donations", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: donationId, action, proofNote }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || "Failed to update donation stage");
    }
    if (data.donation) {
      setFundDonations((prev) =>
        prev.map((d) => (d.id === donationId ? data.donation : d))
      );
    }
    if (data.feedEntry) {
      setPublicFeed((prev) =>
        prev.map((row) => (row.trackId === donationId ? data.feedEntry : row))
      );
    }
    return data.donation;
  };

  // 3. NGO & Admin Food Actions: Approve, Cancel with Reason, Claim & Deliver (PATCH /api/food)
  const approveFoodListing = async (foodId) => {
    const res = await fetch("/api/food", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: foodId, action: "approve" }),
    });
    const updated = await res.json();
    if (!res.ok) {
      throw new Error(updated.error || "Failed to approve food listing");
    }
    setFoodListings((prev) => prev.map((f) => (f.id === foodId ? updated : f)));
  };

  const cancelFoodListing = async (foodId, cancelReason) => {
    const res = await fetch("/api/food", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: foodId, action: "cancel", cancelReason }),
    });
    const updated = await res.json();
    if (!res.ok) {
      throw new Error(updated.error || "Failed to cancel food listing");
    }
    setFoodListings((prev) => prev.map((f) => (f.id === foodId ? updated : f)));
  };

  const claimFoodPickup = async (foodId, ngoName = "Utkal Seva Foundation") => {
    const res = await fetch("/api/food", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: foodId, action: "claim", ngoName }),
    });
    const updated = await res.json();
    if (res.ok) {
      setFoodListings((prev) => prev.map((f) => (f.id === foodId ? updated : f)));
    }
  };

  const markFoodDelivered = async (foodId) => {
    const res = await fetch("/api/food", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: foodId, action: "deliver" }),
    });
    const updated = await res.json();
    if (res.ok) {
      setFoodListings((prev) => prev.map((f) => (f.id === foodId ? updated : f)));
    }
  };

  // Delete Pure Veg Food Listing (DELETE /api/food?id=...)
  const deleteFoodListing = async (foodId) => {
    const res = await fetch(`/api/food?id=${encodeURIComponent(foodId)}`, {
      method: "DELETE",
    });
    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Failed to delete food listing");
    }
    setFoodListings((prev) => prev.filter((f) => f.id !== foodId));
  };

  // 4. Admin Actions: Approve NGO, Launch/Delete Campaign, Resolve Contact
  const approveNgo = async (ngoId, verified = true) => {
    const res = await fetch("/api/ngos", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: ngoId, verified }),
    });
    const updated = await res.json();
    if (res.ok) {
      setNgos((prev) => prev.map((n) => (n.id === ngoId ? updated : n)));
    }
  };

  const addCampaign = async (newCamp) => {
    const res = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCamp),
    });
    const created = await res.json();
    if (res.ok) {
      setCampaigns((prev) => [created, ...prev]);
    }
  };

  const deleteCampaign = async (campaignId) => {
    const target = campaigns.find((c) => c.id === campaignId) || null;
    const res = await fetch(`/api/campaigns?id=${encodeURIComponent(campaignId)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCampaigns((prev) => prev.filter((c) => c.id !== campaignId));
    }
    return target;
  };

  const restoreCampaign = async (campaignObj) => {
    if (!campaignObj) return;
    const res = await fetch("/api/campaigns", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ restoreCampaign: campaignObj }),
    });
    const restored = await res.json();
    if (res.ok) {
      setCampaigns((prev) => [
        restored,
        ...prev.filter((c) => c.id !== restored.id),
      ]);
      return restored;
    }
    throw new Error(restored.error || "Failed to undo delete");
  };

  const submitContactMessage = async (payload) => {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const created = await res.json();
    if (res.ok) {
      setContactMessages((prev) => [created, ...prev]);
      return created;
    }
    throw new Error(created.error || "Failed to send message");
  };

  const resolveContactMessage = async (mongoId) => {
    const res = await fetch("/api/contact", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: mongoId, status: "Resolved" }),
    });
    const updated = await res.json();
    if (res.ok) {
      setContactMessages((prev) =>
        prev.map((m) => (m._id === mongoId ? updated : m))
      );
    }
  };

  return (
    <AppContext.Provider
      value={{
        dbConnected,
        dbError,
        loadingDb,
        refreshAllData,
        foodListings,
        campaigns,
        ngos,
        fundDonations,
        publicFeed,
        contactMessages,
        users,
        currentUser,
        setCurrentUser,
        authModalOpen,
        setAuthModalOpen,
        activeDonationCampaign,
        setActiveDonationCampaign,
        addFoodListing,
        addFundDonation,
        updateFundDonationStage,
        approveFoodListing,
        cancelFoodListing,
        claimFoodPickup,
        markFoodDelivered,
        deleteFoodListing,
        approveNgo,
        addCampaign,
        deleteCampaign,
        restoreCampaign,
        submitContactMessage,
        resolveContactMessage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside an AppProvider");
  }
  return ctx;
}