import Image from "next/image";

export default function TopBar() {
  return (
    <div className="sticky top-0 bg-white h-22 p-5 flex items-center justify-between md:justify-end">
      <div className="md:hidden">
        <span className="material-symbols-outlined text-gray-500 ">menu</span>
      </div>
      <div className="flex items-center">
        <span className="material-symbols-outlined text-gray-500 mr-8">
          notifications
        </span>
        <Image
          src="/profile_kdj.jpg"
          alt="profile"
          className="w-10 h-10 rounded-full"
          width={100}
          height={100}
        />
      </div>
    </div>
  );
}
