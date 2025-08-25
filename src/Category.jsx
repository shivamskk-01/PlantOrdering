import { MdOutlineCameraIndoor } from "react-icons/md";
import { SiCoveralls } from "react-icons/si";
import { TbSoup } from "react-icons/tb";

const Categories = [
  {
    id: 1,
    name: "All",
    image: <SiCoveralls className="w-[60px] h-[60px] text-blue-500" />,
  },
  {
    id: 2,
    name: "Indoor",
    image: (
      <MdOutlineCameraIndoor className="w-[60px] h-[60px] text-blue-500" />
    ),
  },
  {
    id: 3,
    name: "Outdoor",
    image: <TbSoup className="w-[60px] h-[60px] text-blue-500" />,
  },
];
export default Categories;
