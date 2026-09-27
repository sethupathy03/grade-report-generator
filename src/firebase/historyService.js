import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";
import { db, auth, isFirebaseConfigured } from "./config";

const LOCAL_STORAGE_PREFIX = "grade_reports_history_";

// Save a report to Firestore
export async function saveReport(userId, reportData) {
  if (!userId) {
    throw new Error("User must be logged in to save reports");
  }

  const currentAuthUser = auth?.currentUser;

  const payload = {
    userId: currentAuthUser?.uid || userId,
    userEmail: currentAuthUser?.email || reportData.userEmail || "anonymous",
    title: reportData.title || `Report - ${new Date().toLocaleDateString()}`,
    semester: reportData.semester || "Semester Assessment",
    subjects: reportData.subjects || [],
    sgpa: reportData.sgpa || "0.00",
    totalCredits: reportData.totalCredits || 0,
    totalPoints: reportData.totalPoints || 0,
    isPass: Boolean(reportData.isPass),
    updatedAt: new Date().toISOString(),
  };

  if (isFirebaseConfigured && db) {
    try {
      // Save directly to top-level "reports" collection so it is immediately visible in Firebase Console
      const reportsRef = collection(db, "reports");
      const docRef = await addDoc(reportsRef, {
        ...payload,
        createdAt: serverTimestamp(),
      });

      console.log(`[Firestore] Successfully saved report document ID: ${docRef.id} for user ${payload.userId}`);
      return { id: docRef.id, ...payload };
    } catch (err) {
      console.error("[Firestore] Save failed:", err);
      // Also cache locally so user does not lose their report
      saveLocalReport(userId, payload);

      if (err.code === "permission-denied" || err.message?.includes("permissions")) {
        throw new Error(
          "Firestore Permission Denied: Your Firebase Security Rules blocked the save. Please set rules to allow read/write in Firebase Console -> Firestore -> Rules."
        );
      }
      throw err;
    }
  } else {
    return saveLocalReport(userId, payload);
  }
}

// Subscribe to real-time report updates from Firestore
export function subscribeUserReports(userId, onUpdate, onError) {
  if (!userId) {
    onUpdate([]);
    return () => {};
  }

  if (isFirebaseConfigured && db) {
    try {
      const currentAuthUser = auth?.currentUser;
      const effectiveUid = currentAuthUser?.uid || userId;

      // Query top-level reports for this user
      const reportsRef = collection(db, "reports");
      const q = query(reportsRef, where("userId", "==", effectiveUid));

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const list = snapshot.docs.map((d) => {
            const data = d.data();
            let dateStr = new Date().toLocaleDateString();
            if (data.createdAt?.toDate) {
              dateStr = data.createdAt.toDate().toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
            } else if (data.updatedAt) {
              dateStr = new Date(data.updatedAt).toLocaleDateString(undefined, {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              });
            }

            return {
              id: d.id,
              ...data,
              createdAtFormatted: dateStr,
            };
          });

          // Sort descending by date on client to avoid requiring complex composite indexes
          list.sort((a, b) => {
            const dateA = a.updatedAt ? new Date(a.updatedAt).getTime() : 0;
            const dateB = b.updatedAt ? new Date(b.updatedAt).getTime() : 0;
            return dateB - dateA;
          });

          onUpdate(list);
        },
        (error) => {
          console.warn("[Firestore] Realtime subscription error:", error);
          if (onError) onError(error);
          // Fall back to local reports if Firestore subscription failed
          onUpdate(getLocalReports(userId));
        }
      );

      return unsubscribe;
    } catch (err) {
      console.warn("[Firestore] Error setting up subscription:", err);
      onUpdate(getLocalReports(userId));
      return () => {};
    }
  } else {
    // Local storage mode
    const initialReports = getLocalReports(userId);
    onUpdate(initialReports);

    const handleCustomEvent = (e) => {
      if (e.detail?.userId === userId) {
        onUpdate(getLocalReports(userId));
      }
    };
    window.addEventListener("local_reports_changed", handleCustomEvent);

    return () => {
      window.removeEventListener("local_reports_changed", handleCustomEvent);
    };
  }
}

// Delete a report from Firestore
export async function deleteReport(userId, reportId) {
  if (!reportId) return false;

  if (isFirebaseConfigured && db) {
    try {
      const docRef = doc(db, "reports", reportId);
      await deleteDoc(docRef);
      console.log(`[Firestore] Deleted report: ${reportId}`);
      deleteLocalReport(userId, reportId);
      return true;
    } catch (err) {
      console.error("[Firestore] Delete failed:", err);
      deleteLocalReport(userId, reportId);
      if (err.code === "permission-denied" || err.message?.includes("permissions")) {
        throw new Error(
          "Firestore Permission Denied: Unable to delete. Check Firebase Console Rules."
        );
      }
      throw err;
    }
  } else {
    return deleteLocalReport(userId, reportId);
  }
}

// Helper: Save to local storage
function saveLocalReport(userId, payload) {
  const key = LOCAL_STORAGE_PREFIX + userId;
  const current = getLocalReports(userId);
  const newReport = {
    id: "local-rep-" + Date.now(),
    ...payload,
    createdAtFormatted: new Date().toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
  const updated = [newReport, ...current];
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent("local_reports_changed", { detail: { userId } }));
  return newReport;
}

// Helper: Get from local storage
export function getLocalReports(userId) {
  if (!userId) return [];
  try {
    const data = localStorage.getItem(LOCAL_STORAGE_PREFIX + userId);
    return data ? JSON.parse(data) : [];
  } catch (err) {
    console.error("Failed to read local reports", err);
    return [];
  }
}

// Helper: Delete from local storage
function deleteLocalReport(userId, reportId) {
  const key = LOCAL_STORAGE_PREFIX + userId;
  const current = getLocalReports(userId);
  const updated = current.filter((r) => r.id !== reportId);
  localStorage.setItem(key, JSON.stringify(updated));
  window.dispatchEvent(new CustomEvent("local_reports_changed", { detail: { userId } }));
  return true;
}
