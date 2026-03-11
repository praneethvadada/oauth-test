export default function GithubLoginButton() {
  const githubLogin = () => {
    const clientId = "Ov23lihsQiCl6cvcwHxI";

    const redirectUri = encodeURIComponent(
      "http://31.97.202.194:3000/github-callback"
    );

    const scope = encodeURIComponent("read:user user:email");

    window.location.href =
      `https://github.com/login/oauth/authorize` +
      `?client_id=${clientId}` +
      `&redirect_uri=${redirectUri}` +
      `&scope=${scope}`;
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={githubLogin}>
        Continue with GitHub
      </button>
    </div>
  );
}