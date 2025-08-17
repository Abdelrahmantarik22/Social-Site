import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { logINSchema } from "./validution/login.schema";
import { logApi } from "./APIs/login.post";
import ErrorMsg from "./error/error";
import { useContext, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { 
  faEye,
  faEyeSlash,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { auth } from "./Context/login.context";
import { Helmet } from "react-helmet";

export default function Login() {
  const navigate = useNavigate();
  const [IsLoading, setLoading] = useState(false);
  const [errorr, seterrorr] = useState("");
  const [show, setShow] = useState(false);
  const { setlog } = useContext(auth);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(logINSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  async function submit(formData) {
    try {
      setLoading(true);
      const data = await logApi(formData);
      if (data.message === "success") {
        setlog(data.token);
        localStorage.setItem("login", data.token);

        navigate("/home");
        seterrorr("");
      }
    } catch (error) {
      setLoading(false);
      seterrorr(error?.response.data.error);
    }
  }

  function showPass(e) {
    e.preventDefault();
    if (show) {
      setShow(false);
    } else {
      setShow(true);
    }
  }
  return (
    <>
     <Helmet>
      <title>Log In</title>
      <meta name="description" content="Welcome to the Log In page of My Website." />
    
    </Helmet>
      <form
        className="max-w-md mx-auto md:shadow-lg md:shadow-dark1 md:dark:shadow-light1  p-7 rounded-2xl  my-10"
        onSubmit={handleSubmit(submit)}
      >
        {errorr && (
          <div
            className="p-4 text-center  mb-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400"
            role="alert"
          >
            <span className="font-medium">{errorr}</span>
          </div>
        )}
        <h2 className="text-center text-dark1 dark:text-light1 text-4xl font-bold mb-7"> Sign In</h2>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="email"
            {...register("email")}
            id="email-s"
            className="block py-2.5 px-0 w-full text-lg text-dark1 dark:text-light1 bg-transparent border-0 border-b-2 border-dark1 appearance-none  dark:border-light1 focus:outline-none "
          />
          {errors.email && <ErrorMsg error={errors.email?.message}></ErrorMsg>}
          <label
            htmlFor="email-s"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Email
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <div className="flex ">
            <input
              type={!show ? "password" : "text"}
              {...register("password")}
              id="password-s"
              autoComplete="off"
              className="block py-2.5 px-0 w-full text-lg text-dark1 bg-transparent border-0 border-b-2 border-dark1 appearance-none dark:text-light1 dark:border-light1 focus:outline-none focus:ring-0 focus:border-main-purple- peer"
            />
            <button
              className="border-0 border-b-2 border-dark1 dark:border-light1 cursor-pointer"
              onClick={showPass}
            >
              <FontAwesomeIcon icon={!show ? faEyeSlash : faEye} className="text-dark1 dark:text-light1" />
            </button>
          </div>
          {errors.password && (
            <ErrorMsg error={errors.password?.message}></ErrorMsg>
          )}

          <label
            htmlFor="password-s"
            className="peer-focus:font-medium absolute text-lg text-dark1 dark:text-light1 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto peer-focus:text-main-purple- peer-focus:dark:text-purple-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6"
          >
            Password
          </label>
        </div>
        <div className="flex flex-col gap-3 flex-wrap">
          <button className="py-2 px-4' bg-dark1 dark:bg-light1 dark:text-dark1 text-light1 rounded-lg cursor-pointer  transition-colors duration-100">
            {IsLoading ? <FontAwesomeIcon icon={faSpinner} spin /> : "Log In"}
          </button>

          <Link to="/register" className="text-dark1 dark:text-light1 text-sm my-5 ">
            {" "}
            you dont have account{" "}
            <span className="text-dark1 dark:text-light1 cursor-pointer underline ">
              Register First{" "}
            </span>
          </Link>
        </div>
      </form>
    </>
  );
}
