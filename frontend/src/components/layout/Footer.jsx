export default function Footer() {
  return (
    <footer className="border-t border-[#EAE5DC] py-8">
      <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[#77716B]">
          © {new Date().getFullYear()} Yeshwanth A All Rights Reserved.
        </p>
        <p className="text-xs text-[#99918A]">
          Designed & Developed by Yeshwanth A
        </p>
      </div>
    </footer>
  );
}
