import React from "react";
import InputBox from "../components/ui/InputBox";
import { useForm } from "react-hook-form";
import Button from "../components/ui/Button";
import AuthLayout from "../components/minorComponent/AuthLayout";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/features/authSlice";
import { toast } from "react-toastify";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((state) => state.auth);

  const onSubmit = async (data) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap(); // wait for success

      if (result?.token) {
        navigate("/");
      }
    } catch (err) {
      const message = err?.message || err?.response?.data?.message || "Something went wrong";
      toast.error(message);
      console.error("Login failed:", err);
    }
  };

  return (
    <AuthLayout>
      <div className="  flex flex-col gap-[97px] items-center justify-center w-[420px] p-2">
        <div className="w-full">
          <h1 className="text-primary font-outfit font-bold text-[32px]">
            Hi, Welcome back
          </h1>
          <p>More effectively with optimized workflows.</p>
        </div>

        <form
          method="post"
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col items-center justify-center w-full gap-[40px]"
        >
          <span className="w-full">
            <h1 className="font-outfit font-bold  ">Sign in to your account</h1>
            <p className="text-text-secondary">
              Don't have an account?
              <Link className="text-primary">Get started</Link>
            </p>
          </span>

          <div className="flex flex-col gap-[24px] w-full">
            <InputBox
              id="email"
              label="Email"
              register={register}
              required
              placeholder="Enter Email"
              type="email"
              className={"w-full "}
            />
            <InputBox
              id="password"
              label="Password"
              register={register}
              required
              placeholder="Enter Password"
              type="password"
              className={"w-full"}
            />

            <Button
              type="submit"
              className="bg-primary text-white w-full text-center justify-center disabled:opacity-50"
              disabled={loading}
              loading={isSubmitting}
            >
              {loading ? "Login..." : "Login"}
            </Button>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
