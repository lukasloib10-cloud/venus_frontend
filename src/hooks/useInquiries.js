import { useEffect, useState } from "react";
import { inquiryApi } from "../services/api/inquiry.api";

export default function useInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchInquiries() {
    setLoading(true);
    setError("");
    try {
      const data = await inquiryApi.list();
      setInquiries(data?.data?.inquiries || []);
    } catch (err) {
      setInquiries([]);
      setError(err.message || "Unable to load inquiries");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchInquiries();
  }, []);

  return { inquiries, loading, error, refreshInquiries: fetchInquiries };
}
