import { Medal } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <div className="badge">
          <Medal className="medal-icon" />
          No 1 task managment
        </div>
        <h1 className="heading">
          Taskify helps team
        </h1>
        <div className="gradient-text">
          Work forward
        </div>
      </div>
      <div className="description">
        Colaborate , manage project ,and reach new productivity peak.From high rises to  the office,the way your team works is unique -accomplish it all with Taskify.
      </div>
      <button className="cta-button" >
        <Link href="/tasks">
          Get Taskify for free
        </Link>
      </button>
    </div>
  );
}
