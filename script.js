document.addEventListener('DOMContentLoaded', () => {
    // Particle Animation
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    function createParticle() {
        return {
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 5 + 2,
            speedX: Math.random() * 2 - 1,
            speedY: Math.random() * 2 - 1,
            color: ['#ff4500', '#ffd700', '#008000'][Math.floor(Math.random() * 3)]
        };
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(createParticle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.7;
            ctx.fill();
            p.x += p.speedX;
            p.y += p.speedY;
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // Chatbot
    const chatbot = document.createElement('div');
    chatbot.id = 'chatbot';
    chatbot.innerText = 'Chat with Us!';
    document.body.appendChild(chatbot);

    const messages = document.createElement('div');
    messages.id = 'chatbot-messages';
    document.body.appendChild(messages);

    chatbot.addEventListener('click', () => {
        messages.style.display = messages.style.display === 'none' ? 'block' : 'none';
        messages.innerHTML = `
            <p><strong>TechBridge Bot:</strong> Hi! Ask me anything about our training or jobs.</p>
            <p><strong>You:</strong> <input type="text" id="chat-input" placeholder="Type here..."></p>
            <button onclick="sendMessage()">Send</button>
        `;
        messages.classList.add('animate__animated', 'animate__fadeInUp');
    });
});

function sendMessage() {
    const input = document.getElementById('chat-input').value.toLowerCase();
    const messages = document.getElementById('chatbot-messages');
    let response = 'Sorry, I didn’t get that. Try asking about courses or jobs!';
    if (input.includes('course') || input.includes('training')) {
        response = 'We offer free courses in coding, AI, data annotation, and agri-tech. Check the Training page!';
    } else if (input.includes('job')) {
        response = 'Explore remote and local tech jobs on our Jobs page. Apply today!';
    } else if (input.includes('walter')) {
        response = 'Contact Walter Koech, CEO, at +254714392009 or via the Contact page!';
    }
    messages.innerHTML += `<p><strong>TechBridge Bot:</strong> ${response}</p>`;
}