import Ico from "./xicons";
import { sbCount } from "../lib/supabase";

export default async function Announcement() {
  const n = await sbCount("jobs");
  return (
    <span className="xann">
      <Ico name="mega" size={18} />
      <span>{n > 0 ? `সর্বশেষ আপডেট: ${n.toLocaleString("bn-BD")}টি চাকরির বিজ্ঞপ্তি প্রকাশিত হয়েছে` : "BD Nursing Jobs-এ স্বাগতম"}</span>
    </span>
  );
}
