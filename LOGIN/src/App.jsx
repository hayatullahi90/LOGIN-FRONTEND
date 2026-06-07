import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="container rounded-2xl my-10 mx-auto md:w-full lg:w-1/2 lg:px md:px-28 sm:px-16-40 py-10 bg-emerald-700/20">
      <form onSubmit={handleSubmit(onSubmit)}>
        <h1 className="text-5xl text-center mb-5 text-cyan-600 font-bold">
          Registration Form
        </h1>

        <div className="mb-4">
          <label>
            First Name*
            <input
              className="w-full p-2 rounded-xl bg-gray-100/80 border-2 outline-0 text-gray-500"
              {...register("firstname", {required: "First Name is required"})}
              type="text"
            />
          </label>
          {errors.firstname && (
            <p className="text-red-600">{errors.firstname.message}</p>
          )}
        </div>

        <div className="mb-4">
          <label>
            Email*
            <input
              className="w-full p-2 rounded-xl bg-gray-100/80 border-2 outline-0 text-gray-500"
              {...register("email", { required: "Email is required" })}
              type="text"
            />
          </label>
          {errors.email && (
            <p className="text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div className="mb-4">
          <label>
            Password*
            <input
              className="w-full p-2 rounded-xl bg-gray-100/80 border-2 outline-0 text-gray-500"
              {...register("password", { required: "Password is required" })}
              type="text"
            />
          </label>
          {errors.password && (
            <p className="text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div className="mb-4">
          <label>
            Phone Number*
            <input
              className="w-full p-2 rounded-xl bg-gray-100/80 border-2 outline-0 text-gray-500"
              {...register("phonenumber", { required: "Phone Number is required" })}
              type="text"
            />
          </label>
          {errors.phonenumber && (
            <p className="text-red-600">{errors.phonenumber.message}</p>
          )}
        </div>

        <div className="text-center mb-4">
          Already have an account?{" "}
          <Link to="/" className="text-green-600 underline">
            Login
          </Link>
        </div>

       <div className="flex justify-center">
         <button
          disabled={isSubmitting}
          className="bg-green-600 text-white px-6 py-2 rounded-xl"
        >
          Submit
        </button>
       </div>
      </form>
    </div>
  );
}

export default App;