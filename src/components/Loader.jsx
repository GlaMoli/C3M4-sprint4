import { ClipLoader } from "react-spinners";

const Loader = () => {
  return (
    <div className="flex justify-center items-center p-6">
      <ClipLoader color="#facc15" size={50} />
    </div>
  );
};

export default Loader;
