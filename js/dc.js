const userId = "1378294151870808114";

async function loadAvatar() {
  const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
  const { data } = await res.json();
  const display = data.discord_user

  const { id, avatar } = data.discord_user;
  const isAnimated = avatar.startsWith("a_");
  const ext = isAnimated ? "gif" : "png";

  document.getElementById("pfp").src =
    `https://cdn.discordapp.com/avatars/${id}/${avatar}.${ext}?size=256`;
  document.getElementById("display").textContent = 
    display.global_name || display.username;
}

loadAvatar();