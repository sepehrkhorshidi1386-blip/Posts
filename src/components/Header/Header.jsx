import { Link } from "react-router";

const Header = () => {
  return (
    <>
      <div className="w-full h-10 shadow-xl p-1.5">
        <div className="flex justify-center items-center gap-3 font-bold">
          <Link to={"/"}>Home</Link>
          <Link to={"/posts"}>Post</Link>
          <Link to={"/posts/create"}>create</Link>
        </div>
      </div>
    </>
  );
};

export default Header;
