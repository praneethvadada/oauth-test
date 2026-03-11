import { useEffect } from "react";

const GOOGLE_CLIENT_ID =
  "808810582114-fff7vou6o5klj6tq1f548a4iscajimf9.apps.googleusercontent.com";

export default function GoogleLoginButton() {

  useEffect(() => {

    console.log("Component mounted");

    const checkGoogle = setInterval(() => {

      if (!window.google) {
        console.log("Waiting for Google SDK...");
        return;
      }

      clearInterval(checkGoogle);

      console.log("Google SDK loaded");

      try {

        window.google.accounts.id.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: handleCredentialResponse,
        });

        console.log("Google initialized");

        const buttonDiv = document.getElementById("googleButton");

        if (!buttonDiv) {
          console.error("googleButton div not found");
          return;
        }

        window.google.accounts.id.renderButton(
          buttonDiv,
          {
            theme: "outline",
            size: "large",
            width: 250,
          }
        );

        console.log("Google button rendered");

      } catch (err) {
        console.error("Google initialization failed:", err);
      }

    }, 500);

  }, []);

  const handleCredentialResponse = async (response) => {

    console.log("Google login response:", response);

    try {

      const idToken = response.credential;

      console.log("ID Token:", idToken);

      const res = await fetch(
        "http://31.97.202.194:4001/api/v1/oauth/google",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ idToken }),
        }
      );

      const data = await res.json();

      console.log("Backend response:", data);

    } catch (err) {
      console.error("Login failed:", err);
    }
  };

  return (
    <div style={{ marginTop: "100px", textAlign: "center" }}>
      <h2>Google OAuth Test</h2>
      <div id="googleButton"></div>
    </div>
  );
}

// import { useEffect } from "react";

// const GOOGLE_CLIENT_ID = "808810582114-fff7vou6o5klj6tq1f548a4iscajimf9.apps.googleusercontent.com";

// export default function GoogleLoginButton() {
//   useEffect(() => {
//     /* global google */

//     if (!window.google) return;

//     google.accounts.id.initialize({
//       client_id: GOOGLE_CLIENT_ID,
//       callback: handleCredentialResponse,
//     });

//     google.accounts.id.renderButton(
//       document.getElementById("googleButton"),
//       {
//         theme: "outline",
//         size: "large",
//         width: 250,
//       }
//     );
//   }, []);

//   const handleCredentialResponse = async (response) => {
//     try {
//       const idToken = response.credential;

//       console.log("Google ID Token:", idToken);

//       const res = await fetch(
//         "http://31.97.202.194:4001/api/v1/oauth/google",
//         {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({ idToken }),
//         }
//       );

//       const data = await res.json();

//       console.log("Backend tokens:", data);

//       // ⚠️ DEV ONLY — production should use HttpOnly cookies
//       localStorage.setItem("accessToken", data.accessToken);
//       localStorage.setItem("refreshToken", data.refreshToken);

//       alert("Login successful ✅");
//     } catch (err) {
//       console.error("Google login failed:", err);
//       alert("Login failed ❌");
//     }
//   };

//   return (
//     <div style={{ marginTop: "100px", textAlign: "center" }}>
//       <h2>Google OAuth Test</h2>
//       <div id="googleButton"></div>
//     </div>
//   );
// }