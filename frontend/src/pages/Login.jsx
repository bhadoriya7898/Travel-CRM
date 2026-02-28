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
  const { loading } = useSelector((state) => state.auth);

  const onSubmit = async (data) => {
    try {
      const result = await dispatch(loginUser(data)).unwrap();
      if (result?.token) {
        navigate("/");
      }
    } catch (err) {
      const message =
        err?.message ||
        err?.response?.data?.message ||
        "Something went wrong";
      toast.error(message);
    }
  };

  return (
    <AuthLayout>
      <div className="w-full max-w-[420px] mx-auto px-4 flex flex-col gap-10">

        {/* Header */}
        <div className="flex flex-col gap-2 text-center sm:text-left">
          <h1 className="text-primary font-bold text-2xl sm:text-3xl">
            Hi, Welcome back
          </h1>
          <p className="text-text-secondary text-sm sm:text-base">
            More effectively with optimized workflows.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-8"
        >
          <div className="flex flex-col gap-2">
            <h2 className="font-semibold text-text-primary">
              Sign in to your account
            </h2>
            <p className="text-text-secondary text-sm">
              Don't have an account?{" "}
              <Link to="/register" className="text-primary font-medium">
                Get started
              </Link>
            </p>
          </div>

          <div className="flex flex-col gap-6">
            <InputBox
              id="email"
              label="Email"
              register={register}
              required
              placeholder="Enter Email"
              type="email"
              className="w-full"
            />

            <InputBox
              id="password"
              label="Password"
              register={register}
              required
              placeholder="Enter Password"
              type="password"
              className="w-full"
            />

            <Button
              type="submit"
              className="bg-primary text-white w-full justify-center"
              disabled={loading}
              loading={isSubmitting}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;