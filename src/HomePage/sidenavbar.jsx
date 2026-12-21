import { useEffect } from "react";
/*


  toggle("sidenv"); // this command for nerds who tries to open side navbar on thier computers and for me to debug purposes and fixing css shit.  



*/
export default function MobileNavbar() {
  useEffect(() => {
    function toggle(checkboxId) {
      const checkbox = document.getElementsByClassName(checkboxId)[0];
      if (checkbox) {
        checkbox.checked = !checkbox.checked;
      } else {
        console.error(`Element with ID '${checkboxId}' not found.`);
      }
    }

    // Attach the toggleCheckbox function to the window object
    window.toggle = toggle;
  }, []); // empty dependency array ensures the effect runs only once

  return (
    <div className="relative">
      <div
        className="drawer visible md:invisible left-0 top-0 w-8 md:h-0"
        style={{ marginLeft: 10 }}
      >
        <input
          id="my-drawer"
          type="checkbox"
          className="drawer-toggle sidenv"
        />
        <div className="drawer-content">
          {/* Page content here */}
          <label
            htmlFor="my-drawer"
            className="drawer-button transition duration-150 ease-out hover:ease-in cursor-pointer btn"
          >
            <svg viewBox="0 0 100 80" width="40" height="40">
              <rect width="100" height="20"></rect>
              <rect y="30" width="100" height="20"></rect>
              <rect y="60" width="100" height="20"></rect>
            </svg>
          </label>
        </div>
        <div className="drawer-side">
          <label htmlFor="my-drawer" className="drawer-overlay"></label>
          <ul className="menu p-4 w-80 h-full bg-base-200 text-base-content space-y-1 flex flex-col justify-end">
            <li className="text-center items-center justify-center">
              <a
                href="/"
                className="btn-wide btn-success cursor-pointer rounded text-center items-center justify-center"
              >
                Login
              </a>
            </li>
            <li className="text-center items-center justify-center">
              <a
                href="/"
                className="btn-wide btn-primary cursor-pointer rounded text-center items-center justify-center"
              >
                Register
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
