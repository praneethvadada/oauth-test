import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function GithubCallback() {

  const navigate = useNavigate();
  const hasRun = useRef(false);

  useEffect(() => {

    if (hasRun.current) return;
    hasRun.current = true;

    console.log("GitHub callback triggered");

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");

    console.log("GitHub authorization code:", code);

    if (!code) {
      alert("GitHub login failed ❌ (No code returned)");
      navigate("/");
      return;
    }

    const sendCode = async () => {

      try {

        console.log("Sending code to backend");

        const res = await fetch(
          "http://31.97.202.194:4001/api/v1/oauth/github",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ code })
          }
        );

        const data = await res.json();

        console.log("Backend response:", data);

        if (!res.ok) {
          alert("GitHub Login Failed ❌");
          navigate("/");
          return;
        }

        // Save tokens
        localStorage.setItem("accessToken", data.accessToken);
        localStorage.setItem("refreshToken", data.refreshToken);

        console.log("Tokens saved");

        alert("GitHub Login Successful 🚀");

        navigate("/");

      } catch (err) {

        console.error("GitHub login error:", err);

        alert("GitHub Login Failed ❌");

        navigate("/");
      }
    };

    sendCode();

  }, [navigate]);

  return <h2>Processing GitHub login...</h2>;
}


// import { useEffect, useRef } from "react";
// import { useNavigate } from "react-router-dom";

// export default function GithubCallback() {

//   const navigate = useNavigate();
//   const hasRun = useRef(false);

//   useEffect(() => {

//     if (hasRun.current) return;
//     hasRun.current = true;

//     console.log("GitHub callback triggered");

//     const params = new URLSearchParams(window.location.search);
//     const code = params.get("code");

//     console.log("GitHub authorization code:", code);

//     if (!code) {
//       console.error("No GitHub code found");
//       return;
//     }

//     const sendCode = async () => {

//       try {

//         console.log("Sending code to backend");

//         const res = await fetch(
//           "http://localhost:4001/api/v1/oauth/github",
//           {
//             method: "POST",
//             headers: {
//               "Content-Type": "application/json"
//             },
//             body: JSON.stringify({ code })
//           }
//         );

//         const data = await res.json();

//         console.log("Backend response:", data);

//         localStorage.setItem("accessToken", data.accessToken);
//         localStorage.setItem("refreshToken", data.refreshToken);

//         console.log("Tokens stored");

//         navigate("/");

//       } catch (err) {

//         console.error("GitHub login failed", err);

//       }
//     };

//     sendCode();

//   }, [navigate]);

//   return <h2>Processing GitHub login...</h2>;
// }


// // import { useEffect } from "react";
// // import { useNavigate } from "react-router-dom";

// // export default function GithubCallback() {
// //   const navigate = useNavigate();

// //   useEffect(() => {
// //     const params = new URLSearchParams(window.location.search);
// //     const code = params.get("code");

// //     if (!code) {
// //       console.error("No GitHub code found");
// //       return;
// //     }

// //     const sendCode = async () => {
// //       try {
// //         const res = await fetch(
// //           "http://localhost:4001/api/v1/oauth/github",
// //           {
// //             method: "POST",
// //             headers: {
// //               "Content-Type": "application/json",
// //             },
// //             body: JSON.stringify({ code }),
// //           }
// //         );

// //         const data = await res.json();

// //         console.log("GitHub login success:", data);

// //         // DEV ONLY
// //         localStorage.setItem("accessToken", data.accessToken);
// //         localStorage.setItem("refreshToken", data.refreshToken);

// //         navigate("/");
// //       } catch (err) {
// //         console.error("GitHub login failed", err);
// //       }
// //     };

// //     sendCode();
// //   }, [navigate]);

// //   return <h2>Signing in with GitHub...</h2>;
// // }