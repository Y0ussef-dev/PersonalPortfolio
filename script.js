// -------------------- Custom Cursor --------------------
const cursor = document.createElement('div');
cursor.id = 'custom-cursor';
document.body.appendChild(cursor);


const isTouchDevice = () => ('ontouchstart' in window || navigator.maxTouchPoints > 0) && window.innerWidth <= 1024;


cursor.style.display = isTouchDevice() ? 'none' : 'block';

let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let cursorPos = { x: mouse.x, y: mouse.y };

document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});


function animateCursor() {
    cursorPos.x += (mouse.x - cursorPos.x) * 0.15;
    cursorPos.y += (mouse.y - cursorPos.y) * 0.15;
    cursor.style.transform = `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(animateCursor);
}
animateCursor();


const hoverTargets = document.querySelectorAll('a, .cta-button, .nav-link, .skill-card, .project-card');
hoverTargets.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.borderColor = '#ff0080';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        cursor.style.borderColor = '#00ffff';
    });
});

// -------------------- Three.js Background --------------------
let scene, camera, renderer, particles;
let mouseX = 0, mouseY = 0;

function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    const particleCount = window.innerWidth < 768 ? 500 : 1000;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 2000;
        positions[i3 + 1] = (Math.random() - 0.5) * 2000;
        positions[i3 + 2] = (Math.random() - 0.5) * 2000;

        const colorChoice = Math.random();
        if (colorChoice < 0.33) {
            colors[i3] = 0; colors[i3 + 1] = 1; colors[i3 + 2] = 1;
        } else if (colorChoice < 0.66) {
            colors[i3] = 1; colors[i3 + 1] = 0; colors[i3 + 2] = 0.5;
        } else {
            colors[i3] = 1; colors[i3 + 1] = 1; colors[i3 + 2] = 0;
        }
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: window.innerWidth < 768 ? 2 : 3,
        vertexColors: true,
        transparent: true,
        opacity: 0.6
    });

    particles = new THREE.Points(geometry, material);
    scene.add(particles);

    camera.position.z = 500;
    document.addEventListener('mousemove', onMouseMove, false);
    window.addEventListener('resize', onWindowResize, false);

    animate();
}

function onMouseMove(event) {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.001;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.001;
}

function animate() {
    requestAnimationFrame(animate);

    particles.rotation.y += 0.001;
    particles.rotation.x += 0.0005;

    camera.position.x += (mouseX * 50 - camera.position.x) * 0.05;
    camera.position.y += (-mouseY * 50 - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    const positions = particles.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] += Math.sin((Date.now() * 0.001) + (i * 0.1)) * 0.5;
    }
    particles.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    particles.material.size = window.innerWidth < 768 ? 2 : 3;
}


document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});


document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 0 30px rgba(0, 255, 255, 0.5)';
    });
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = 'none';
    });
});


function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    const timer = () => {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(timer, speed);
        }
    };
    timer();
}

window.addEventListener('load', () => {
    const subtitle = document.querySelector('.hero .subtitle');
    if (subtitle) typeWriter(subtitle, 'GAME DEVELOPER // FRONT-END DEV', 50);
});


init();
