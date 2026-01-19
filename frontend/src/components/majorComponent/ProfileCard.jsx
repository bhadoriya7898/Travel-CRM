import axios from "axios";
import { IoMdTime } from "react-icons/io";
import { IoPersonSharp } from "react-icons/io5";
import { RiLogoutCircleRLine } from "react-icons/ri";
import { TbMailFilled } from "react-icons/tb";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../../redux/features/authSlice";
import Button from "../ui/Button";
import DashLine from "../minorComponent/DashLine";
import OverlayContainer from "../ui/OverlayContainer";

const ProfileCard = ({ onClose }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, token } = useSelector((state) => state.auth);

  const logoutUser = async () => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_SERVER_URL}/users/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  const handleLogout = async () => {
    await logoutUser();
    dispatch(logout());
    navigate("/login");
  };

  return (
    <OverlayContainer onClose={onClose}>
      <div className="flex absolute border-1 border-border-color p-[10px] rounded-[20px] top-[94px] right-[10px] z-50 bg-white gap-[20px] flex-col">
        <div className="flex flex-col bg-accent rounded-[20px] p-[10px] gap-[20px]">
          <div className="flex flex-row gap-[12px] items-center">
            <span className="h-[42px] w-[42px] bg-primary rounded-full flex items-center justify-center text-white">
              {user?.firstName[0]}
            </span>
            <span className="flex flex-col ">
              <h1 className="font-bold text-text-primary text-[24px]">{`${user?.firstName} ${user?.lastName}`}</h1>
              <span className="text-[16px]">
                <p>
                  Email:<span className="text-primary">{user?.email}</span>
                </p>
                <p>
                  Last Login:{" "}
                  <span className="text-text-primary"> 25/4/2025</span>
                </p>
              </span>
            </span>
          </div>

          <DashLine />

          <div className="flex flex-row gap-[10px] items-center">
            <IoMdTime /> Today's Working Hours:00:00
          </div>

          <DashLine />

          <span className="flex flex-col gap-[10px]">
            <Link
              to={"/profile"}
              onClick={() => onClose()}
              className="inline-flex items-center gap-2 bg-secondery text-text-primary border-1 border-border-color  py-[10px] px-[15px] rounded-[10px] cursor-pointer min-w-fit   text-[16px] font-outfit font-medium text-center"
            >
              <IoPersonSharp /> <span>Manage Your Profile</span>
            </Link>
            <Link
              onClick={() => onClose()}
              to={"/setting/admin/mail-setting"}
              className="inline-flex items-center gap-2 bg-secondery text-text-primary border-1 border-border-color  py-[10px] px-[15px] rounded-[10px] cursor-pointer min-w-fit   text-[16px] font-outfit font-medium text-center"
            >
              <TbMailFilled /> <span>Mail Setting</span>
            </Link>
          </span>

          <DashLine />
        </div>

        <Button
          onClick={handleLogout}
          className="w-full bg-accent text-text-primary"
        >
          <RiLogoutCircleRLine /> <span>Logout of my account</span>
        </Button>
      </div>
    </OverlayContainer>
  );
};

export default ProfileCard;
