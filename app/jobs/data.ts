export type Job = { id: number; title: string; org: string; district: string; type: string };

// নমুনা তথ্য। পরে Supabase ডাটাবেস থেকে আসবে।
export const jobs: Job[] = [
  { id: 1, title: "স্টাফ নার্স", org: "[হাসপাতালের নাম]", district: "ঢাকা", type: "সরকারি" },
  { id: 2, title: "সিনিয়র স্টাফ নার্স", org: "[হাসপাতালের নাম]", district: "চট্টগ্রাম", type: "বেসরকারি" },
  { id: 3, title: "মিডওয়াইফ", org: "[প্রতিষ্ঠানের নাম]", district: "সিলেট", type: "এনজিও" },
  { id: 4, title: "নার্সিং ইন্সট্রাক্টর", org: "[ইনস্টিটিউটের নাম]", district: "রাজশাহী", type: "সরকারি" },
  { id: 5, title: "ওয়ার্ড ইনচার্জ", org: "[হাসপাতালের নাম]", district: "খুলনা", type: "বেসরকারি" },
  { id: 6, title: "স্টাফ নার্স (বিদেশ)", org: "[এজেন্সি বা হাসপাতালের নাম]", district: "বিদেশ", type: "বিদেশে" },
  { id: 7, title: "কমিউনিটি হেলথ নার্স", org: "[প্রতিষ্ঠানের নাম]", district: "বরিশাল", type: "এনজিও" },
  { id: 8, title: "আইসিইউ নার্স", org: "[হাসপাতালের নাম]", district: "ঢাকা", type: "বেসরকারি" },
];
