const client = new tmi.Client({
  channels: ['nessxmusic']
});

client.connect();

client.on('message', (channel, tags, message, self) => {
  const chatContainer = document.getElementById("chat-container");
  const msg = document.createElement("div");
  msg.classList.add("chat-message");

  if (tags['first-msg']) {
    msg.classList.add("first");
  }

  if (tags.badges && tags.badges.vip) {
    msg.classList.add("vip");
  }

  msg.innerHTML = `<strong>${tags['display-name']}:</strong> ${message}`;
  chatContainer.appendChild(msg);
  chatContainer.scrollTop = chatContainer.scrollHeight;
});
