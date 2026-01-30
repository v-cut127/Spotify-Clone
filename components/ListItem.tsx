"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FaPlay } from "react-icons/fa";
 
interface ListItemProps {
    image: string;
    name: string;
    href: string;
}
const ListItem: React.FC<ListItemProps> = ({
    image,
    name,
    href
}) => {
  const router = useRouter();

  const onClick = () => {
    // Add authentication before push
    router.push(href);
    }

  return (
    <button 
    onClick={onClick}
    className="
    relative
    group
    flex
    items-center
    rounded-md
    overflow-hidden
    gap-x-4
    bg-neutral-100/10
    hover:bg-neutral-100/20
    transition
    pr-4
    ">
      <div className="
      relative
      min-h-16
      min-w-16
      ">
        <Image
        className="object-cover"
        fill
        src={image}
        alt="Image"
        />
      </div>
      <p className="font-medium truncate py-5">
        {name}
      </p>
      <div
        className="
        absolute
        flex
        items-center
        justify-center
        transition
        bg-green-500
        p-4
        rounded-full
        opacity-0
        group-hover:opacity-100
        right-5
        hover:scale-110
        drop-shadow-md
        "
      >
        <FaPlay className="text-black"/>

      </div>
    </button>
  );
}
export default ListItem;