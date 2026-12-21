/*
  This example requires some changes to your config:
  
  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/
import axios from "axios";
import { useState } from "react";
function Login() {
    const max = 99999;
  
    const [value, setValue] = useState(1);
    const handleLogin = async () => {
      var config = {
        headers: {'Access-Control-Allow-Origin': '*'}
    };
      await axios
        .post("http://localhost:9000/login", {
          id: value,
        }, config)
        .then(function (response) {
          console.log(response);
        });
    };
    const handleChange = event => {
      const value = Math.max(Math.min(max, Number(event.target.value)));
      setValue(value);
      if(value < 0) {
        setValue(1000)
      }
    };
    return (
      <>
        {/*
          This example requires updating your template:
  
          ```
          <html class="h-full bg-white">
          <body class="h-full">
          ```
        */}
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <img
              className="mx-auto w-32 h-32"
              src="/logo.jpg"
              alt="Magdy Yaqoub School"
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-white">
              من فضلك ادخل رمز الطالب
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); handleLogin(); }}>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-white"
                >
                  : الرمز
                </label>
                <div className="mt-2">
                    
                  <input
                    name="id"
                    maxLength="100"
                    minLength="10"
                    placeholder="رمز الطالب"
                    type="number"
                    pattern="[0-9]+"
                    autoComplete="id"
                    aria-required="true"
                    value={value}
                    onChange={handleChange}
                    required
                    className="block w-full rounded-md border-0 py-1.5 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-white focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 pupilId placeholder:text-gray-300 indent-2"
                  />
                </div>
              </div>

              <div className="justify-center space-y-2 object-center text-center">
                <button className="btn btn-success w-64 justify-center object-center" type="submit">
                  Login
                </button>
                <a
                  className="btn btn-error w-64 justify-center object-center"
                  href="/"
                >
                  Cancel
                </a>
              </div>
            </form>
          </div>
        </div>
      </>
    );
  }
export default Login;