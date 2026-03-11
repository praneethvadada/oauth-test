import { BrowserRouter, Routes, Route } from "react-router-dom";
import GoogleLoginButton from "./components/GoogleLoginButton";
import GithubLoginButton from "./components/GithubLoginButton";
import GithubCallback from "./pages/GithubCallback";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>OAuth Test</h2>
      <GoogleLoginButton />
      <GithubLoginButton />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/github-callback" element={<GithubCallback />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


// import GoogleLoginButton from "./components/GoogleLoginButton";

// function App() {
//   return <GoogleLoginButton />;
// }

// export default App;

// // import logo from './logo.svg';
// // import './App.css';

// // function App() {
// //   return (
// //     <div className="App">
// //       <header className="App-header">
// //         <img src={logo} className="App-logo" alt="logo" />
// //         <p>
// //           Edit <code>src/App.js</code> and save to reload.
// //         </p>
// //         <a
// //           className="App-link"
// //           href="https://reactjs.org"
// //           target="_blank"
// //           rel="noopener noreferrer"
// //         >
// //           Learn React
// //         </a>
// //       </header>
// //     </div>
// //   );
// // }

// // export default App;
