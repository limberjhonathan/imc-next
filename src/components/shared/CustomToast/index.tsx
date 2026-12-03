"use client";

import { ToastContainer } from "react-toastify";

export default function CustomToast() {
  return <ToastContainer pauseOnHover position="bottom-center" closeButton={false} autoClose={3000} />;
}
