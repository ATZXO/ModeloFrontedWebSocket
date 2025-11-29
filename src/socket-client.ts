import { Manager, Socket } from "socket.io-client"

export const connectToServer = (token: string) => {

    const manager = new Manager('Url', { // Reemplaza 'Url' con la URL de tu servidor
        extraHeaders: {
            authentication: `Bearer ${token}`
        }
    });

    const socket = manager.socket('/');

    addListeners(socket);

}

const addListeners = (socket: Socket) => {
    const serverStatusLabel = document.querySelector<HTMLSpanElement>('#server-status')!;
    const clientesUl = document.querySelector('#clientes-ul')!;

    const messageForm = document.querySelector<HTMLFormElement >('#message-form')!;
    const messageInput = document.querySelector<HTMLInputElement>('message-input')!;
    const messagesUl = document.querySelector<HTMLUListElement>('#messages-ul')!;

    socket.on('connect', () => {
        serverStatusLabel.innerHTML = 'online';
    });

    socket.on('disconnect', () => {
        serverStatusLabel.innerHTML = 'offline';
    });

    socket.on('clients-update', (clients: string[]) => {
        let clientsHtml = '';
        clients.forEach(clientsId => {
            clientsHtml += `
            <li>${clientsId}</li>}
            `
        });
        clientesUl.innerHTML = clientsHtml;
    });

    messageForm.addEventListener('submit', (event) => {
        event.preventDefault();

        if (messageInput.value.trim().length <= 0) return;

        socket.emit('message-from-client', {
            id: 'Client-123',
            message: messageInput.value
        });
        messageInput.value = '';
    });

    socket.on('message-from-server', (payload: {fullName: string, message: string}) => {
        const newMessage = `
        <li>
            <strong>${payload.fullName}</strong>
            <span>${payload.message}</span>
        </li>
        `;
        const li = document.createElement('li');
        li.innerHTML = newMessage;
        messagesUl.appendChild(li);
    });

}