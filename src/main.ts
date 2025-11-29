import './style.css'
import { connectToServer } from './socket-client.ts'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <h1>Websocket - Client</h1>
    <input id="jwtToken" placeholder="JWT token" />
    <button id="connectBtn">Connect</button>

    <span id="server-status">offline</span>

    <ul id='clients-ul'></ul>

    <form id="message-form">
      <input placeholder="message" id="message-input" />
    </form>

    <h3>Messages</h3>
    <ul id="messages-ul"></ul>

  </div>
`

// connectToServer();

const inputJwt = document.querySelector<HTMLInputElement>('#jwtToken')!;
const connectBtn = document.querySelector<HTMLButtonElement>('#connectBtn')!;

connectBtn.addEventListener('click', () => {

  if(inputJwt.value.trim().length <= 0) return;

  const jwt = inputJwt.value.trim();
  connectToServer(jwt);
})