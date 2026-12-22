const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.main-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.textContent = isOpen ? '✕' : '☰';
  });
}


const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.querySelector('#name').value.trim();
        const email = document.querySelector('#email').value.trim();
        const message = document.querySelector('#message').value.trim();
        const chatThread = document.querySelector('#chatThread');
        const formFeedback = document.querySelector('#formFeedback');

        if (!name || !email || !message) {
            formFeedback.textContent = 'Please complete all fields.';
            return;
        }

        const sentRow = document.createElement('div');
        sentRow.className = 'chat-row sent-row';

        const sentWrap = document.createElement('div');
        sentWrap.className = 'chat-message-wrap';

        const sentSender = document.createElement('span');
        sentSender.className = 'chat-sender';
        sentSender.textContent = name + ' (You)';

        const sentBubble = document.createElement('div');
        sentBubble.className = 'chat-bubble sent-bubble';
        sentBubble.textContent = message;

        const sentTime = document.createElement('span');
        sentTime.className = 'chat-time';
        sentTime.textContent = 'Sent · ' + email;

        sentWrap.append(sentSender, sentBubble, sentTime);
        sentRow.append(sentWrap);
        chatThread.append(sentRow);

        const replyRow = document.createElement('div');
        replyRow.className = 'chat-row received-row';

        const avatar = document.createElement('div');
        avatar.className = 'chat-avatar';
        avatar.textContent = 'I';

        const replyWrap = document.createElement('div');
        replyWrap.className = 'chat-message-wrap';

        const replySender = document.createElement('span');
        replySender.className = 'chat-sender';
        replySender.textContent = 'Interactive Calc';

        const replyBubble = document.createElement('div');
        replyBubble.className = 'chat-bubble received-bubble';
        replyBubble.textContent = 'Thank you, ' + name + '! Your message is shown in this demo conversation. This is an automatic preview, not a live reply.';

        const replyTime = document.createElement('span');
        replyTime.className = 'chat-time';
        replyTime.textContent = 'Demo response';

        replyWrap.append(replySender, replyBubble, replyTime);
        replyRow.append(avatar, replyWrap);
        chatThread.append(replyRow);

        formFeedback.textContent = 'Message added to the conversation below.';
        contactForm.reset();
        chatThread.lastElementChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}
