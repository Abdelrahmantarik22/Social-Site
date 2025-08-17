import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { regSchema } from "./validution/register.schema";
import ErrorMsg from "./error/error";
import { registerApi } from "./APIs/reg.post";
import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSpinner } from "@fortawesome/free-solid-svg-icons";
import { Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
export default function Register() {
  const [IsLoading, setLoading] = useState(false);
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(regSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
  });

  async function submit(formData) {
    setLoading(true);
    const data = await registerApi(formData);
    setLoading(false);
    navigate("/");
  }
  return (
    <div>
       <Helmet>
      <title>Register</title>
      <meta name="description" content="Welcome to the Register page of My Website." />
    
    </Helmet>
      <form
        className="max-w-md mx-auto md:shadow-lg md:shadow-dark1 md:dark:shadow-light1  p-7 rounded-2xl  my-10 "
        onSubmit={handleSubmit(submit)}
      >
        <h2 className="text-center text-dark1 dark:text-light1 text-4xl font-bold mb-7"> Register </h2>

        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            {...register("name")}
            id="userName"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 dark:border-light1 appearance-none   focus:outline-none focus:ring-0 focus:border-main-purple- peer"
          />

          {errors.name && <ErrorMsg error={errors.name?.message}></ErrorMsg>}

          <label
            htmlFor="userName"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            UserName
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="email"
            {...register("email")}
            id="email"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 dark:border-light1 appearance-none   focus:outline-none focus:ring-0 focus:border-main-purple- peer"
          />
          {errors.email && <ErrorMsg error={errors.email?.message}></ErrorMsg>}

          <label
            htmlFor="email"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Email address
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="password"
            {...register("password")}
            id="pass"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 dark:border-light1 appearance-none   focus:outline-none focus:ring-0 focus:border-main-purple- peer"
          />

          {errors.password && (
            <ErrorMsg error={errors.password?.message}></ErrorMsg>
          )}

          <label
            htmlFor="pass"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Password
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="password"
            {...register("rePassword")}
            id="rePass"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 dark:border-light1 appearance-none   focus:outline-none focus:ring-0 focus:border-main-purple- peer"
          />

          {errors.rePassword && (
            <ErrorMsg error={errors.rePassword?.message}></ErrorMsg>
          )}

          <label
            htmlFor="rePass"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            rePassword
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="date"
            {...register("dateOfBirth")}
            id="date"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 dark:border-light1 appearance-none   focus:outline-none focus:ring-0 focus:border-main-purple- peer"
          />

          {errors.dateOfBirth && (
            <ErrorMsg error={errors.dateOfBirth?.message}></ErrorMsg>
          )}

          <label
            htmlFor="date"
            className="peer-focus:font-medium absolute text-lg text-dark dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Date Of Birth{" "}
          </label>
        </div>
        <div>
          <div className="flex items-center mb-4">
            <input
              id="female"
              {...register("gender")}
              type="radio"
              value="female"
              className="w-4 h-4 text-dark1 dark:text-light1 bg-light border-light1 dark:ring-offset-light1 accent-dark1 dark:accent-light1 dark:bg-dark1 dark:border-dark1"
            />

            <label
              htmlFor="female"
              className="ms-2 text-lg font-medium text-dark1 dark:text-light1"
            >
              Female
            </label>
          </div>
          <div className="flex items-center mb-4">
            <input
              id="male"
              {...register("gender")}
              type="radio"
              value="male"
              className="w-4 h-4 text-dark1 dark:text-light1 bg-light border-light1 dark:ring-offset-light1 accent-dark1 dark:accent-light1 dark:bg-dark1 dark:border-dark1"
            />

            <label
              htmlFor="male"
              className="ms-2 text-lg font-medium text-dark1 dark:text-light1"
            >
              Male
            </label>
          </div>
          {errors.gender && (
            <ErrorMsg error={errors.gender?.message}></ErrorMsg>
          )}
        </div>

        <button className="py-2 px-4 bg-dark1 dark:bg-light1 text-light1 dark:text-dark1 rounded-lg cursor-pointer">
          {IsLoading ? <FontAwesomeIcon icon={faSpinner} spin /> : "Register"}
        </button>
        <div className="mt-3 text-center">
          <Link to="/" className="text-dark1 dark:text-light1 text-sm my-5 ">
            you have account{" "}
            <span className="text-dark1 cursor-pointer dark:text-light1 underline">
              Log In
            </span>
          </Link>
        </div>
      </form>
    </div>
  );
}
